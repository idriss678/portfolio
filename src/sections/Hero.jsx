// ─────────────────────────────────────────────────────────────
//  src/sections/Hero.jsx
//  Full-bleed "home kit" block: name set like a shirt nameset,
//  short pitch, the player card, and a live ticker of real facts.
// ─────────────────────────────────────────────────────────────
import HoloCard from '../components/HoloCard.jsx';
import { IDRISS_CARD, CV_PDF, TICKER } from '../data/profile.js';

// Player bio, as on a game's player screen. Facts from the CV.
const BIO = [
  { k: 'Poste', v: 'IA et data' },
  { k: 'Club', v: 'Epitech Marseille' },
  { k: 'Disponible', v: 'Avril 2027' },
  { k: 'Langues', v: 'FR, AR, EN (B2)' },
];

export default function Hero() {
  return (
    <section className="hero" id="top">
      <PitchLines />

      <div className="hero-inner">
        <div className="hero-text">
          <p className="hero-kicker">
            <span className="live-dot" aria-hidden="true" />
            Saison 2026-27, Epitech Marseille
          </p>
          <h1 className="hero-name">
            <span>Idriss</span>
            <span>Abdellaoui</span>
          </h1>
          <p className="hero-pitch">
            Étudiant en 2ᵉ année, spécialisé IA et data. Je construis des modèles de machine learning
            et des outils IA utilisés par de vrais utilisateurs.
          </p>
          <div className="hero-actions">
            <a className="btn btn-white" href="#effectif">Voir mes projets</a>
            <a className="btn btn-ghost" href={CV_PDF} download="CV_Idriss_Abdellaoui.pdf">Télécharger le CV</a>
          </div>
          <dl className="hero-bio">
            {BIO.map((b) => (
              <div key={b.k}><dt>{b.k}</dt><dd>{b.v}</dd></div>
            ))}
          </dl>
        </div>

        <div className="hero-card">
          <HoloCard data={IDRISS_CARD} size="lg" />
        </div>
      </div>

      <div className="ticker" aria-label="Infos clés">
        <div className="ticker-track">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="ticker-item" aria-hidden={i >= TICKER.length || undefined}>
              <Ball /> {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Half-way line and centre circle, drawn huge behind the hero text. */
function PitchLines() {
  return (
    <svg className="hero-lines" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <line x1="640" y1="-10" x2="640" y2="610" />
      <circle cx="640" cy="300" r="190" />
      <circle cx="640" cy="300" r="6" className="dot" />
      <rect x="880" y="120" width="140" height="360" />
      <rect x="950" y="210" width="70" height="180" />
    </svg>
  );
}

function Ball() {
  return (
    <svg className="ball" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="7" />
      <path d="M8 4.5 L11 6.7 L9.9 10.2 H6.1 L5 6.7 Z" />
    </svg>
  );
}
