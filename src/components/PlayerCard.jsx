// ─────────────────────────────────────────────────────────────
//  src/components/PlayerCard.jsx
//  Football-game style card. Every inner size is in `em`, so a
//  single font-size per size class scales the whole card evenly.
// ─────────────────────────────────────────────────────────────
import { ICONS } from '../data/profile.js';

/**
 * @param {object}        data      — { name, pos, rating, cardClass, icon, flag, stats:[{v,l}] }
 * @param {string}        size      — 'xs' | 'sm' | 'md' | 'lg'
 * @param {function|null} onClick   — when set, the card is a button
 */
export default function PlayerCard({ data, size = 'sm', onClick = null }) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      className={`card card-${size} tier-${data.cardClass}`}
      onClick={onClick ?? undefined}
      aria-label={onClick ? `Voir la fiche ${data.name}, note ${data.rating}` : undefined}
    >
      <span className="card-face">
        <span className="card-head">
          <span className="card-rating">{data.rating}</span>
          <span className="card-pos">{data.pos}</span>
          <span className="card-flag" aria-hidden="true">{data.flag}</span>
        </span>
        <span className="card-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[data.icon] ?? '' }} />
        <span className="card-name">{data.name}</span>
        <span className="card-stats">
          {(data.stats ?? []).map((s) => (
            <span key={s.l} className="card-stat">
              <b>{s.v}</b>
              <small>{s.l}</small>
            </span>
          ))}
        </span>
      </span>
    </Tag>
  );
}
