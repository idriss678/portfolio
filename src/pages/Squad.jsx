// ─────────────────────────────────────────────────────────────
//  pages/Squad.jsx — Terrain interactif, formation 4-3-3
//  Titulaires sur le terrain, banc et staff dans le panneau latéral.
// ─────────────────────────────────────────────────────────────
import PlayerCard from '../components/PlayerCard.jsx'
import { TITULAIRES, BANC, STAFF } from '../data/squad.js'

const TEAM_RATING = Math.round(
  TITULAIRES.reduce((sum, p) => sum + p.rating, 0) / TITULAIRES.length
)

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
