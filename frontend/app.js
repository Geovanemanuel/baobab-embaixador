// ============================================================
// CONFIGURAÇÃO DO BACKEND
// ============================================================
const API_URL = 'http://localhost:4000'; // altera para o domínio em produção

// ============================================================
// 1. TRADUÇÕES (PT / EN / FR)
// ============================================================
const I18N = {
  pt: {
    drawerTitle: 'Portal do Embaixador', drawerFooter: 'Baobab · Portal do Embaixador',
    badge: 'Portal do Embaixador', navDashboard: 'Geral (Dashboard)', navGuests: 'Convidados',
    navSocial: 'Redes Sociais & App', navSettings: 'Definições & Idiomas', navLogout: 'Terminar sessão',
    pillEnter: 'Convide para a App Baobab', heroLine1: 'Convide amigos.', heroLine2: 'Ganhe', heroAccent: 'pontos',
    subEnter: 'Introduza o seu número para abrir o seu painel de embaixador. Se já tiver conta, entra diretamente; se não, cria em segundos.',
    cardTitleEnter: 'Entrar ou Criar Conta', cardTagEnter: 'Acesso Rápido',
    cardDescEnter: 'Escolha o país e digite o seu número de telemóvel.',
    labelCountry: 'País', labelPhone: 'Número de telemóvel', btnContinue: 'Continuar',
    btnBackToLogin: 'Já tenho conta — Iniciar sessão',
    bMessages: 'Mensagens', bCalls: 'Chamadas', bSearch: 'Pesquisa', bWallet: 'Carteira',
    pillSignup: 'Novo Embaixador', signupLine1: 'Criar conta',
    subSignup: 'Complete os seus dados para abrir a sua conta de embaixador e começar a ganhar pontos.',
    labelRef: 'Código de quem o convidou (REF)', labelYourPhone: 'O seu número', labelName: 'Nome completo',
    btnCreateAccount: 'Criar conta e abrir painel',
    dashWelcomeSub: 'Bem-vindo ao seu painel oficial de convites Baobab.',
    btnCopy: 'Copiar', btnCopied: 'Copiado',
    statValidLabel: 'Validados', statValidSub: 'Crédito final',
    statPendingLabel: 'A validar', statPendingSub: 'Em processamento',
    statGuestsLabel: 'Convidados', statGuestsSub: 'Total de pessoas',
    panelProgress: 'Progresso do Embaixador', levelDescDefault: 'Acumule pontos para subir de nível.',
    panelInviteLink: 'O seu link de convite', btnShareInvite: 'Partilhar Link de Convite',
    guestsTitle: 'Convidados', guestsSub: 'Lista de pessoas convidadas por si e respetivo estado.',
    guestsHistory: 'Histórico de Convidados',
    socialTitle: 'Redes Sociais & App', socialSub: 'Siga o Baobab nas redes oficiais e descarregue a app para ganhar pontos.',
    tasksTitle: 'Tarefas Oficiais', appPanelTitle: 'App Oficial Baobab',
    appPanelDesc: 'Abra o site oficial para descarregar a app Baobab na Play Store ou App Store.',
    btnOpenApp: 'Abrir baobabconnect.app',
    settingsTitle: 'Definições', settingsSub: 'Idioma do portal, código de convite e dados da conta.',
    settingsLangTitle: 'Idioma do Portal', settingsLangDesc: 'O idioma selecionado será aplicado aos textos principais do portal.',
    settingsRefTitle: 'O Seu Código de Convite (REF)', settingsAccountTitle: 'Conta',
    settingsNameLabel: 'Nome:', settingsPhoneLabel: 'Número:', footerText: 'Baobab · Portal do Embaixador',
    redirectTitleDefault: 'A processar...', redirectDescDefault: 'A redirecionar para o Baobab oficial.',
    hello: 'Olá',
    levelBronze: 'Bronze', levelSilver: 'Prata', levelGold: 'Ouro', levelDiamond: 'Diamante',
    levelDescBronze: 'Acumule 10 000 pontos para subir a Prata.',
    levelDescSilver: 'Acumule 100 000 pontos para subir a Ouro.',
    levelDescGold: 'Acumule 1 000 000 pontos para subir a Diamante.',
    levelDescDiamond: 'Nível máximo atingido!',
    phoneDigitsError: 'Para este país, o número deve ter {n} dígitos.',
    nameRequired: 'Por favor, introduza o seu nome completo.',
    phoneRegistered: 'Este número já está registado.',
    refCopied: 'Código REF copiado!', inviteShared: 'Link copiado/partilhado!',
    taskInProgressTitle: 'Em progresso',
    taskInProgressDesc: 'Esta rede ainda não está disponível. Quando for lançada, vale +{p} pontos. Convide amigos para ganhar pontos entretanto.',
    taskInProgressToast: 'Em progresso — esta tarefa vale +{p} pontos. Convide amigos para ganhar pontos entretanto.',
    taskValidatingTitle: 'A validar clique...', taskValidatingDesc: 'A abrir {name}. Os pontos entram em validação.',
    taskDoneToast: 'Ação registada! +{p} pontos em validação.',
    openAppTitle: 'A abrir Baobab oficial...', openAppDesc: 'A redirecionar para baobabconnect.app para descarregar a aplicação.',
    accountCreatedTitle: 'Conta criada!', accountCreatedDesc: 'A redirecionar para o site oficial Baobab para descarregar a app...',
    guestsEmpty: 'Ainda não tem convidados. Partilhe o seu link para começar.',
    statusPending: 'A validar', statusValidated: 'Validado',
    taskDone: 'Feito', taskFollow: 'Seguir', taskPoints: '+{p} pontos', taskInProgressPts: 'Em progresso (+{p} pts)',
    guestActionJoined: 'Registou-se e abriu Baobab',
    logoutConfirm: 'Tem a certeza que quer terminar sessão?',
    appWarningTitle: 'Instale a app Baobab',
    appWarningDesc: 'Os seus pontos só contam depois de instalar a app Baobab. Use o botão abaixo para abrir o site oficial e descarregar a aplicação.',
    serverOffline: 'Não foi possível ligar ao servidor. Verifique se o backend está a correr.'
  },
  en: {
    drawerTitle: 'Ambassador Portal', drawerFooter: 'Baobab · Ambassador Portal',
    badge: 'Ambassador Portal', navDashboard: 'Overview (Dashboard)', navGuests: 'Guests',
    navSocial: 'Social Media & App', navSettings: 'Settings & Languages', navLogout: 'Sign out',
    pillEnter: 'Invite to the Baobab App', heroLine1: 'Invite friends.', heroLine2: 'Earn', heroAccent: 'points',
    subEnter: 'Enter your phone number to open your ambassador dashboard. If you already have an account, sign in directly; otherwise, create one in seconds.',
    cardTitleEnter: 'Sign In or Create Account', cardTagEnter: 'Quick Access',
    cardDescEnter: 'Choose your country and enter your phone number.',
    labelCountry: 'Country', labelPhone: 'Phone number', btnContinue: 'Continue',
    btnBackToLogin: 'I already have an account — Sign in',
    bMessages: 'Messages', bCalls: 'Calls', bSearch: 'Search', bWallet: 'Wallet',
    pillSignup: 'New Ambassador', signupLine1: 'Create',
    subSignup: 'Complete your details to open your ambassador account and start earning points.',
    labelRef: 'Inviter code (REF)', labelYourPhone: 'Your number', labelName: 'Full name',
    btnCreateAccount: 'Create account and open dashboard',
    dashWelcomeSub: 'Welcome to your official Baobab invite dashboard.',
    btnCopy: 'Copy', btnCopied: 'Copied',
    statValidLabel: 'Validated', statValidSub: 'Final balance',
    statPendingLabel: 'Validating', statPendingSub: 'Processing',
    statGuestsLabel: 'Guests', statGuestsSub: 'Total people',
    panelProgress: 'Ambassador Progress', levelDescDefault: 'Earn points to level up.',
    panelInviteLink: 'Your invite link', btnShareInvite: 'Share Invite Link',
    guestsTitle: 'Guests', guestsSub: 'People you invited and their current status.',
    guestsHistory: 'Guest History',
    socialTitle: 'Social Media & App', socialSub: 'Follow Baobab on official social media and download the app to earn points.',
    tasksTitle: 'Official Tasks', appPanelTitle: 'Official Baobab App',
    appPanelDesc: 'Open the official site to download the Baobab app on Play Store or App Store.',
    btnOpenApp: 'Open baobabconnect.app',
    settingsTitle: 'Settings', settingsSub: 'Portal language, invite code and account details.',
    settingsLangTitle: 'Portal Language', settingsLangDesc: 'The selected language will be applied to the main portal texts.',
    settingsRefTitle: 'Your Invite Code (REF)', settingsAccountTitle: 'Account',
    settingsNameLabel: 'Name:', settingsPhoneLabel: 'Number:', footerText: 'Baobab · Ambassador Portal',
    redirectTitleDefault: 'Processing...', redirectDescDefault: 'Redirecting to official Baobab.',
    hello: 'Hello',
    levelBronze: 'Bronze', levelSilver: 'Silver', levelGold: 'Gold', levelDiamond: 'Diamond',
    levelDescBronze: 'Earn 10,000 points to reach Silver.',
    levelDescSilver: 'Earn 100,000 points to reach Gold.',
    levelDescGold: 'Earn 1,000,000 points to reach Diamond.',
    levelDescDiamond: 'Maximum level reached!',
    phoneDigitsError: 'For this country, the number must have {n} digits.',
    nameRequired: 'Please enter your full name.',
    phoneRegistered: 'This number is already registered.',
    refCopied: 'REF code copied!', inviteShared: 'Link copied/shared!',
    taskInProgressTitle: 'In progress',
    taskInProgressDesc: 'This network is not available yet. When launched, it will be worth +{p} points. Invite friends to earn points meanwhile.',
    taskInProgressToast: 'In progress — this task is worth +{p} points. Invite friends to earn points meanwhile.',
    taskValidatingTitle: 'Validating click...', taskValidatingDesc: 'Opening {name}. Points are being validated.',
    taskDoneToast: 'Action recorded! +{p} points under validation.',
    openAppTitle: 'Opening official Baobab...', openAppDesc: 'Redirecting to baobabconnect.app to download the app.',
    accountCreatedTitle: 'Account created!', accountCreatedDesc: 'Redirecting to the official Baobab site to download the app...',
    guestsEmpty: 'No guests yet. Share your link to get started.',
    statusPending: 'Validating', statusValidated: 'Validated',
    taskDone: 'Done', taskFollow: 'Follow', taskPoints: '+{p} points', taskInProgressPts: 'In progress (+{p} pts)',
    guestActionJoined: 'Registered and opened Baobab',
    logoutConfirm: 'Are you sure you want to sign out?',
    appWarningTitle: 'Install the Baobab app',
    appWarningDesc: 'Your points only count after installing the Baobab app. Use the button below to open the official site and download the app.',
    serverOffline: 'Could not connect to the server. Check that the backend is running.'
  },
  fr: {
    drawerTitle: 'Portail Ambassadeur', drawerFooter: 'Baobab · Portail Ambassadeur',
    badge: 'Portail Ambassadeur', navDashboard: 'Général (Tableau de bord)', navGuests: 'Invités',
    navSocial: 'Réseaux Sociaux & App', navSettings: 'Paramètres & Langues', navLogout: 'Se déconnecter',
    pillEnter: 'Invitez sur l\'App Baobab', heroLine1: 'Invitez vos amis.', heroLine2: 'Gagnez des', heroAccent: 'points',
    subEnter: 'Entrez votre numéro pour ouvrir votre tableau de bord ambassadeur. Si vous avez déjà un compte, connectez-vous directement ; sinon, créez-en un en quelques secondes.',
    cardTitleEnter: 'Connexion ou Création de Compte', cardTagEnter: 'Accès Rapide',
    cardDescEnter: 'Choisissez votre pays et entrez votre numéro de téléphone.',
    labelCountry: 'Pays', labelPhone: 'Numéro de téléphone', btnContinue: 'Continuer',
    btnBackToLogin: 'J\'ai déjà un compte — Se connecter',
    bMessages: 'Messages', bCalls: 'Appels', bSearch: 'Recherche', bWallet: 'Portefeuille',
    pillSignup: 'Nouvel Ambassadeur', signupLine1: 'Créer un compte',
    subSignup: 'Complétez vos informations pour ouvrir votre compte ambassadeur et commencer à gagner des points.',
    labelRef: 'Code de l\'invitant (REF)', labelYourPhone: 'Votre numéro', labelName: 'Nom complet',
    btnCreateAccount: 'Créer le compte et ouvrir le tableau de bord',
    dashWelcomeSub: 'Bienvenue sur votre tableau de bord officiel des invitations Baobab.',
    btnCopy: 'Copier', btnCopied: 'Copié',
    statValidLabel: 'Validés', statValidSub: 'Solde final',
    statPendingLabel: 'En validation', statPendingSub: 'En traitement',
    statGuestsLabel: 'Invités', statGuestsSub: 'Total des personnes',
    panelProgress: 'Progression de l\'Ambassadeur', levelDescDefault: 'Gagnez des points pour monter de niveau.',
    panelInviteLink: 'Votre lien d\'invitation', btnShareInvite: 'Partager le lien d\'invitation',
    guestsTitle: 'Invités', guestsSub: 'Liste des personnes que vous avez invitées et leur statut.',
    guestsHistory: 'Historique des Invités',
    socialTitle: 'Réseaux Sociaux & App', socialSub: 'Suivez Baobab sur les réseaux officiels et téléchargez l\'app pour gagner des points.',
    tasksTitle: 'Tâches Officielles', appPanelTitle: 'App Officielle Baobab',
    appPanelDesc: 'Ouvrez le site officiel pour télécharger l\'app Baobab sur Play Store ou App Store.',
    btnOpenApp: 'Ouvrir baobabconnect.app',
    settingsTitle: 'Paramètres', settingsSub: 'Langue du portail, code d\'invitation et détails du compte.',
    settingsLangTitle: 'Langue du Portail', settingsLangDesc: 'La langue sélectionnée sera appliquée aux textes principaux du portail.',
    settingsRefTitle: 'Votre Code d\'Invitation (REF)', settingsAccountTitle: 'Compte',
    settingsNameLabel: 'Nom :', settingsPhoneLabel: 'Numéro :', footerText: 'Baobab · Portail Ambassadeur',
    redirectTitleDefault: 'Traitement...', redirectDescDefault: 'Redirection vers Baobab officiel.',
    hello: 'Bonjour',
    levelBronze: 'Bronze', levelSilver: 'Argent', levelGold: 'Or', levelDiamond: 'Diamant',
    levelDescBronze: 'Gagnez 10 000 points pour passer à Argent.',
    levelDescSilver: 'Gagnez 100 000 points pour passer à Or.',
    levelDescGold: 'Gagnez 1 000 000 points pour passer à Diamant.',
    levelDescDiamond: 'Niveau maximum atteint !',
    phoneDigitsError: 'Pour ce pays, le numéro doit avoir {n} chiffres.',
    nameRequired: 'Veuillez entrer votre nom complet.',
    phoneRegistered: 'Ce numéro est déjà enregistré.',
    refCopied: 'Code REF copié !', inviteShared: 'Lien copié/partagé !',
    taskInProgressTitle: 'En cours',
    taskInProgressDesc: 'Ce réseau n\'est pas encore disponible. Une fois lancé, il vaudra +{p} points. Invitez des amis pour gagner des points en attendant.',
    taskInProgressToast: 'En cours — cette tâche vaut +{p} points. Invitez des amis pour gagner des points en attendant.',
    taskValidatingTitle: 'Validation du clic...', taskValidatingDesc: 'Ouverture de {name}. Les points sont en validation.',
    taskDoneToast: 'Action enregistrée ! +{p} points en validation.',
    openAppTitle: 'Ouverture de Baobab officiel...', openAppDesc: 'Redirection vers baobabconnect.app pour télécharger l\'application.',
    accountCreatedTitle: 'Compte créé !', accountCreatedDesc: 'Redirection vers le site officiel Baobab pour télécharger l\'app...',
    guestsEmpty: 'Aucun invité pour le moment. Partagez votre lien pour commencer.',
    statusPending: 'En validation', statusValidated: 'Validé',
    taskDone: 'Fait', taskFollow: 'Suivre', taskPoints: '+{p} points', taskInProgressPts: 'En cours (+{p} pts)',
    guestActionJoined: 'Inscrit et a ouvert Baobab',
    logoutConfirm: 'Voulez-vous vraiment vous déconnecter ?',
    appWarningTitle: 'Installez l\'app Baobab',
    appWarningDesc: 'Vos points ne comptent qu\'après avoir installé l\'app Baobab. Utilisez le bouton ci-dessous pour ouvrir le site officiel et télécharger l\'application.',
    serverOffline: 'Impossible de se connecter au serveur. Vérifiez que le backend est en cours d\'exécution.'
  }
};

function t(key, vars) {
  const lang = state.lang || 'pt';
  let str = (I18N[lang] && I18N[lang][key]) || I18N.pt[key] || key;
  if (vars) Object.keys(vars).forEach(k => { str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]); });
  return str;
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (I18N[state.lang] && I18N[state.lang][key]) el.textContent = I18N[state.lang][key];
  });
  document.documentElement.lang = state.lang;
}

// ============================================================
// 2. PAÍSES
// ============================================================
const COUNTRIES = [
  { code:'AO', name:'Angola', dial:'+244', continent:'África', digits:9 },
  { code:'ZA', name:'África do Sul', dial:'+27', continent:'África', digits:9 },
  { code:'MZ', name:'Moçambique', dial:'+258', continent:'África', digits:9 },
  { code:'CV', name:'Cabo Verde', dial:'+238', continent:'África', digits:7 },
  { code:'GW', name:'Guiné-Bissau', dial:'+245', continent:'África', digits:7 },
  { code:'ST', name:'São Tomé e Príncipe', dial:'+239', continent:'África', digits:7 },
  { code:'NG', name:'Nigéria', dial:'+234', continent:'África', digits:10 },
  { code:'KE', name:'Quénia', dial:'+254', continent:'África', digits:9 },
  { code:'GH', name:'Gana', dial:'+233', continent:'África', digits:9 },
  { code:'ET', name:'Etiópia', dial:'+251', continent:'África', digits:9 },
  { code:'PT', name:'Portugal', dial:'+351', continent:'Europa', digits:9 },
  { code:'ES', name:'Espanha', dial:'+34', continent:'Europa', digits:9 },
  { code:'FR', name:'França', dial:'+33', continent:'Europa', digits:9 },
  { code:'DE', name:'Alemanha', dial:'+49', continent:'Europa', digits:10 },
  { code:'IT', name:'Itália', dial:'+39', continent:'Europa', digits:10 },
  { code:'GB', name:'Reino Unido', dial:'+44', continent:'Europa', digits:10 },
  { code:'BR', name:'Brasil', dial:'+55', continent:'América', digits:11 },
  { code:'US', name:'Estados Unidos', dial:'+1', continent:'América', digits:10 },
  { code:'CN', name:'China', dial:'+86', continent:'Ásia', digits:11 },
  { code:'IN', name:'Índia', dial:'+91', continent:'Ásia', digits:10 }
];

// ============================================================
// 3. TAREFAS & CONSTANTES
// ============================================================
const TASKS = [
  { id:'ig', label:'Instagram', points:10, url:'' },
  { id:'fb', label:'Facebook',  points:10, url:'' },
  { id:'x',  label:'X',         points:10, url:'' },
  { id:'li', label:'LinkedIn',  points:10, url:'' }
];
const OFFICIAL_SITE = 'https://baobabconnect.app';

// ============================================================
// 4. ESTADO
// ============================================================
const state = {
  user: null,
  points: { validated: 0, pending: [] },
  tasksDone: [],
  guests: [],
  lang: 'pt',
  showAppWarningOnLoad: false
};

// ============================================================
// 5. UTILITÁRIOS
// ============================================================
function maskPhone(phone) {
  if (!phone || phone.length < 6) return phone;
  return phone.slice(0, 5) + ' ••• ' + phone.slice(-3);
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

// ============================================================
// 6. API — chamadas ao backend Node.js
// ============================================================
async function apiFetch(path, options = {}) {
  const res = await fetch(API_URL + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  if (!res.ok) {
    let err = {};
    try { err = await res.json(); } catch {}
    throw new Error(err.error || ('Erro ' + res.status));
  }
  return res.json();
}

const api = {
  async checkPhone(phone) {
    const data = await apiFetch('/api/check-phone', {
      method: 'POST',
      body: JSON.stringify({ phone })
    });
    return data; // { registered, points, ref_code, lang, tasks_done, guests, show_app_warning, pending_points }
  },
  async register({ name, phone, invitedBy, lang }) {
    return apiFetch('/api/register', {
      method: 'POST',
      body: JSON.stringify({ name, phone, invitedBy, lang })
    });
  },
  async getDashboard(phone) {
    return apiFetch('/api/dashboard/' + encodeURIComponent(phone));
  },
  async completeTask(taskId, phone) {
    return apiFetch('/api/tasks/complete', {
      method: 'POST',
      body: JSON.stringify({ taskId, phone })
    });
  },
  async shareInvite(phone) {
    return apiFetch('/api/share', {
      method: 'POST',
      body: JSON.stringify({ phone })
    });
  },
  async dismissAppWarning(phone) {
    return apiFetch('/api/dismiss-app-warning', {
      method: 'POST',
      body: JSON.stringify({ phone })
    });
  },
  async setLang(phone, lang) {
    return apiFetch('/api/lang', {
      method: 'POST',
      body: JSON.stringify({ phone, lang })
    });
  }
};

// ============================================================
// 7. NAVEGAÇÃO
// ============================================================
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) target.classList.add('active');
  const menuBtn = document.getElementById('btnMenu');
  if (id === 'screen-portal') menuBtn.classList.remove('hidden');
  else { menuBtn.classList.add('hidden'); closeDrawer(); }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function showPortalSection(sectionId) {
  document.querySelectorAll('.portal-section').forEach(s => s.style.display = 'none');
  const target = document.getElementById(sectionId);
  if (target) target.style.display = 'block';
  document.querySelectorAll('.nav-item').forEach(b => {
    if (b.dataset.section) b.classList.toggle('active', b.dataset.section === sectionId.replace('sec-', ''));
  });
}
function openDrawer() {
  document.getElementById('drawer').classList.add('open');
  document.getElementById('drawerOverlay').classList.add('open');
  document.getElementById('btnMenu').classList.add('open');
}
function closeDrawer() {
  document.getElementById('drawer').classList.remove('open');
  document.getElementById('drawerOverlay').classList.remove('open');
  document.getElementById('btnMenu').classList.remove('open');
}

// ============================================================
// 8. ANIMAÇÃO DE NÚMEROS
// ============================================================
function animateNumber(el, from, to, duration = 600) {
  const start = performance.now();
  function frame(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(from + (to - from) * eased);
    if (p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// ============================================================
// 9. RENDERIZAÇÃO
// ============================================================
function renderDrawerProfile() {
  if (!state.user) return;
  document.getElementById('drawerName').textContent = state.user.name;
  document.getElementById('drawerPhone').textContent = maskPhone(state.user.phone);
  document.getElementById('drawerRef').textContent = state.user.ref_code;
}

function renderDashboard() {
  if (!state.user) return;

  document.getElementById('welcomeName').textContent = t('hello') + ', ' + state.user.name.split(' ')[0];
  document.getElementById('dashRef').textContent = state.user.ref_code;

  const pendingSum = (state.points.pending || []).reduce((a, b) => a + (b.amount || 0), 0);
  const pendingCount = state.points.pending ? state.points.pending.length : 0;

  const targets = [state.points.validated, pendingCount, state.guests.length];
  ['stat-valid', 'stat-pending', 'stat-guests'].forEach((id, idx) => {
    const el = document.getElementById(id);
    const prev = parseInt(el.textContent, 10) || 0;
    if (prev !== targets[idx]) animateNumber(el, prev, targets[idx]);
    else el.textContent = targets[idx];
  });

  const total = state.points.validated + pendingSum;
  let levelKey, descKey, maxForProgress, currentProgress;
  if (total < 10000) {
    levelKey = 'levelBronze'; descKey = 'levelDescBronze';
    maxForProgress = 10000; currentProgress = total;
  } else if (total < 100000) {
    levelKey = 'levelSilver'; descKey = 'levelDescSilver';
    maxForProgress = 100000; currentProgress = total - 10000;
  } else if (total < 1000000) {
    levelKey = 'levelGold'; descKey = 'levelDescGold';
    maxForProgress = 1000000; currentProgress = total - 100000;
  } else {
    levelKey = 'levelDiamond'; descKey = 'levelDescDiamond';
    maxForProgress = 1000000; currentProgress = 1000000;
  }
  document.getElementById('levelBadge').textContent = t(levelKey);
  document.getElementById('levelDesc').textContent = t(descKey);
  const pct = Math.min((currentProgress / maxForProgress) * 100, 100);
  document.getElementById('progressFill').style.width = pct + '%';

  const link = location.origin + location.pathname + '?ref=' + encodeURIComponent(state.user.ref_code);
  document.getElementById('fullLinkPreview').textContent = link;
}

function renderGuests() {
  const box = document.getElementById('guests-list');
  document.getElementById('guestsCountPill').textContent = state.guests.length;
  if (!state.guests.length) {
    box.innerHTML = '<p style="font-size:13.5px;color:var(--muted)">' + t('guestsEmpty') + '</p>';
    return;
  }
  box.innerHTML = '';
  const sorted = [...state.guests].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  sorted.forEach(g => {
    const item = document.createElement('div');
    item.className = 'guest-item';
    const initials = (g.name || '?').split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
    const date = new Date(g.created_at).toLocaleDateString(state.lang);
    const validated = g.status === 'validated';
    item.innerHTML =
      '<div class="guest-avatar">' + escapeHtml(initials) + '</div>' +
      '<div class="guest-info">' +
        '<div class="guest-name">' + escapeHtml(g.name) + ' · ' + maskPhone(g.phone) + '</div>' +
        '<div class="guest-meta">' + date + ' · ' + t('guestActionJoined') + '</div>' +
      '</div>' +
      '<span class="status-pill ' + (validated ? 'validated' : 'pending') + '">' +
        (validated ? t('statusValidated') : t('statusPending')) +
      '</span>';
    box.appendChild(item);
  });
}

function renderTasks() {
  const box = document.getElementById('tasks-list');
  document.getElementById('tasks-count').textContent = state.tasksDone.length + '/' + TASKS.length;
  box.innerHTML = '';
  TASKS.forEach(task => {
    const isDone = state.tasksDone.includes(task.id);
    const div = document.createElement('div');
    div.className = 'task' + (isDone ? ' done' : '');
    const ptsText = task.url
      ? t('taskPoints', { p: task.points })
      : t('taskInProgressPts', { p: task.points });
    div.innerHTML =
      '<div class="task-icon">' +
        (isDone
          ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M20 6L9 17l-5-5"/></svg>'
          : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>') +
      '</div>' +
      '<div class="task-info">' +
        '<div class="task-name">' + task.label + '</div>' +
        '<div class="task-pts">' + ptsText + '</div>' +
      '</div>' +
      '<button class="task-btn" ' + (isDone ? 'disabled' : '') + '>' +
        (isDone ? t('taskDone') : t('taskFollow')) +
      '</button>';
    if (!isDone) div.querySelector('.task-btn').addEventListener('click', () => handleSocialClick(task));
    box.appendChild(div);
  });
}

function renderSettings() {
  if (!state.user) return;
  document.getElementById('settingsRef').textContent = state.user.ref_code;
  document.getElementById('settingsName').textContent = state.user.name;
  document.getElementById('settingsPhone').textContent = maskPhone(state.user.phone);
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === state.lang);
  });
}

function renderAll() {
  applyTranslations();
  renderDrawerProfile();
  renderDashboard();
  renderGuests();
  renderTasks();
  renderSettings();
}

// ============================================================
// 10. REDIRECIONAMENTOS & MODAIS
// ============================================================
function showToast(elId, text) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.textContent = text;
  el.className = 'msg success';
  el.classList.remove('hidden');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.add('hidden'), 3800);
}

function handleSocialClick(task) {
  const modal = document.getElementById('redirectModal');
  if (!task.url || task.url.trim() === '') {
    document.getElementById('redirectTitle').textContent = t('taskInProgressTitle');
    document.getElementById('redirectDesc').textContent = t('taskInProgressDesc', { p: task.points });
    modal.classList.add('open');
    setTimeout(() => {
      modal.classList.remove('open');
      showToast('msg-social', t('taskInProgressToast', { p: task.points }));
    }, 1600);
    return;
  }
  document.getElementById('redirectTitle').textContent = t('taskValidatingTitle');
  document.getElementById('redirectDesc').textContent = t('taskValidatingDesc', { name: task.label });
  modal.classList.add('open');
  api.completeTask(task.id, state.user.phone).then(resp => {
    if (resp.ok) {
      if (resp.tasks_done) state.tasksDone = resp.tasks_done;
      renderTasks();
      refreshDashboard();
    }
  }).catch(() => {});
  setTimeout(() => {
    window.open(task.url, '_blank');
    modal.classList.remove('open');
    showToast('msg-social', t('taskDoneToast', { p: task.points }));
  }, 1100);
}

function handleOpenOfficialApp() {
  const modal = document.getElementById('redirectModal');
  document.getElementById('redirectTitle').textContent = t('openAppTitle');
  document.getElementById('redirectDesc').textContent = t('openAppDesc');
  modal.classList.add('open');
  setTimeout(() => {
    window.open(OFFICIAL_SITE, '_blank');
    modal.classList.remove('open');
  }, 1000);
}

async function openAppWarning() {
  const modal = document.getElementById('appWarningModal');
  modal.classList.add('open');
}
function closeAppWarningModal() {
  document.getElementById('appWarningModal').classList.remove('open');
}
async function handleOpenAppFromWarning() {
  closeAppWarningModal();
  if (state.user) {
    try { await api.dismissAppWarning(state.user.phone); } catch {}
  }
  handleOpenOfficialApp();
}

// ============================================================
// 11. SESSÃO / LOGIN
// ============================================================
async function refreshDashboard() {
  if (!state.user) return;
  try {
    const d = await api.getDashboard(state.user.phone);
    if (d.user) state.user = d.user;
    if (d.points) state.points = d.points;
    if (d.tasks_done) state.tasksDone = d.tasks_done;
    if (d.guests) state.guests = d.guests;
    if (d.lang) state.lang = d.lang;
    renderAll();
  } catch (e) {
    console.warn('Falha ao atualizar dashboard:', e);
  }
}

function populateCountries() {
  const sel = document.getElementById('country');
  const groups = {};
  COUNTRIES.forEach(c => (groups[c.continent] = groups[c.continent] || []).push(c));
  Object.keys(groups).forEach(cont => {
    const og = document.createElement('optgroup');
    og.label = cont;
    groups[cont].forEach(c => {
      const opt = document.createElement('option');
      opt.value = c.dial;
      opt.dataset.digits = c.digits;
      opt.textContent = c.code + ' · ' + c.name + ' (' + c.dial + ')';
      if (c.code === 'AO') opt.selected = true;
      og.appendChild(opt);
    });
    sel.appendChild(og);
  });
}
function expectedDigits() {
  const sel = document.getElementById('country');
  const opt = sel.options[sel.selectedIndex];
  return parseInt((opt && opt.dataset && opt.dataset.digits) || '9', 10);
}

async function openPortalFor(phone, isSecondLogin = false) {
  const d = await api.checkPhone(phone);
  if (!d.registered) return;

  state.user = { name: d.name, phone, ref_code: d.ref_code };
  state.points = { validated: d.points_validated, pending: d.points_pending || [] };
  state.tasksDone = d.tasks_done || [];
  state.guests = d.guests || [];
  state.lang = d.lang || 'pt';
  state.showAppWarningOnLoad = !!d.show_app_warning;

  localStorage.setItem('baobab_session_phone', phone);
  localStorage.setItem('baobab_login_count', String((parseInt(localStorage.getItem('baobab_login_count') || '0', 10)) + 1));

  renderAll();
  showScreen('screen-portal');
  showPortalSection('sec-dashboard');

  // Aviso de app obrigatória: apenas a partir do 2.º login e se o backend disser que sim
  if (state.showAppWarningOnLoad) {
    setTimeout(openAppWarning, 500);
  }
}

async function onEnter() {
  const dial = document.getElementById('country').value;
  const local = document.getElementById('phone').value.replace(/\s+/g, '').trim();
  const need = expectedDigits();
  const msg = document.getElementById('msg-enter');
  msg.classList.add('hidden');

  if (local.length !== need) {
    msg.textContent = t('phoneDigitsError', { n: need });
    msg.className = 'msg error'; msg.classList.remove('hidden');
    return;
  }
  const phone = dial + local;
  try {
    const d = await api.checkPhone(phone);
    if (d.registered) {
      await openPortalFor(phone);
    } else {
      document.getElementById('signup-phone').value = phone;
      const urlRef = new URLSearchParams(location.search).get('ref') || '';
      document.getElementById('signup-ref').value = urlRef.toUpperCase();
      showScreen('screen-signup');
    }
  } catch (e) {
    msg.textContent = t('serverOffline') + ' (' + e.message + ')';
    msg.className = 'msg error'; msg.classList.remove('hidden');
  }
}

async function onSignUp() {
  const name = document.getElementById('signup-name').value.trim();
  const phone = document.getElementById('signup-phone').value;
  const invitedBy = document.getElementById('signup-ref').value.trim().toUpperCase();
  const msg = document.getElementById('msg-signup');
  msg.classList.add('hidden');

  if (!name) {
    msg.textContent = t('nameRequired'); msg.className = 'msg error'; msg.classList.remove('hidden'); return;
  }
  try {
    const r = await api.register({ name, phone, invitedBy, lang: state.lang });
    if (!r.ok) {
      msg.textContent = r.error || t('phoneRegistered');
      msg.className = 'msg error'; msg.classList.remove('hidden');
      return;
    }
    await openPortalFor(phone);

    if (invitedBy) {
      const modal = document.getElementById('redirectModal');
      document.getElementById('redirectTitle').textContent = t('accountCreatedTitle');
      document.getElementById('redirectDesc').textContent = t('accountCreatedDesc');
      modal.classList.add('open');
      setTimeout(() => {
        window.open(OFFICIAL_SITE, '_blank');
        modal.classList.remove('open');
      }, 1600);
    }
  } catch (e) {
    msg.textContent = t('serverOffline') + ' (' + e.message + ')';
    msg.className = 'msg error'; msg.classList.remove('hidden');
  }
}

function logout() {
  if (!confirm(t('logoutConfirm'))) return;
  localStorage.removeItem('baobab_session_phone');
  state.user = null;
  state.points = { validated: 0, pending: [] };
  state.tasksDone = []; state.guests = [];
  document.getElementById('phone').value = '';
  closeDrawer();
  showScreen('screen-enter');
}

// ============================================================
// 12. INIT
// ============================================================
function init() {
  populateCountries();
  applyTranslations();

  // Sessão activa → abrir diretamente o portal
  const sessionPhone = localStorage.getItem('baobab_session_phone');
  if (sessionPhone) {
    openPortalFor(sessionPhone).catch(() => {
      localStorage.removeItem('baobab_session_phone');
    });
  }

  document.getElementById('btn-enter').addEventListener('click', onEnter);
  document.getElementById('btn-signup').addEventListener('click', onSignUp);
  document.getElementById('btn-back-login').addEventListener('click', () => showScreen('screen-enter'));

  document.getElementById('btnMenu').addEventListener('click', openDrawer);
  document.getElementById('btnCloseDrawer').addEventListener('click', closeDrawer);
  document.getElementById('drawerOverlay').addEventListener('click', closeDrawer);

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.section) {
        showPortalSection('sec-' + btn.dataset.section);
        closeDrawer();
      }
    });
  });

  document.getElementById('btnLogoutDrawer').addEventListener('click', logout);
  document.getElementById('btnLogoutSettings').addEventListener('click', logout);

  document.getElementById('btnCopyDashRef').addEventListener('click', (e) => {
    if (!state.user) return;
    navigator.clipboard.writeText(state.user.ref_code);
    const btn = e.currentTarget, orig = btn.textContent;
    btn.textContent = t('btnCopied'); btn.classList.add('copied');
    setTimeout(() => { btn.textContent = orig; btn.classList.remove('copied'); }, 1500);
    showToast('msg-dashboard', t('refCopied'));
  });

  document.getElementById('btnShareMain').addEventListener('click', async () => {
    if (!state.user) return;
    const url = location.origin + location.pathname + '?ref=' + encodeURIComponent(state.user.ref_code);
    try {
      if (navigator.share) await navigator.share({ title: 'BaobabConnect', text: 'Junta-te ao Baobab com o meu convite!', url });
      else await navigator.clipboard.writeText(url);
    } catch {}
    try { await api.shareInvite(state.user.phone); } catch {}
    await refreshDashboard();
    showToast('msg-dashboard', t('inviteShared'));
  });

  document.getElementById('btnOpenApp').addEventListener('click', handleOpenOfficialApp);

  document.getElementById('btnCopySettingsRef').addEventListener('click', (e) => {
    if (!state.user) return;
    navigator.clipboard.writeText(state.user.ref_code);
    const btn = e.currentTarget, orig = btn.textContent;
    btn.textContent = t('btnCopied'); btn.classList.add('copied');
    setTimeout(() => { btn.textContent = orig; btn.classList.remove('copied'); }, 1500);
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      state.lang = btn.dataset.lang;
      applyTranslations();
      renderAll();
      if (state.user) {
        try { await api.setLang(state.user.phone, state.lang); } catch {}
      }
    });
  });

  document.getElementById('btnCloseAppWarning').addEventListener('click', closeAppWarningModal);
  document.getElementById('btnOpenAppWarning').addEventListener('click', handleOpenAppFromWarning);

  // Atualização periódica dos pontos (o backend valida os 4 min)
  setInterval(() => { if (state.user) refreshDashboard(); }, 20000);
}

document.addEventListener('DOMContentLoaded', init);
