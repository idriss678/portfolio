// ─────────────────────────────────────────────────────────────
//  src/components/Modal.jsx
//  Player sheet: opens when a card of the squad is clicked.
//  Closes on Escape, on the backdrop or on the close button.
// ─────────────────────────────────────────────────────────────
import { useEffect, useRef } from 'react';
import PlayerCard from './PlayerCard.jsx';

const STATUS = {
  termine: 'Terminé',
  'en-cours': 'En cours',
  'en-preparation': 'En préparation',
};

// A field still marked TODO in squad.js is not shown to visitors.
const known = (v) => v && !String(v).startsWith('TODO');

/**
 * @param {object|null} player
 * @param {function}    onClose
 * @param {{prev:object,next:object}} neighbours — sheets reachable with ← / →
 * @param {function}    onGo     — opens another sheet by id
 */
export default function Modal({ player, onClose, neighbours, onGo }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!player) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onGo(neighbours.prev.id);
      if (e.key === 'ArrowRight') onGo(neighbours.next.id);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [player, onClose, neighbours, onGo]);

  // The sheet remounts on each browse step (key={id}); keep keyboard focus inside it
  const openId = player?.id;
  useEffect(() => {
    if (openId) closeRef.current?.focus({ preventScroll: true });
  }, [openId]);

  if (!player) return null;
  const p = player;

  return (
    <div className="sheet-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sheet" key={p.id} role="dialog" aria-modal="true" aria-labelledby="sheet-title">
        <button ref={closeRef} className="sheet-close" onClick={onClose} aria-label="Fermer la fiche">
          ✕
        </button>

        <div className="sheet-card">
          <PlayerCard data={{ ...p, stats: p.cardStats }} size="md" />
        </div>

        <div className="sheet-body">
          <p className="sheet-type">
            {p.type}
            {p.pos && <span className="sheet-pos">{p.pos}</span>}
            {STATUS[p.status] && <span className={`sheet-status ${p.status}`}>{STATUS[p.status]}</span>}
          </p>
          <h3 id="sheet-title" className="sheet-title">{p.name}</h3>
          <p className="sheet-desc">{p.desc}</p>

          <ul className="chips">
            {p.tags.map((t) => <li key={t}>{t}</li>)}
          </ul>

          {(known(p.role) || known(p.result)) && (
            <dl className="sheet-facts">
              {known(p.role) && (<div><dt>Rôle</dt><dd>{p.role}</dd></div>)}
              {known(p.result) && (<div><dt>Résultat</dt><dd>{p.result}</dd></div>)}
            </dl>
          )}

          <div className="sheet-stats">
            {p.detStats.map((s) => (
              <div key={s.l} className="sheet-stat">
                <span className="sheet-stat-label">{s.l}</span>
                <span className="bar"><span style={{ width: `${s.v}%` }} /></span>
                <span className={`attr-num ${tierOf(s.v)}`}>{s.v}</span>
              </div>
            ))}
          </div>

          <div className="sheet-links">
            {p.links?.demo && (
              <a className="btn btn-kit" href={p.links.demo} target="_blank" rel="noreferrer">Voir le site</a>
            )}
            {p.links?.repo && (
              <a className="btn btn-line" href={p.links.repo} target="_blank" rel="noreferrer">Voir le code</a>
            )}
            {!p.links?.repo && p.note?.includes('privé') && (
              <p className="sheet-note">Code hébergé sur le GitHub privé d'Epitech : pas de lien public.</p>
            )}
          </div>

          <nav className="sheet-nav" aria-label="Autres fiches">
            <button type="button" onClick={() => onGo(neighbours.prev.id)}>
              <kbd aria-hidden="true">←</kbd> {neighbours.prev.name}
            </button>
            <button type="button" onClick={() => onGo(neighbours.next.id)}>
              {neighbours.next.name} <kbd aria-hidden="true">→</kbd>
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}

/** Same colour code as football games: green is strong, amber is average. */
export function tierOf(v) {
  if (v >= 80) return 'hi';
  if (v >= 65) return 'mid';
  return 'lo';
}
