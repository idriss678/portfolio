// ─────────────────────────────────────────────────────────────
//  src/data/profile.js
//  Everything about Idriss that is not a project: player card,
//  attributes, career, contact. Facts come from the CV only.
// ─────────────────────────────────────────────────────────────

export const CV_PDF = `${import.meta.env.BASE_URL}CV_Epitech_Stage.pdf`;
export const TEAM_PHOTO = `${import.meta.env.BASE_URL}team_photo.jpeg`;
export const EMAIL = 'idriss.abdellaoui@epitech.eu';
export const GITHUB = 'https://github.com/idriss678';
export const LINKEDIN = 'https://www.linkedin.com/in/idriss-abdellaoui-51625b3a1';

// Card icons (inline SVG, drawn in the card's ink colour)
export const ICONS = {
  shield: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 4L34 10L34 22Q34 33 20 38Q6 33 6 22L6 10Z" fill="currentColor" opacity=".3"/><circle cx="20" cy="18" r="5.5" fill="currentColor" opacity=".35"/><path d="M12.5 28Q16 25 20 25Q24 25 27.5 28" stroke="currentColor" opacity=".35" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`,
  chart: `<svg viewBox="0 0 40 40" fill="none"><rect x="3" y="22" width="7" height="14" rx="1.5" fill="currentColor" opacity=".3"/><rect x="16.5" y="13" width="7" height="23" rx="1.5" fill="currentColor" opacity=".3"/><rect x="30" y="7" width="7" height="29" rx="1.5" fill="currentColor" opacity=".3"/></svg>`,
  lock: `<svg viewBox="0 0 40 40" fill="none"><rect x="6" y="17" width="28" height="20" rx="3" fill="currentColor" opacity=".3"/><path d="M13 17V12A7 7 0 0127 12V17" stroke="currentColor" opacity=".3" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`,
  book: `<svg viewBox="0 0 40 40" fill="none"><rect x="5" y="6" width="22" height="30" rx="2" fill="currentColor" opacity=".3"/><rect x="13" y="6" width="22" height="30" rx="2" fill="currentColor" opacity=".2"/></svg>`,
  design: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="14" fill="currentColor" opacity=".25"/><path d="M14 20 Q20 10 26 20 Q20 30 14 20Z" fill="currentColor" opacity=".35"/></svg>`,
  person: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="13" r="9" fill="currentColor" opacity=".3"/><path d="M4 38Q6 26 20 26Q34 26 36 38" fill="currentColor" opacity=".3"/></svg>`,
  star: `<svg viewBox="0 0 40 40" fill="none"><polygon points="20,4 24,16 36,16 27,23 30,36 20,29 10,36 13,23 4,16 16,16" fill="currentColor" opacity=".3"/></svg>`,
};

// Idriss's own card (self-assessed values, unchanged from the previous site)
export const ATTRIBUTES = [
  { short: 'PY', name: 'Python', value: 88 },
  { short: 'SEC', name: 'Cybersécurité', value: 85 },
  { short: 'ML', name: 'Machine learning', value: 82 },
  { short: 'NLP', name: 'NLP', value: 80 },
  { short: 'SQL', name: 'SQL et data', value: 80 },
  { short: 'JS', name: 'JavaScript', value: 75 },
  { short: 'ADP', name: 'Adaptabilité', value: 92 },
];

export const IDRISS_CARD = {
  name: 'Idriss A.',
  pos: 'IA',
  rating: 83,
  cardClass: 'gold',
  icon: 'person',
  flag: '🇫🇷',
  stats: ['PY', 'SEC', 'ML', 'SQL', 'JS', 'ADP'].map((s) => ({
    l: s,
    v: ATTRIBUTES.find((a) => a.short === s).value,
  })),
};

// Full stack from the CV, grouped the same way
export const TOOLS = [
  { group: 'Intelligence artificielle', items: ['scikit-learn', 'XGBoost', 'PyTorch', 'TensorFlow', 'DQN / PPO', 'spaCy', 'Hugging Face', 'LangChain', 'RAG'] },
  { group: 'Data', items: ['pandas', 'NumPy', 'Jupyter', 'Streamlit', 'Power BI'] },
  { group: 'Langages', items: ['Python', 'Java', 'C', 'C++', 'C#', 'JavaScript', 'TypeScript', 'SQL'] },
  { group: 'Web et back-end', items: ['React', 'Node.js', 'Django', 'FastAPI', 'Spring', 'API REST', 'HTML/CSS'] },
  { group: 'Outils', items: ['Git/GitHub', 'Linux', 'Docker', 'CI/CD', 'AWS', 'PostgreSQL', 'MongoDB', 'OWASP', 'Burp Suite'] },
];

export const LANGUAGES = [
  { name: 'Français', level: 'Langue maternelle' },
  { name: 'Arabe', level: 'Langue maternelle' },
  { name: 'Anglais', level: 'B2 (TOEIC)' },
];

export const OFF_PITCH = [
  'Délégué des Bachelor 2 à Epitech Marseille',
  "Mentor d'étudiants de 1ʳᵉ année",
  'Bénévole au pôle logistique du DevFest Marseille (novembre 2026)',
  'Entraîneur de basketball pour les jeunes',
];

// Career, oldest first. `future` = what Idriss is looking for, not a fact.
export const CAREER = [
  {
    date: '2025',
    title: 'Bac au lycée Simone Veil',
    desc: 'Baccalauréat général, spécialités mathématiques, physique et SVT.',
  },
  {
    date: 'Septembre 2025',
    title: 'Piscine Epitech',
    desc: "Marathon d'apprentissage de 10 à 15 h par jour : logique algorithmique, fichiers, programmation orientée objet.",
  },
  {
    date: '2025 – 2028',
    title: 'Bachelor Epitech Marseille',
    desc: 'En 2ᵉ année, spécialisation IA et Data, titre RNCP niveau 6. Délégué de promo.',
    current: true,
  },
  {
    date: 'Juillet – août 2026',
    title: 'Stage chez LOGIRAZ',
    desc: "Développeur web stagiaire à Marseille : site vitrine de l'entreprise conçu et développé, de la maquette à la livraison.",
    link: 'https://idriss678.github.io/logiraz-preview/',
  },
  {
    date: '2024 – 2026',
    title: 'Emplois étudiants',
    desc: 'Caissier en restauration rapide, vendeur polyvalent en épicerie, entraîneur de basketball pour les jeunes. En parallèle des études.',
  },
  {
    date: 'Dès mai 2027',
    title: 'Ton entreprise ?',
    desc: "Je cherche un stage de 4 à 6 mois en France ou à Montréal / Québec, en développement, data ou IA, puis une alternance d'un an.",
    future: true,
  },
];

export const TICKER = [
  'Stage de 4 à 6 mois dès mai 2027',
  'France ou Montréal / Québec',
  'Admissible au permis Stage coop international (Canada)',
  "Puis une alternance d'un an",
  'LunarLander : score moyen de −182 à plus de 200',
  'Save Your Friends protège 5 à 6 serveurs Discord',
  'F1-score de 88 % sur la classification CVRIE',
  'Anglais B2 (TOEIC)',
  'Délégué des Bachelor 2',
];
