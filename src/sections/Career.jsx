// ─────────────────────────────────────────────────────────────
//  src/sections/Career.jsx
//  Career mode: seasons in order, the next transfer left open.
// ─────────────────────────────────────────────────────────────
import { CAREER, TEAM_PHOTO } from '../data/profile.js';

export default function Career() {
  return (
    <section className="section section-mist" id="carriere">
      <div className="section-head">
        <h2 className="section-title">Mode carrière</h2>
        <p className="section-lead">Du lycée à Epitech, et le prochain transfert reste à écrire.</p>
      </div>

      <div className="career">
        <ol className="seasons">
          {CAREER.map((c, i) => (
            <li key={c.title} className={`season${c.current ? ' current' : ''}${c.future ? ' future' : ''}`}>
              <span className="season-num">Saison {i + 1}</span>
              <span className="season-date">{c.date}</span>
              <h3 className="season-title">{c.title}</h3>
              <p className="season-desc">{c.desc}</p>
              {c.current && <span className="tag-live">En cours</span>}
              {c.link && (
                <a className="text-link" href={c.link} target="_blank" rel="noreferrer">Voir le site livré</a>
              )}
              {c.future && <a className="text-link" href="#contact">Proposer un stage</a>}
            </li>
          ))}
        </ol>

        <figure className="team-photo">
          <img src={TEAM_PHOTO} alt="Idriss et son groupe de projet à Epitech Marseille" loading="lazy" decoding="async" />
          <figcaption>L'Équipe des Ténèbres, mon groupe à Epitech Marseille.</figcaption>
        </figure>
      </div>
    </section>
  );
}
