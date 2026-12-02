// ─────────────────────────────────────────────────────────────
//  pages/Squad.jsx — Terrain interactif, formation 4-3-3
//  Titulaires sur le terrain, banc et staff dans le panneau latéral.
// ─────────────────────────────────────────────────────────────
import PlayerCard from '../components/PlayerCard.jsx'
import { TITULAIRES, BANC, STAFF } from '../data/squad.js'

const TEAM_RATING = Math.round(
  TITULAIRES.reduce((sum, p) => sum + p.rating, 0) / TITULAIRES.length
)

const TEAM_COLLECTIF = Math.round(
  TITULAIRES.reduce((sum, p) => sum + p.stats6.collectif, 0) / TITULAIRES.length
)

/** Nombre de techs en commun entre deux joueurs (comparaison insensible à la casse). */
function sharedTagCount(a, b) {
  const setA = new Set(a.tags.map((t) => t.toLowerCase()))
  return b.tags.filter((t) => setA.has(t.toLowerCase())).length
}

// Paires de titulaires qui partagent au moins une techno → ligne de collectif.
const COLLECTIF_LINKS = []
for (let i = 0; i < TITULAIRES.length; i++) {
  for (let j = i + 1; j < TITULAIRES.length; j++) {
    const shared = sharedTagCount(TITULAIRES[i], TITULAIRES[j])
    if (shared > 0) {
      COLLECTIF_LINKS.push({
        from: TITULAIRES[i],
        to: TITULAIRES[j],
        strength: shared >= 2 ? 'forte' : 'moyenne',
      })
    }
  }
}

/**
 * @param {function} onOpenModal — ouvre la modale d'un joueur (id)
 */
export default function Squad({ onOpenModal }) {
  return (
    <div className="page-flex active equipe-page">
      {/* ── Header ── */}
      <div className="eq-header">
        <div className="ptitle" style={{ marginBottom: 0 }}>
          Mon <span>Équipe</span>
        </div>
        <div className="eq-meta">
          <div className="formation-badge">4-3-3</div>
          <div className="chem-info">Chimie <span>33/33</span></div>
          <div className="chem-info">Collectif <span>{TEAM_COLLECTIF}</span></div>
          <div className="rating-info">Note <strong>{TEAM_RATING}</strong> ★★★★★</div>
        </div>
      </div>

      <div className="eq-body">
        {/* ── Terrain : les 11 titulaires ── */}
        <div className="eq-pitch-wrap">
          <div className="pitch">
            <div className="pitch-line-h" />
            <div className="pitch-circle" />
            <div className="pitch-box-top" />
            <div className="pitch-box-bot" />

            {/* Liens de collectif : une ligne par paire de titulaires qui partage une techno */}
            <svg className="collectif-links" viewBox="0 0 100 100" preserveAspectRatio="none">
              {COLLECTIF_LINKS.map((l, i) => (
                <line
                  key={i}
                  x1={parseFloat(l.from.slot.left)} y1={parseFloat(l.from.slot.top)}
                  x2={parseFloat(l.to.slot.left)} y2={parseFloat(l.to.slot.top)}
                  className={`collectif-line ${l.strength}`}
                />
              ))}
            </svg>

            {TITULAIRES.map((p) => (
              <div
                key={p.id}
                className="pitch-slot"
                style={{ left: p.slot.left, top: p.slot.top }}
              >
                <PlayerCard
                  data={{ ...p, stats: p.cardStats }}
                  sizeClass="pc-sm"
                  onClick={() => onOpenModal(p.id)}
                />
                <div className="slot-label">
                  {p.pos}
                  {p.captain && <span className="captain-badge" title="Capitaine">C</span>}
                </div>
                <div className="chem-pip">
                  <span /><span /><span />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Banc + Staff ── */}
        <div className="eq-side">
          <div className="eq-side-block">
            <h3>Banc <span className="eq-side-count">{BANC.length}</span></h3>
            <div className="bench-grid">
              {BANC.map((p) => (
                <div
                  key={p.id}
                  className="bench-card-wrap"
                  title={p.name}
                  onClick={() => onOpenModal(p.id)}
                >
                  <PlayerCard data={{ ...p, stats: p.cardStats }} sizeClass="pc-xs" />
                </div>
              ))}
            </div>
          </div>

          {STAFF.length > 0 && (
            <div className="eq-side-block">
              <h3>Staff</h3>
              <div className="bench-grid">
                {STAFF.map((p) => (
                  <div
                    key={p.id}
                    className="bench-card-wrap"
                    title={p.name}
                    onClick={() => onOpenModal(p.id)}
                  >
                    <PlayerCard data={{ ...p, stats: p.cardStats }} sizeClass="pc-xs" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
