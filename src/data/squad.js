// ─────────────────────────────────────────────────────────────
//  src/data/squad.js
//  Source unique de l'effectif 2026 : titulaires, banc, staff.
//  Ajouter / retirer un joueur = éditer ce fichier, rien d'autre.
//
//  Statuts possibles : 'termine' | 'en-cours' | 'en-preparation'
//  Les liens manquants sont `null` (le rendu doit gérer ce cas,
//  jamais fabriquer une URL). La plupart des projets Epitech sont
//  dans l'organisation GitHub privée de la promo : aucun lien de
//  repo n'est donc fourni pour eux (il serait mort pour un visiteur).
// ─────────────────────────────────────────────────────────────

// ── Règle de notation (6 axes, 0-99) ──────────────────────────
// Impact et Technique comptent double : ce sont les deux axes qui
// parlent le plus à un recruteur technique. Les rôles non-codés
// (délégué, coach) scorent naturellement bas sur Technique/IA et
// haut sur Collectif/Impact — c'est voulu, pas un bug.
export const STAT_WEIGHTS = {
  complexite: 1,
  impact:     2,
  technique:  2,
  collectif:  1,
  ia:         1,
  finition:   1,
};

export function computeRating(stats) {
  const totalWeight = Object.values(STAT_WEIGHTS).reduce((a, b) => a + b, 0);
  const sum = Object.entries(STAT_WEIGHTS)
    .reduce((acc, [key, w]) => acc + (stats[key] ?? 0) * w, 0);
  return Math.round(sum / totalWeight);
}

// ── Titulaires — formation 4-3-3 ───────────────────────────────
// `pos` = poste affiché. `slot` = coordonnées sur le terrain (%).
const TITULAIRES_RAW = [
  {
    id: 'syf',
    name: 'Save Your Friends',
    pos: 'BU',
    slot: { left: '50%', top: '14%' },
    cardClass: 'special',
    icon: 'shield',
    type: 'IA / NLP',
    desc: "Bot Discord anti-cyberharcèlement. Sur les serveurs : détection à 3 niveaux (liste de phrases, liste de mots toxiques, modèle Detoxify), sanctions progressives. En message privé : écoute via un LLM Mistral local (Ollama), détection de détresse et orientation vers les numéros d'urgence (3114, 119, 112). Conversations jamais envoyées à un tiers, effacées après 30 min. Projet Hub Epitech, mené en autonomie.",
    tags: ['Python', 'Discord.py', 'Detoxify', 'Ollama / Mistral', 'Docker'],
    role: 'Conception et développement solo (projet Hub, en autonomie totale)',
    result: "Actif sur 5 à 6 serveurs Discord, plusieurs milliers d'utilisateurs couverts",
    status: 'termine',
    stats6: { complexite: 90, impact: 95, technique: 88, collectif: 60, ia: 92, finition: 85 },
    links: { repo: 'https://github.com/idriss678/save-your-friends', demo: null },
    note: "Repo privé : lien mort pour un visiteur tant qu'il n'est pas rendu public.",
  },
  {
    id: 'leads',
    name: 'Machine à leads',
    pos: 'AG',
    slot: { left: '15%', top: '32%' },
    cardClass: 'gold',
    icon: 'chart',
    type: 'IA / Automatisation',
    desc: "Script Python développé en test technique pour une agence IA. Détecte des entreprises montrant un signal de besoin, les fait noter par un LLM via API, retrouve le bon contact et exporte 10 leads qualifiés dans un tableau.",
    tags: ['Python', 'LLM API'],
    role: 'TODO',
    result: 'TODO',
    status: 'termine',
    stats6: { complexite: 70, impact: 65, technique: 75, collectif: 30, ia: 85, finition: 60 },
    links: { repo: null, demo: null },
    note: "Aucun repo trouvé — stack exact (lib de scraping ?), date et résultat du test à confirmer.",
  },
  {
    id: 'portfolio-self',
    name: 'Idriss FC 27',
    pos: 'AD',
    slot: { left: '85%', top: '32%' },
    cardClass: 'silver',
    icon: 'design',
    type: 'Product / Front-end',
    desc: "Ce portfolio lui-même : menu de jeu de foot interactif, direction artistique originale, système de cartes joueur, terrain interactif, succès à débloquer.",
    tags: ['React', 'Vite', 'CSS', 'GitHub Actions'],
    role: 'Conception, direction artistique et développement solo',
    result: 'En ligne : idriss678.github.io/portfolio',
    status: 'en-cours',
    stats6: { complexite: 75, impact: 80, technique: 78, collectif: 20, ia: 10, finition: 85 },
    links: { repo: 'https://github.com/idriss678/portfolio', demo: 'https://idriss678.github.io/portfolio/' },
    note: null,
  },
  {
    id: 'codewash',
    name: 'Code Wash',
    pos: 'MOC',
    slot: { left: '50%', top: '46%' },
    cardClass: 'gold',
    icon: 'chart',
    type: 'Refactoring / Web',
    desc: 'Reprise et nettoyage de "Level Up RPG", un jeu éducatif React/Electron (lecture, maths, écriture, mémoire, rangement, reconnaissance de motifs pour enfants) livré "vibe-codé" par un non-développeur. Travail de refactoring, tests et documentation, en équipe de 3.',
    tags: ['JavaScript', 'React', 'Electron'],
    role: "Refactoring, tests et documentation en équipe de 3 (code legacy repris tel quel)",
    result: 'TODO (statut de rendu / soutenance)',
    status: 'en-cours',
    stats6: { complexite: 65, impact: 55, technique: 70, collectif: 85, ia: 15, finition: 60 },
    links: { repo: null, demo: null },
    note: 'Repo Epitech privé (organisation) — pas de lien possible pour un visiteur externe.',
  },
  {
    id: 'javapool',
    name: 'Piscine Java',
    pos: 'MC',
    slot: { left: '25%', top: '62%' },
    cardClass: 'bronze',
    icon: 'book',
    type: 'Fondamentaux Java',
    desc: "10 jours intensifs (31 août → 11 septembre 2026) : POO, héritage, interfaces, génériques, design patterns, réflexion et annotations. Validé par une soutenance orale.",
    tags: ['Java', 'POO', 'Design Patterns'],
    role: 'Exercices individuels quotidiens, soutenance orale finale',
    result: 'Validé par soutenance orale',
    status: 'termine',
    stats6: { complexite: 60, impact: 40, technique: 65, collectif: 10, ia: 5, finition: 50 },
    links: { repo: null, demo: null },
    note: 'Repo Epitech privé (10 dépôts, un par jour) — pas de lien unique pertinent.',
  },
  {
    id: 'promptguide',
    name: 'Guide du prompt engineering',
    pos: 'MC',
    slot: { left: '75%', top: '62%' },
    cardClass: 'bronze',
    icon: 'book',
    type: 'Méthode / IA',
    desc: "Guide personnel et bibliothèque de prompts pour travailler efficacement avec l'IA.",
    tags: ['Prompt Engineering'],
    role: 'Rédaction et maintenance personnelle',
    result: 'TODO',
    status: 'en-cours',
    stats6: { complexite: 40, impact: 50, technique: 30, collectif: 20, ia: 70, finition: 45 },
    links: { repo: null, demo: null },
    note: 'Pas de repo trouvé — où vit ce guide (Notion, Markdown, repo privé) ? Lien à donner si public.',
  },
  {
    id: 'logiraz',
    name: 'Site LOGIRAZ',
    pos: 'MDC',
    slot: { left: '50%', top: '76%' },
    cardClass: 'silver',
    icon: 'design',
    type: 'Stage / Web',
    desc: "Site vitrine d'une entreprise de transport et logistique (Auvergne-Rhône-Alpes), réalisé pendant un stage : présentation des services, de la flotte et des entrepôts.",
    tags: ['HTML', 'CSS', 'JavaScript'],
    role: 'Développement complet pendant un stage',
    result: 'Livré au client, démo en ligne',
    status: 'termine',
    stats6: { complexite: 45, impact: 55, technique: 50, collectif: 40, ia: 5, finition: 65 },
    links: { repo: 'https://github.com/idriss678/logiraz-preview', demo: 'https://idriss678.github.io/logiraz-preview/' },
    note: null,
  },
  {
    id: 'dons',
    name: 'Site de dons — association',
    pos: 'DC',
    slot: { left: '30%', top: '88%' },
    cardClass: 'bronze',
    icon: 'person',
    type: 'Web / Associatif',
    desc: "Intégration SumUp pour un site de dons associatif, avec un bouton de don distinct (zakat) pour que l'administrateur puisse séparer les deux types de dons.",
    tags: ['SumUp API'],
    role: 'TODO',
    result: 'TODO',
    status: 'termine',
    stats6: { complexite: 45, impact: 55, technique: 50, collectif: 35, ia: 5, finition: 55 },
    links: { repo: null, demo: null },
    note: "Nom de l'association volontairement omis. Stack exacte, date et repo à confirmer.",
  },
  {
    id: 'nfc',
    name: 'Cartes NFC — avis Google',
    pos: 'DC',
    slot: { left: '70%', top: '88%' },
    cardClass: 'bronze',
    icon: 'star',
    type: 'Entrepreneuriat',
    desc: "Projet entrepreneurial : sourcing d'un fournisseur de cartes NFC NTAG213 reprogrammables, commande test, création d'une micro-entreprise.",
    tags: ['Entrepreneuriat', 'Sourcing'],
    role: 'Sourcing fournisseur, tests produit, création de la micro-entreprise',
    result: 'TODO (statut commercial actuel)',
    status: 'en-cours',
    stats6: { complexite: 35, impact: 48, technique: 15, collectif: 20, ia: 5, finition: 40 },
    links: { repo: null, demo: null },
    note: 'Lien boutique/vitrine à ajouter si tu en as un.',
  },
  {
    id: 'agence',
    name: 'Agence de création de sites web',
    pos: 'DG/DD',
    slot: { left: '12%', top: '76%' },
    cardClass: 'bronze',
    icon: 'design',
    type: 'Entrepreneuriat / Web',
    desc: "Offre site + hébergement + fiche Google pour des entreprises sans site, avec une prospection assistée par IA.",
    tags: ['Entrepreneuriat', 'Prospection IA'],
    role: 'TODO',
    result: 'TODO (nombre de clients)',
    status: 'en-cours',
    stats6: { complexite: 50, impact: 50, technique: 45, collectif: 30, ia: 55, finition: 40 },
    links: { repo: null, demo: null },
    note: "Nom de l'agence et lien à ajouter si tu veux l'afficher.",
  },
  {
    id: 'delegue',
    name: 'Délégué & mentor',
    pos: 'GB',
    captain: true,
    slot: { left: '50%', top: '94%' },
    cardClass: 'bronze',
    icon: 'person',
    type: 'Leadership',
    desc: 'Délégué des Bachelor 2 : représente sa promotion et accompagne des étudiants plus jeunes.',
    tags: ['Leadership', 'Mentorat'],
    role: 'Représentation de la promo, accompagnement des plus jeunes',
    result: 'TODO (actions concrètes à citer si tu veux)',
    status: 'en-cours',
    stats6: { complexite: 30, impact: 65, technique: 10, collectif: 90, ia: 5, finition: 50 },
    links: { repo: null, demo: null },
    note: null,
  },
];

// ── Banc — projets de réserve + annonces ───────────────────────
const BANC_RAW = [
  {
    id: 'tardis', name: 'TARDIS', cardClass: 'gold', icon: 'chart', type: 'Data / ML',
    desc: "Service d'analyse de données SNCF. Nettoyage EDA, modèles ML (Random Forest, XGBoost) pour prédire les retards de trains. Dashboard Streamlit interactif.",
    tags: ['Python', 'pandas', 'scikit-learn', 'Streamlit'],
    role: 'Équipe de 3', result: 'TODO', status: 'termine',
    stats6: { complexite: 70, impact: 60, technique: 75, collectif: 70, ia: 80, finition: 65 },
    links: { repo: null, demo: null }, note: 'Repo Epitech privé.',
  },
  {
    id: 'alice', name: 'Alice in Wonderland', cardClass: 'special', icon: 'book', type: 'NLP Engine',
    desc: "Moteur NLP analysant les livres Project Gutenberg. Extraction diversité lexicale, personnages et lieux via spaCy. Similarité cosinus pour recommandations.",
    tags: ['Python', 'spaCy', 'NLP'],
    role: 'Binôme', result: 'TODO', status: 'termine',
    stats6: { complexite: 65, impact: 45, technique: 70, collectif: 55, ia: 78, finition: 60 },
    links: { repo: null, demo: null }, note: 'Repo Epitech privé.',
  },
  {
    id: 'dripday', name: 'DRIPDAY', cardClass: 'silver', icon: 'design', type: 'Product Design',
    desc: "Application web sociale pour digitaliser son dressing. Suggestions automatiques d'outfits, gamification sociale.",
    tags: ['UX/UI', 'Figma', 'Product Design'],
    role: 'TODO', result: 'TODO', status: 'termine',
    stats6: { complexite: 55, impact: 50, technique: 55, collectif: 30, ia: 5, finition: 65 },
    links: { repo: null, demo: null }, note: "Projet design, pas de code — lien Figma à ajouter si public.",
  },
  {
    id: 'nb', name: 'NextBuy', cardClass: 'gold', icon: 'chart', type: 'Data / ML',
    desc: "Intelligence décisionnelle pour plateforme de livraison. ML pour prédire fidélité client et volume de commandes. Dashboard Streamlit.",
    tags: ['Python', 'ML', 'Streamlit', 'SQL'],
    role: 'Équipe de 4', result: 'TODO', status: 'termine',
    stats6: { complexite: 72, impact: 62, technique: 76, collectif: 75, ia: 80, finition: 65 },
    links: { repo: null, demo: null }, note: 'Repo Epitech privé.',
  },
  {
    id: 'hj', name: 'Hack & Juice', cardClass: 'red-special', icon: 'lock', type: 'Cybersécurité',
    desc: "Étude technique sur application web : simulation d'attaques OWASP, évaluation de la résistance du système, propositions de solutions.",
    tags: ['Pentest', 'OWASP', 'Burp Suite'],
    role: 'Binôme', result: 'TODO', status: 'termine',
    stats6: { complexite: 68, impact: 55, technique: 72, collectif: 55, ia: 10, finition: 60 },
    links: { repo: null, demo: null }, note: 'Repo Epitech privé.',
  },
  {
    id: 'cvrie', name: 'CVRIE', cardClass: 'gold', icon: 'chart', type: 'IA Médicale',
    desc: "Classification d'images médicales par apprentissage supervisé, et regroupement de témoignages de patients par clustering non supervisé.",
    tags: ['Python', 'Scikit-learn', 'Clustering'],
    role: 'Binôme', result: 'TODO', status: 'termine',
    stats6: { complexite: 78, impact: 58, technique: 80, collectif: 55, ia: 88, finition: 62 },
    links: { repo: null, demo: null }, note: 'Repo Epitech privé.',
  },
  {
    id: 'codename', name: 'Codename', cardClass: 'gold', icon: 'lock', type: 'IA / Sécurité',
    desc: "Défense d'un agent LLM contre l'injection de prompt : un mot de passe caché ne doit jamais fuiter malgré des attaques successives (sandwich de contexte, exemples de refus, tripwires de génération).",
    tags: ['Ollama', 'Prompt Engineering', 'Red Teaming'],
    role: 'Solo', result: 'TODO', status: 'termine',
    stats6: { complexite: 75, impact: 45, technique: 72, collectif: 15, ia: 90, finition: 55 },
    links: { repo: null, demo: null }, note: 'Repo Epitech privé.',
  },
  {
    id: 'starttrek', name: 'Start Trek — Lunar Lander', cardClass: 'gold', icon: 'star', type: 'Reinforcement Learning',
    desc: "Entraînement et comparaison de deux agents de reinforcement learning (DQN et PPO) sur l'environnement Lunar Lander.",
    tags: ['Python', 'DQN', 'PPO', 'Jupyter'],
    role: 'Binôme', result: 'TODO', status: 'termine',
    stats6: { complexite: 82, impact: 40, technique: 80, collectif: 50, ia: 92, finition: 70 },
    links: { repo: null, demo: null }, note: 'Repo Epitech privé.',
  },
  {
    id: 'jobaero', name: 'JobAero', cardClass: 'gold', icon: 'chart', type: 'Full-stack / IA',
    desc: "Plateforme full-stack d'agrégation et de recommandation d'offres d'emploi (secteur aéronautique/tech), avec chatbot IA intégré, authentification et pipeline de données.",
    tags: ['React', 'Node.js', 'FastAPI', 'spaCy', 'MySQL'],
    role: 'Équipe de 4', result: 'TODO', status: 'en-cours',
    stats6: { complexite: 80, impact: 60, technique: 85, collectif: 78, ia: 70, finition: 55 },
    links: { repo: null, demo: null }, note: 'Repo Epitech privé.',
  },
  {
    id: 'devfest', name: 'DevFest Marseille 2026', cardClass: 'bronze', icon: 'person', type: 'Bénévolat',
    desc: "Bénévole au DevFest Marseille 2026, pôle Logistique.",
    tags: ['Bénévolat', 'Événementiel'],
    role: 'Bénévole, pôle Logistique', result: 'TODO', status: 'termine',
    stats6: { complexite: 15, impact: 35, technique: 10, collectif: 60, ia: 5, finition: 20 },
    links: { repo: null, demo: null }, note: "Confirme si l'événement a déjà eu lieu.",
  },
  {
    id: 'serie', name: 'Série animée éducative', cardClass: 'future', icon: 'star', type: 'Prochain transfert',
    desc: "Série animée éducative pour enfants, en préparation.",
    tags: ['Écriture', 'Animation'],
    role: 'TODO', result: 'TODO', status: 'en-preparation',
    stats6: { complexite: 20, impact: 25, technique: 10, collectif: 20, ia: 5, finition: 10 },
    links: { repo: null, demo: null }, note: 'Projet pas encore commencé — stats volontairement basses.',
  },
];

// ── Staff ───────────────────────────────────────────────────────
const STAFF_RAW = [
  {
    id: 'coach-basket', name: 'Coach de basket', cardClass: 'bronze', icon: 'person', type: 'Staff',
    desc: "Entraîneur d'une équipe de jeunes (2024-2025).",
    tags: ['Coaching', 'Pédagogie'],
    role: 'Entraîneur', result: 'TODO', status: 'termine',
    stats6: { complexite: 20, impact: 50, technique: 10, collectif: 85, ia: 5, finition: 30 },
    links: { repo: null, demo: null }, note: null,
  },
];

// ── Labels des 6 axes : court (carte) et long (fiche détaillée) ──
const AXIS_LABELS = {
  complexite: { short: 'CPX', long: 'Complexité' },
  impact:     { short: 'IMP', long: 'Impact' },
  technique:  { short: 'TEC', long: 'Technique' },
  collectif:  { short: 'COL', long: 'Collectif' },
  ia:         { short: 'IA',  long: 'IA' },
  finition:   { short: 'FIN', long: 'Finition' },
};

/** Transforme { complexite:70, ... } en [{v,l}] pour PlayerCard / la Modal. */
function toStatList(stats6, labelKey) {
  return Object.entries(stats6).map(([key, v]) => ({ v, l: AXIS_LABELS[key][labelKey] }));
}

// ── Attache rating + formats dérivés (cardStats, detStats) ──────
function finalize(entry, extra = {}) {
  return {
    flag: '🇫🇷',
    pos: null,
    ...entry,
    ...extra,
    rating: computeRating(entry.stats6),
    cardStats: toStatList(entry.stats6, 'short'),
    detStats: toStatList(entry.stats6, 'long'),
  };
}

export const TITULAIRES = TITULAIRES_RAW.map((p) => finalize(p));
export const BANC = BANC_RAW.map((p) => finalize(p));
export const STAFF = STAFF_RAW.map((p) => finalize(p));

export const ALL_PLAYERS = Object.fromEntries(
  [...TITULAIRES, ...BANC, ...STAFF].map((p) => [p.id, p])
);
