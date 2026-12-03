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

// Like a position-based overall in football games, the two weakest
// axes are treated as off-position and ignored: a solo Java project
// is not penalised for its IA or Collectif score.
const OFF_POSITION_AXES = 2;

export function computeRating(stats) {
  const kept = Object.entries(STAT_WEIGHTS)
    .map(([key, w]) => ({ v: stats[key] ?? 0, w }))
    .sort((a, b) => a.v - b.v)
    .slice(OFF_POSITION_AXES);
  const totalWeight = kept.reduce((acc, x) => acc + x.w, 0);
  return Math.round(kept.reduce((acc, x) => acc + x.v * x.w, 0) / totalWeight);
}

// ── Titulaires — formation 4-3-3 ───────────────────────────────
// `pos` = poste affiché. `slot` = coordonnées sur le terrain (%).
// Que des vrais projets Epitech (Hub, piscine, stage, module de promo).
// Les projets hors-Epitech (test technique agence, entrepreneuriat, staff
// personnel) ont été retirés entièrement — voir le tableau de TODO.
const TITULAIRES_RAW = [
  {
    id: 'syf',
    name: 'Save Your Friends',
    pos: 'BU',
    slot: { left: '50%', top: '12%' },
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
    id: 'tardis',
    name: 'TARDIS',
    pos: 'AG',
    slot: { left: '17%', top: '16%' },
    cardClass: 'gold', icon: 'chart', type: 'Data / ML',
    desc: "Service d'analyse de données SNCF. Nettoyage EDA, modèles ML (Random Forest, XGBoost) pour prédire les retards de trains. Dashboard Streamlit interactif.",
    tags: ['Python', 'pandas', 'scikit-learn', 'Streamlit'],
    role: 'Équipe de 3', result: 'TODO', status: 'termine',
    stats6: { complexite: 70, impact: 60, technique: 75, collectif: 70, ia: 80, finition: 65 },
    links: { repo: null, demo: null }, note: 'Repo Epitech privé.',
  },
  {
    id: 'portfolio-self',
    name: 'Idriss FC 27',
    pos: 'AD',
    slot: { left: '83%', top: '16%' },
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
    slot: { left: '50%', top: '38%' },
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
    slot: { left: '22%', top: '42%' },
    cardClass: 'bronze',
    icon: 'book',
    type: 'Fondamentaux Java',
    desc: "10 jours intensifs (31 août → 11 septembre 2026) : POO, héritage, interfaces, génériques, design patterns, réflexion et annotations. Validé par une soutenance orale.",
    tags: ['Java', 'POO', 'Design Patterns'],
    role: 'Exercices individuels quotidiens, soutenance orale finale',
    result: 'Validé par soutenance orale',
    status: 'termine',
    stats6: { complexite: 68, impact: 55, technique: 75, collectif: 10, ia: 5, finition: 65 },
    links: { repo: null, demo: null },
    note: 'Repo Epitech privé (10 dépôts, un par jour) — pas de lien unique pertinent.',
  },
  {
    id: 'alice',
    name: 'Alice in Wonderland',
    pos: 'MC',
    slot: { left: '78%', top: '42%' },
    cardClass: 'special', icon: 'book', type: 'NLP Engine',
    desc: "Moteur NLP analysant les livres Project Gutenberg. Extraction diversité lexicale, personnages et lieux via spaCy. Similarité cosinus pour recommandations.",
    tags: ['Python', 'spaCy', 'NLP'],
    role: 'Binôme', result: 'TODO', status: 'termine',
    stats6: { complexite: 65, impact: 45, technique: 70, collectif: 55, ia: 78, finition: 60 },
    links: { repo: null, demo: null }, note: 'Repo Epitech privé.',
  },
  {
    id: 'logiraz',
    name: 'Site LOGIRAZ',
    pos: 'DC',
    slot: { left: '37%', top: '66%' },
    cardClass: 'silver',
    icon: 'design',
    type: 'Stage / Web',
    desc: "Site vitrine d'une entreprise de transport et logistique (Auvergne-Rhône-Alpes), réalisé pendant un stage : présentation des services, de la flotte et des entrepôts.",
    tags: ['HTML', 'CSS', 'JavaScript'],
    role: 'Développement complet pendant un stage',
    result: 'Livré au client, démo en ligne',
    status: 'termine',
    stats6: { complexite: 60, impact: 75, technique: 70, collectif: 40, ia: 5, finition: 80 },
    links: { repo: 'https://github.com/idriss678/logiraz-preview', demo: 'https://idriss678.github.io/logiraz-preview/' },
    note: null,
  },
  {
    id: 'nb',
    name: 'NextBuy',
    pos: 'DG',
    slot: { left: '12%', top: '64%' },
    cardClass: 'gold', icon: 'chart', type: 'Data / ML',
    desc: "Intelligence décisionnelle pour plateforme de livraison. ML pour prédire fidélité client et volume de commandes. Dashboard Streamlit.",
    tags: ['Python', 'ML', 'Streamlit', 'SQL'],
    role: 'Équipe de 4', result: 'TODO', status: 'termine',
    stats6: { complexite: 72, impact: 62, technique: 76, collectif: 75, ia: 80, finition: 65 },
    links: { repo: null, demo: null }, note: 'Repo Epitech privé.',
  },
  {
    id: 'cvrie',
    name: 'CVRIE',
    pos: 'DD',
    slot: { left: '88%', top: '64%' },
    cardClass: 'gold', icon: 'chart', type: 'IA Médicale',
    desc: "Classification d'images médicales (BloodMNIST, 8 types de cellules) avec un modèle SVM, et clustering non supervisé de témoignages de patients pour identifier des profils.",
    tags: ['Python', 'Scikit-learn', 'SVM', 'Clustering'],
    role: 'Projet de groupe Epitech', result: 'F1-score de 88 % sur la classification', status: 'termine',
    stats6: { complexite: 78, impact: 58, technique: 80, collectif: 55, ia: 88, finition: 62 },
    links: { repo: null, demo: null }, note: 'Repo Epitech privé.',
  },
  {
    id: 'hj',
    name: 'Hack & Juice',
    pos: 'DC',
    slot: { left: '63%', top: '66%' },
    cardClass: 'red-special', icon: 'lock', type: 'Cybersécurité',
    desc: "Étude technique sur application web : simulation d'attaques OWASP, évaluation de la résistance du système, propositions de solutions.",
    tags: ['Pentest', 'OWASP', 'Burp Suite'],
    role: 'Binôme', result: 'TODO', status: 'termine',
    stats6: { complexite: 68, impact: 55, technique: 72, collectif: 55, ia: 10, finition: 60 },
    links: { repo: null, demo: null }, note: 'Repo Epitech privé.',
  },
  {
    id: 'delegue',
    name: 'Délégué & mentor',
    pos: 'GB',
    captain: true,
    slot: { left: '50%', top: '88%' },
    cardClass: 'bronze',
    icon: 'person',
    type: 'Leadership',
    desc: 'Délégué des Bachelor 2 : représente sa promotion et accompagne des étudiants plus jeunes.',
    tags: ['Leadership', 'Mentorat'],
    role: 'Représentation de la promo, accompagnement des plus jeunes',
    result: 'TODO (actions concrètes à citer si tu veux)',
    status: 'en-cours',
    stats6: { complexite: 55, impact: 75, technique: 10, collectif: 90, ia: 5, finition: 70 },
    links: { repo: null, demo: null },
    note: null,
  },
];

// ── Banc — projets Epitech de réserve (pas de hors-sujet ici) ────
const BANC_RAW = [
  {
    id: 'dripday', name: 'DRIPDAY', cardClass: 'silver', icon: 'design', type: 'Product Design',
    desc: "Application web sociale pour digitaliser son dressing. Suggestions automatiques d'outfits, gamification sociale.",
    tags: ['UX/UI', 'Figma', 'Product Design'],
    role: 'TODO', result: 'TODO', status: 'termine',
    stats6: { complexite: 62, impact: 62, technique: 65, collectif: 30, ia: 5, finition: 75 },
    links: { repo: null, demo: null }, note: "Projet design, pas de code — lien Figma à ajouter si public.",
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
    id: 'starttrek', name: 'Start Trek', cardClass: 'gold', icon: 'star', type: 'Reinforcement Learning',
    desc: "Comparer DQN et PPO pour faire atterrir un module lunaire sur simulateur. Agent DQN avec tampon de rejeu (replay buffer), puis une version améliorée : retours multi-pas, normalisation, évaluation sur des seeds jamais vues.",
    tags: ['Python', 'PyTorch', 'Gymnasium', 'DQN', 'PPO'],
    role: "Binôme : implémentation de l'agent DQN",
    result: 'Score moyen de −182 à plus de 200 sur 100 atterrissages. Seuil atteint en ~300 000 pas (DQN) contre 2 millions (PPO).',
    status: 'termine',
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
    id: '2dgame', name: 'Escape Epitech', cardClass: 'bronze', icon: 'design', type: 'Jeu 2D Java',
    desc: "Jeu 2D d'infiltration et de réflexion en Java/JavaFX. Architecture orientée objet, 3 niveaux de difficulté, 7 salles à énigmes et plusieurs fins possibles.",
    tags: ['Java', 'JavaFX', 'POO', 'Design Patterns'],
    role: 'Projet en binôme', result: 'TODO', status: 'termine',
    stats6: { complexite: 68, impact: 50, technique: 72, collectif: 55, ia: 5, finition: 70 },
    links: { repo: null, demo: null }, note: 'Repo Epitech privé.',
  },
];

// ── Staff ───────────────────────────────────────────────────────
// Vide pour l'instant : pas de staff issu d'un projet Epitech.
const STAFF_RAW = [];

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

// ── Domain filters (squad section) ──────────────────────────────
// Derived from each player's type and tags, so adding a project
// never requires touching this list.
export const DOMAINS = [
  { id: 'ia', label: 'IA et ML', re: /\b(IA|NLP|ML|LLM)\b|Learning|Ollama|spaCy|Detoxify|SVM|DQN|PPO|Prompt/i },
  { id: 'data', label: 'Data', re: /Data|pandas|SQL|Streamlit|scikit|Clustering/i },
  { id: 'web', label: 'Web', re: /React|HTML|CSS|JavaScript|Node|Web|Front|Electron/i },
  { id: 'secu', label: 'Sécurité', re: /Sécurité|Cyber|Pentest|OWASP|Red Teaming|Burp/i },
];

export function inDomain(player, domainId) {
  const d = DOMAINS.find((x) => x.id === domainId);
  return !d || d.re.test([player.type, ...player.tags].join(' '));
}

// Order used to browse sheets with the arrow keys
export const PLAYER_ORDER = [...TITULAIRES, ...BANC, ...STAFF].map((p) => p.id);
