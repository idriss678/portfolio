// ─────────────────────────────────────────────────────────────
//  src/sections/Squad.jsx
//  The squad: 11 starters on a 4-3-3 pitch, the bench beside it.
//  Every player is an Epitech project; clicking opens its sheet.
// ─────────────────────────────────────────────────────────────
import PlayerCard from '../components/PlayerCard.jsx';
import { TITULAIRES, BANC } from '../data/squad.js';

const PROJECTS = [...TITULAIRES, ...BANC].filter((p) => p.type !== 'Leadership').length;

export default function Squad({ onOpen }) {
  return (
    <section className="section" id="effectif">
      <div className="section-head">
        <h2 className="section-title">L'effectif</h2>
        <p className="section-lead">
          {PROJECTS} projets réalisés à Epitech, alignés en 4-3-3. Clique sur un joueur pour ouvrir sa fiche :
          contexte, rôle, technos et résultat.
        </p>
        <dl className="team-meta">
          <div><dt>Formation</dt><dd>4-3-3</dd></div>
          <div><dt>Titulaires</dt><dd>{TITULAIRES.length}</dd></div>
          <div><dt>Remplaçants</dt><dd>{BANC.length}</dd></div>
        </dl>
      </div>

      <div className="squad">
        <div className="pitch" role="list" aria-label="Titulaires">
          <span className="pitch-mark half" />
          <span className="pitch-mark circle" />
          <span className="pitch-mark box top" />
          <span className="pitch-mark box bottom" />
          {TITULAIRES.map((p) => (
            <div key={p.id} role="listitem" className="slot" style={{ left: p.slot.left, top: p.slot.top }}>
              <PlayerCard data={{ ...p, stats: p.cardStats }} size="sm" onClick={() => onOpen(p.id)} />
              <span className="slot-pos">
                {p.pos}
                {p.captain && <abbr className="captain" title="Capitaine">C</abbr>}
              </span>
            </div>
          ))}
        </div>

        <aside className="bench" aria-label="Banc">
          <h3 className="bench-title">Sur le banc</h3>
          <ul className="bench-list">
            {BANC.map((p) => (
              <li key={p.id}>
                <button type="button" className="bench-row" onClick={() => onOpen(p.id)}>
                  <span className={`bench-rating tier-${p.cardClass}`}>{p.rating}</span>
                  <span className="bench-info">
                    <span className="bench-name">{p.name}</span>
                    <span className="bench-type">{p.type}</span>
                  </span>
                  <span className="bench-open" aria-hidden="true">Fiche</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
