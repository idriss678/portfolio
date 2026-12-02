// ─────────────────────────────────────────────────────────────
//  pages/Trophies.jsx — Succès débloqués en explorant le site
// ─────────────────────────────────────────────────────────────
import { ACHIEVEMENTS, getUnlockedAchievements } from '../utils/achievements.js'
import PenaltyShootout from '../components/PenaltyShootout.jsx'

/** @param {function} onShowToast */
export default function Trophies({ onShowToast }) {
  const unlocked = getUnlockedAchievements()
  const entries = Object.entries(ACHIEVEMENTS)
  const unlockedCount = entries.filter(([id]) => unlocked.has(id)).length

  return (
    <div className="page active">
      <div className="ptitle">Mes <span>Trophées</span></div>
      <p style={{ fontSize: '12px', color: 'var(--dim)', marginBottom: '16px' }}>
        {unlockedCount} / {entries.length} succès débloqués en explorant le site.
      </p>

      <div className="evo-grid">
        {entries.map(([id, a]) => {
          const isUnlocked = unlocked.has(id)
          return (
            <div key={id} className={`evo-card trophy-card${isUnlocked ? ' unlocked' : ''}`}>
              {!isUnlocked && <div className="evo-locked">🔒</div>}
              <div className="trophy-icon">{a.icon}</div>
              <div className="evo-name">{a.label}</div>
              <div className="evo-req">{a.desc}</div>
            </div>
          )
        })}
      </div>

      <h3
        style={{
          marginTop: '20px',
          fontFamily: '"Barlow Condensed", sans-serif',
          fontSize: '11px',
          fontWeight: 800,
          letterSpacing: '1.5px',
          textTransform: 'uppercase',
          color: 'var(--gold)',
        }}
      >
        ⚽ Défi bonus : Tirs au but
      </h3>
      <PenaltyShootout onShowToast={onShowToast} />
    </div>
  )
}
