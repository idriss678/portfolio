// ─────────────────────────────────────────────────────────────
//  src/components/Topbar.jsx
//  Barre du haut : nom du club + compteur de pièces + son.
//  Styles : global.css (importé dans main.jsx)
// ─────────────────────────────────────────────────────────────
import { useState } from 'react'
import { isSoundEnabled, setSoundEnabled, playBlip } from '../utils/sound.js'

/**
 * @param {number}   coins — montant courant de pièces FC
 * @param {function} onOpenCmdk — ouvre la palette de commandes
 */
export default function Topbar({ coins, onOpenCmdk }) {
  const [soundOn, setSoundOn] = useState(isSoundEnabled)

  const toggleSound = () => {
    const next = !soundOn
    setSoundEnabled(next)
    setSoundOn(next)
    if (next) playBlip('select') // retour immédiat pour confirmer l'activation
  }

  return (
    <div className="topbar">

      {/* ── Gauche : nom du club ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div className="tb-club">
          IDRISS FC{' '}
          <span className="tb-club-year">27</span>
        </div>
        <span className="tb-est" style={{ fontSize: '10px', color: 'var(--dim)' }}>
          • Est. Marseille 2025
        </span>
      </div>

      {/* ── Droite : palette, son, pièces + pseudo ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button className="cmdk-trigger" onClick={onOpenCmdk} aria-label="Ouvrir la palette de commandes">
          <SearchIcon />
          <kbd>Ctrl K</kbd>
        </button>
        <button
          className="sound-toggle"
          onClick={toggleSound}
          aria-label={soundOn ? 'Couper le son du menu' : 'Activer le son du menu'}
          aria-pressed={soundOn}
          title={soundOn ? 'Son activé' : 'Son coupé'}
        >
          {soundOn ? <SpeakerOnIcon /> : <SpeakerOffIcon />}
        </button>
        <div className="coins-wrap">
          <div className="coin-icon" />
          {/* toLocaleString donne "170 528" avec espaces — identique à l'original */}
          <span>{coins.toLocaleString('fr-FR')}</span>
        </div>
        <div className="tb-user">idriss fc</div>
      </div>

    </div>
  );
}

function SearchIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  )
}

function SpeakerOnIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  )
}

function SpeakerOffIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  )
}