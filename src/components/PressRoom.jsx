// ─────────────────────────────────────────────────────────────
//  src/components/PressRoom.jsx
//  Conférence de presse interactive : clique une question (ou
//  écris la tienne), "Idriss" répond avec de vraies infos de son
//  CV. Pas de LLM, pas de backend — juste un vrai index de
//  questions/réponses, pour ne jamais rien inventer.
// ─────────────────────────────────────────────────────────────
import { useState, useRef, useEffect } from 'react';

const FAQ = [
  {
    q: 'Es-tu disponible pour un stage ?',
    a: "Oui : je cherche un stage de 4 à 6 mois à partir de mai 2027, en développement logiciel, data ou IA. Puis une alternance d'un an.",
    keywords: ['disponib', 'stage', 'alternance', 'quand', 'durée', 'duree'],
  },
  {
    q: 'Tu viendrais au Canada ?',
    a: "Oui. Je vise la France ou Montréal / Québec, et je suis admissible au permis Stage coop international du Canada.",
    keywords: ['canada', 'montréal', 'montreal', 'québec', 'quebec', 'étranger', 'etranger', 'mobilité', 'mobilite', 'visa'],
  },
  {
    q: "C'est quoi Save Your Friends ?",
    a: "Un bot Discord anti-harcèlement actif sur 5 à 6 serveurs, utilisé par des milliers de personnes. Détection hybride des messages toxiques (machine learning + expressions régulières), sanctions automatiques selon la gravité, et un assistant sur un LLM local (Mistral) qui oriente les victimes vers des services d'aide.",
    keywords: ['friends', 'discord', 'harcèlement', 'harcelement', 'bot'],
  },
  {
    q: 'Ton meilleur résultat en IA ?',
    a: "LunarLander, en binôme : j'ai implémenté l'agent DQN avec replay buffer. Score moyen passé de −182 à plus de 200 sur 100 atterrissages, seuil atteint en environ 300 000 pas contre 2 millions pour le PPO.",
    keywords: ['lunar', 'lander', 'renforcement', 'dqn', 'ppo', 'meilleur', 'fier', 'résultat', 'resultat'],
  },
  {
    q: 'En quoi consiste CVRIE ?',
    a: "Classification d'images médicales (BloodMNIST, 8 classes) par SVM, avec un F1-score de 88 %. Et du clustering non supervisé sur des témoignages de patients pour identifier des profils.",
    keywords: ['cvrie', 'médical', 'medical', 'santé', 'sante', 'image'],
  },
  {
    q: 'As-tu une expérience en entreprise ?',
    a: "Oui : stagiaire développeur web chez Logiraz à Marseille (juillet-août 2026). J'ai conçu et développé leur site vitrine, de la maquette à la livraison. J'ai aussi travaillé pendant mes études : caisse, vente, coaching de basket.",
    keywords: ['logiraz', 'experience', 'expérience', 'entreprise', 'pro', 'travail', 'job'],
  },
  {
    q: 'Quelles sont tes compétences ?',
    a: "IA : scikit-learn, XGBoost, PyTorch, TensorFlow, Hugging Face, LangChain, RAG. Data : pandas, NumPy, Streamlit, Power BI. Langages : Python, Java, C, C++, C#, JavaScript, TypeScript, SQL. Web : React, Node.js, Django, FastAPI, Spring.",
    keywords: ['compétence', 'competence', 'stack', 'techno', 'savoir', 'langage', 'outil'],
  },
  {
    q: 'Tu fais autre chose que coder ?',
    a: "Je suis délégué des Bachelor 2 et mentor à Epitech Marseille, bénévole au DevFest Marseille, et j'entraîne des jeunes au basketball.",
    keywords: ['délégué', 'delegue', 'mentor', 'engagement', 'leadership', 'basket', 'sport', 'loisir'],
  },
  {
    q: "Quel est ton niveau d'anglais ?",
    a: 'B2 (TOEIC). Je parle aussi français et arabe, langues maternelles.',
    keywords: ['anglais', 'english', 'toeic', 'langue'],
  },
  {
    q: 'Comment te contacter ?',
    a: "Le plus simple : le formulaire en bas de cette page, l'email idriss.abdellaoui@epitech.eu, ou LinkedIn.",
    keywords: ['contact', 'joindre', 'email', 'mail', 'linkedin'],
  },
];

function findAnswer(query) {
  const q = query.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const item of FAQ) {
    const score = item.keywords.filter((k) => q.includes(k)).length;
    if (score > bestScore) { bestScore = score; best = item; }
  }
  return bestScore > 0 ? best.a : null;
}

export default function PressRoom() {
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Bonjour, je suis prêt. Choisis une question ou écris la tienne.' },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [live, setLive] = useState(false);     // journalists have rushed in
  const [flashes, setFlashes] = useState(0);   // bumping it replays the camera flashes
  const transcriptRef = useRef(null);
  const stageRef = useRef(null);

  // The press rushes in the first time the stage is on screen
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !('IntersectionObserver' in window)) { setLive(true); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setLive(true); setFlashes((n) => n + 1); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Scroll the transcript only, never the page (it sits mid-page now).
  useEffect(() => {
    const el = transcriptRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  // The question shows at once, the answer after a short "typing" beat
  const ask = (question) => {
    if (typing) return;
    const answer = findAnswer(question)
      ?? "Je n'ai pas de réponse toute faite pour ça. Pose-la-moi directement avec le formulaire en bas de page.";
    setMessages((m) => [...m, { from: 'user', text: question }]);
    setInput('');
    setTyping(true);
    setFlashes((n) => n + 1);
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', text: answer }]);
      setTyping(false);
    }, 650);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) ask(input.trim());
  };

  return (
    <div className={`press-stage${live ? ' live' : ''}`} ref={stageRef}>
      <div className="press-wall" aria-hidden="true" />
      <div className="press-flashes" key={flashes} aria-hidden="true">
        {flashes > 0 && FLASHES.map((f, i) => <span key={i} style={f} />)}
      </div>

    <div className="press-room">
      <div className="press-transcript" ref={transcriptRef} aria-live="polite">
        {messages.map((m, i) => (
          <div key={i} className={`press-bubble ${m.from}`}>{m.text}</div>
        ))}
        {typing && (
          <div className="press-bubble bot typing" aria-label="Idriss écrit">
            <span /><span /><span />
          </div>
        )}
      </div>

      <div className="press-chips">
        {FAQ.map((item) => (
          <button key={item.q} className="press-chip" onClick={() => ask(item.q)}>
            {item.q}
          </button>
        ))}
      </div>

      <form className="press-form" onSubmit={handleSubmit}>
        <input
          className="press-input"
          aria-label="Ta question"
          placeholder="Pose ta propre question…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="press-send" aria-label="Poser la question">Poser</button>
      </form>
    </div>

      <div className="press-crowd" aria-hidden="true">
        {CROWD.map((kind, i) => (
          <Journalist key={i} kind={kind} index={i} />
        ))}
      </div>
    </div>
  );
}

// Flash bursts on the backdrop (position + delay), replayed on each question
const FLASHES = [
  { left: '1%', top: '14%', animationDelay: '0ms' },
  { left: '99%', top: '34%', animationDelay: '90ms' },
  { left: '2%', top: '70%', animationDelay: '170ms' },
  { left: '98%', top: '86%', animationDelay: '240ms' },
];

// Who is in the front row, left to right
const CROWD = ['mic', 'camera', 'mic', 'note', 'mic', 'camera', 'mic'];

/** One journalist silhouette: a mic, a camera or a notepad raised to the podium. */
function Journalist({ kind, index }) {
  const tone = ['#1b1e4b', '#2a2f72', '#14163a'][index % 3];
  return (
    <svg className="journalist" viewBox="0 0 80 120" style={{ '--i': index }}>
      {/* raised arm + prop, drawn first so the shoulder covers the arm's base */}
      {kind === 'mic' && (
        <g>
          <line x1="56" y1="80" x2="64" y2="20" stroke={tone} strokeWidth="6" strokeLinecap="round" />
          <rect x="58" y="22" width="13" height="10" rx="2" fill="#2433ff" />
          <circle cx="65" cy="14" r="7" fill="#ff5b2e" />
        </g>
      )}
      {kind === 'note' && (
        <g>
          <line x1="22" y1="80" x2="16" y2="36" stroke={tone} strokeWidth="6" strokeLinecap="round" />
          <rect x="4" y="14" width="22" height="28" rx="2" fill="#ffffff" stroke={tone} strokeWidth="2" />
          <line x1="9" y1="23" x2="21" y2="23" stroke="#2433ff" strokeWidth="2" />
          <line x1="9" y1="29" x2="19" y2="29" stroke="#2433ff" strokeWidth="2" />
        </g>
      )}
      <circle cx="40" cy="52" r="15" fill={tone} />
      <path d="M8 120 Q10 74 40 72 Q70 74 72 120 Z" fill={tone} />
      {/* the camera sits in front of the face */}
      {kind === 'camera' && (
        <g>
          <rect x="24" y="30" width="12" height="6" rx="2" fill="#3a3f8f" />
          <rect x="18" y="35" width="44" height="26" rx="4" fill="#3a3f8f" />
          <circle cx="40" cy="48" r="9" fill="#ffffff" opacity=".9" />
          <circle cx="40" cy="48" r="5" fill="#2433ff" />
        </g>
      )}
    </svg>
  );
}
