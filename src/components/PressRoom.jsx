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
    a: "Oui : je suis disponible pour un stage d'avril à juillet 2027, puis une alternance dès septembre 2027.",
    keywords: ['disponib', 'stage', 'alternance', 'quand'],
  },
  {
    q: "C'est quoi Save Your Friends ?",
    a: "Un bot Discord anti-harcèlement actif sur 5 à 6 serveurs, plusieurs milliers d'utilisateurs. Détection de toxicité hybride (machine learning + regex) pour filtrer et sanctionner automatiquement, et un assistant basé sur un LLM local (Mistral) qui oriente les victimes vers des services d'aide.",
    keywords: ['friends', 'discord', 'harcèlement', 'harcelement', 'bot'],
  },
  {
    q: 'En quoi consiste CVRIE ?',
    a: "Un projet de groupe Epitech : classification d'images médicales (BloodMNIST, 8 types de cellules) avec un modèle SVM, F1-score de 88 %. Et du clustering non supervisé sur des témoignages de patients pour identifier des profils.",
    keywords: ['cvrie', 'médical', 'medical', 'santé', 'sante'],
  },
  {
    q: 'As-tu une expérience en entreprise ?',
    a: "Oui : stagiaire développeur web chez Logiraz (juillet-août 2026). J'ai conçu et développé leur site, de la maquette à la livraison.",
    keywords: ['logiraz', 'experience', 'expérience', 'entreprise', 'pro'],
  },
  {
    q: 'Quelles sont tes compétences ?',
    a: 'IA & ML : Python, Scikit-learn, NLP, LLM local (Mistral). Data : Pandas, NumPy, Streamlit. Dev : Java, React, JavaScript, API REST. Cybersécurité : pentest OWASP.',
    keywords: ['compétence', 'competence', 'stack', 'techno', 'savoir'],
  },
  {
    q: 'Tu fais autre chose que coder ?',
    a: "Je suis délégué des Bachelor 2 et mentor d'étudiants de 1ère année à Epitech Marseille, et bénévole au pôle logistique du DevFest Marseille (novembre 2026).",
    keywords: ['délégué', 'delegue', 'mentor', 'engagement', 'leadership'],
  },
  {
    q: "Quel est ton niveau d'anglais ?",
    a: 'B2 (TOEIC). Je parle aussi français et arabe, langues maternelles.',
    keywords: ['anglais', 'english', 'toeic', 'langue'],
  },
  {
    q: 'Comment te contacter ?',
    a: 'Le plus simple : le formulaire en bas de cette page, ou directement par email à idriss.abdellaoui@epitech.eu.',
    keywords: ['contact', 'joindre', 'email', 'mail'],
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
  const transcriptRef = useRef(null);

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
  );
}
