const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./db');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(express.json());

// ------------------------------------------------------------
// Utilitários
// ------------------------------------------------------------
function genRef() {
  return 'BB-' + Math.random().toString(36).substring(2, 8).toUpperCase();
}
const VALIDATION_MS = 4 * 60 * 1000; // 4 minutos

// ------------------------------------------------------------
// Validação automática dos pontos pendentes (a cada 30s)
// ------------------------------------------------------------
async function validatePending() {
  try {
    const now = new Date();
    await pool.query(`
      UPDATE points_ledger
      SET status='validated', validated_at=NOW()
      WHERE status='pending' AND ready_at <= NOW()
    `);
    await pool.query(`
      UPDATE guests
      SET status='validated', validated_at=NOW()
      WHERE status='pending' AND ready_at <= NOW()
    `);
  } catch (e) {
    console.error('Erro validar pendentes:', e);
  }
}
setInterval(validatePending, 30 * 1000);
validatePending();

// ------------------------------------------------------------
// Healthcheck
// ------------------------------------------------------------
app.get('/health', (_, res) => res.json({ status: 'ok', time: new Date().toISOString() }));

// ------------------------------------------------------------
// POST /api/check-phone
// ------------------------------------------------------------
app.post('/api/check-phone', async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) return res.status(400).json({ error: 'Telefone obrigatório' });

    const u = await pool.query('SELECT * FROM users WHERE phone=$1', [phone]);
    if (u.rows.length === 0) return res.json({ registered: false });

    const user = u.rows[0];

    const validatedPts = await pool.query(
      `SELECT COALESCE(SUM(amount),0) AS total FROM points_ledger WHERE user_phone=$1 AND status='validated'`,
      [phone]
    );
    const pendingPts = await pool.query(
      `SELECT id, amount, label, ready_at FROM points_ledger WHERE user_phone=$1 AND status='pending' ORDER BY ready_at`,
      [phone]
    );
    const tasks = await pool.query(
      `SELECT task_id FROM tasks_done WHERE user_phone=$1`,
      [phone]
    );
    const guests = await pool.query(
      `SELECT guest_name AS name, guest_phone AS phone, status, created_at FROM guests WHERE inviter_phone=$1 ORDER BY created_at DESC`,
      [phone]
    );

    // Aviso de app: mostrar se o utilizador já fez login antes e nunca clicou em "abrir app"
    const showWarning = (user.login_count >= 1) && (!user.app_warning_dismissed_at);

    // Incrementa contador de logins
    await pool.query('UPDATE users SET login_count = login_count + 1 WHERE phone=$1', [phone]);

    return res.json({
      registered: true,
      name: user.name,
      ref_code: user.ref_code,
      lang: user.lang,
      points_validated: parseInt(validatedPts.rows[0].total, 10),
      points_pending: pendingPts.rows.map(r => ({ id: r.id, amount: r.amount, label: r.label, ready_at: r.ready_at })),
      tasks_done: tasks.rows.map(r => r.task_id),
      guests: guests.rows,
      show_app_warning: showWarning
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Erro interno' });
  }
});

// ------------------------------------------------------------
// POST /api/register
// ------------------------------------------------------------
app.post('/api/register', async (req, res) => {
  const client = await pool.connect();
  try {
    const { name, phone, invitedBy, lang } = req.body;
    if (!name || !phone) return res.status(400).json({ ok:false, error:'Dados incompletos' });

    await client.query('BEGIN');

    const exists = await client.query('SELECT id FROM users WHERE phone=$1', [phone]);
    if (exists.rows.length > 0) {
      await client.query('ROLLBACK');
      return res.status(409).json({ ok:false, error:'Este número já está registado.' });
    }

    const ownRef = genRef();

    // cria utilizador
    await client.query(
      `INSERT INTO users (phone, name, ref_code, invited_by, lang, login_count) VALUES ($1,$2,$3,$4,$5,1)`,
      [phone, name, ownRef, invitedBy || null, lang || 'pt']
    );

    // bónus de boas-vindas (+10 pts pendentes)
    await client.query(
      `INSERT INTO points_ledger (user_phone, amount, label, status, ready_at) VALUES ($1,$2,$3,'pending',$4)`,
      [phone, 10, 'Bónus de boas-vindas', new Date(Date.now() + VALIDATION_MS)]
    );

    // se foi convidado por alguém → regista convidado e dá +10 pts pendentes
    if (invitedBy) {
      const inviter = await client.query('SELECT phone FROM users WHERE ref_code=$1', [invitedBy]);
      if (inviter.rows.length > 0) {
        const inviterPhone = inviter.rows[0].phone;
        await client.query(
          `INSERT INTO guests (inviter_phone, guest_phone, guest_name, status, ready_at) VALUES ($1,$2,$3,'pending',$4)
           ON CONFLICT (guest_phone) DO NOTHING`,
          [inviterPhone, phone, name, new Date(Date.now() + VALIDATION_MS)]
        );
        await client.query(
          `INSERT INTO points_ledger (user_phone, amount, label, status, ready_at) VALUES ($1,$2,$3,'pending',$4)`,
          [inviterPhone, 10, 'Convidado ' + phone, new Date(Date.now() + VALIDATION_MS)]
        );
      }
    }

    await client.query('COMMIT');
    return res.json({ ok:true });
  } catch (e) {
    await client.query('ROLLBACK');
    console.error(e);
    res.status(500).json({ ok:false, error:'Erro ao registar' });
  } finally {
    client.release();
  }
});

// ------------------------------------------------------------
// POST /api/tasks/complete
// ------------------------------------------------------------
app.post('/api/tasks/complete', async (req, res) => {
  try {
    const { taskId, phone } = req.body;
    if (!taskId || !phone) return res.status(400).json({ ok:false, error:'Dados incompletos' });

    // Só dá pontos se o taskId estiver autorizado (por agora todos os cliques contam quando o url existir; aqui ainda não)
    const existing = await pool.query(
      'SELECT id FROM tasks_done WHERE user_phone=$1 AND task_id=$2',
      [phone, taskId]
    );
    if (existing.rows.length > 0) return res.json({ ok:false, error:'Tarefa já concluída' });

    await pool.query('INSERT INTO tasks_done (user_phone, task_id, points) VALUES ($1,$2,$3)', [phone, taskId, 10]);
    await pool.query(
      `INSERT INTO points_ledger (user_phone, amount, label, status, ready_at) VALUES ($1,$2,$3,'pending',$4)`,
      [phone, 10, 'Tarefa ' + taskId, new Date(Date.now() + VALIDATION_MS)]
    );

    const tasks = await pool.query('SELECT task_id FROM tasks_done WHERE user_phone=$1', [phone]);
    return res.json({ ok:true, tasks_done: tasks.rows.map(r => r.task_id) });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok:false, error:'Erro interno' });
  }
});

// ------------------------------------------------------------
// POST /api/share  (partilha única: +20 pts pendentes)
// ------------------------------------------------------------
app.post('/api/share', async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) return res.status(400).json({ error:'Telefone obrigatório' });

    const existing = await pool.query('SELECT id FROM shares WHERE user_phone=$1', [phone]);
    if (existing.rows.length === 0) {
      await pool.query('INSERT INTO shares (user_phone) VALUES ($1)', [phone]);
      await pool.query(
        `INSERT INTO points_ledger (user_phone, amount, label, status, ready_at) VALUES ($1,$2,$3,'pending',$4)`,
        [phone, 20, 'Partilha do link de convite', new Date(Date.now() + VALIDATION_MS)]
      );
    }
    return res.json({ ok:true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error:'Erro interno' });
  }
});

// ------------------------------------------------------------
// POST /api/dismiss-app-warning
// ------------------------------------------------------------
app.post('/api/dismiss-app-warning', async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) return res.status(400).json({ error:'Telefone obrigatório' });
    await pool.query('UPDATE users SET app_warning_dismissed_at = NOW() WHERE phone=$1', [phone]);
    return res.json({ ok:true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error:'Erro interno' });
  }
});

// ------------------------------------------------------------
// POST /api/lang
// ------------------------------------------------------------
app.post('/api/lang', async (req, res) => {
  try {
    const { phone, lang } = req.body;
    if (!phone || !lang) return res.status(400).json({ error:'Dados incompletos' });
    await pool.query('UPDATE users SET lang=$1 WHERE phone=$2', [lang, phone]);
    return res.json({ ok:true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error:'Erro interno' });
  }
});

// ------------------------------------------------------------
// GET /api/dashboard/:phone
// ------------------------------------------------------------
app.get('/api/dashboard/:phone', async (req, res) => {
  try {
    const { phone } = req.params;
    const u = await pool.query('SELECT * FROM users WHERE phone=$1', [phone]);
    if (u.rows.length === 0) return res.status(404).json({ error:'Utilizador não encontrado' });
    const user = u.rows[0];

    const validatedPts = await pool.query(
      `SELECT COALESCE(SUM(amount),0) AS total FROM points_ledger WHERE user_phone=$1 AND status='validated'`,
      [phone]
    );
    const pendingPts = await pool.query(
      `SELECT id, amount, label, ready_at FROM points_ledger WHERE user_phone=$1 AND status='pending' ORDER BY ready_at`,
      [phone]
    );
    const tasks = await pool.query(`SELECT task_id FROM tasks_done WHERE user_phone=$1`, [phone]);
    const guests = await pool.query(
      `SELECT guest_name AS name, guest_phone AS phone, status, created_at FROM guests WHERE inviter_phone=$1 ORDER BY created_at DESC`,
      [phone]
    );

    return res.json({
      user: { name: user.name, phone: user.phone, ref_code: user.ref_code },
      lang: user.lang,
      points: {
        validated: parseInt(validatedPts.rows[0].total, 10),
        pending: pendingPts.rows.map(r => ({ id: r.id, amount: r.amount, label: r.label, ready_at: r.ready_at }))
      },
      tasks_done: tasks.rows.map(r => r.task_id),
      guests: guests.rows
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error:'Erro interno' });
  }
});

// ------------------------------------------------------------
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Baobab backend a correr em http://localhost:${PORT}`);
});
