// ─────────────────────────────────────────────────────────────
//  src/sections/Squad.jsx
//  The squad: 11 starters on a 4-3-3 pitch, the bench beside it.
//  Every player is an Epitech project; clicking opens its sheet.
// ─────────────────────────────────────────────────────────────
import { useState } from 'react';
import PlayerCard from '../components/PlayerCard.jsx';
import { TITULAIRES, BANC, DOMAINS, inDomain } from '../data/squad.js';

const ALL = [...TITULAIRES, ...BANC];

const PROJECTS = [...TITULAIRES, ...BANC].filter((p) => p.type !== 'Leadership').length;

export default function Squad({ onOpen }) {
  // null = every player shown; otherwise players outside the domain are dimmed
  const [domain, setDomain] = useState(null);
  const off = (p) => (domain && !inDomain(p, domain) ? ' is-off' : '');

  return (
    <section className="section" id="effectif">
      <div className="section-head">
        <h2 className="section-title">L'effectif</h2>
        <p className="section-lead">
          {PROJECTS} projets réalisés à Epitech, plus mon rôle de délégué en gardien, alignés en 4-3-3. Clique sur un joueur pour ouvrir sa fiche :
          contexte, rôle, technos et résultat.
        </p>
        <dl className="team-meta">
          <div><dt>Formation</dt><dd>4-3-3</dd></div>
          <div><dt>Titulaires</dt><dd>{TITULAIRES.length}</dd></div>
          <div><dt>Remplaçants</dt><dd>{BANC.length}</dd></div>
        </dl>
      </div>

      <div className="filters" role="group" aria-label="Filtrer les projets par domaine">
        <button type="button" className="filter" aria-pressed={domain === null} onClick={() => setDomain(null)}>
          Tout l'effectif <span>{ALL.length}</span>
        </button>
        {DOMAINS.map((d) => (
          <button
            key={d.id}
            type="button"
            className="filter"
            aria-pressed={domain === d.id}
            onClick={() => setDomain(domain === d.id ? null : d.id)}
          >
            {d.label} <span>{ALL.filter((p) => inDomain(p, d.id)).length}</span>
          </button>
        ))}
      </div>

      <div className="squad">
        <div className="pitch" role="list" aria-label="Titulaires">
          <span className="pitch-mark half" />
          <span className="pitch-mark circle" />
          <span className="pitch-mark box top" />
          <span className="pitch-mark box bottom" />
          {TITULAIRES.map((p) => (
            <div key={p.id} role="listitem" className={`slot${off(p)}`} style={{ left: p.slot.left, top: p.slot.top }}>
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
              <li key={p.id} className={off(p).trim() || undefined}>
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
