// ─────────────────────────────────────────────────────────────
//  src/sections/Highlights.jsx
//  "Temps forts": the strongest measured results, styled like
//  replay tiles. Every figure comes from the CV and opens the
//  sheet of the project it belongs to.
// ─────────────────────────────────────────────────────────────

const HIGHLIGHTS = [
  {
    id: 'cvrie',
    figure: '88 %',
    text: "de F1-score en classification d'images médicales (BloodMNIST, 8 classes).",
    project: 'CVRIE',
  },
  {
    id: 'starttrek',
    figure: '−182 → 200',
    text: "score moyen de mon agent DQN sur 100 atterrissages lunaires.",
    project: 'LunarLander',
  },
  {
    id: 'starttrek',
    figure: '300 k',
    text: 'pas pour atteindre le seuil en DQN, contre 2 millions en PPO.',
    project: 'LunarLander',
  },
  {
    id: 'syf',
    figure: '5 à 6',
    text: "serveurs Discord protégés par mon bot anti-harcèlement, des milliers d'utilisateurs.",
    project: 'Save Your Friends',
  },
];

export default function Highlights({ onOpen }) {
  return (
    <section className="section highlights" aria-labelledby="hl-title">
      <div className="hl-head">
        <h2 id="hl-title" className="hl-title">Temps forts</h2>
        <p className="hl-lead">Des résultats mesurés, pas des promesses. Clique pour revoir l'action.</p>
      </div>
      <ul className="hl-grid">
        {HIGHLIGHTS.map((h) => (
          <li key={h.figure}>
            <button type="button" className="hl" onClick={() => onOpen(h.id)}>
              <span className="hl-replay" aria-hidden="true">Replay</span>
              <span className="hl-figure">{h.figure}</span>
              <span className="hl-text">{h.text}</span>
              <span className="hl-project">{h.project}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
