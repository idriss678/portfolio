// ─────────────────────────────────────────────────────────────
//  pages/Contact.jsx — Infos pro + formulaire de contact
// ─────────────────────────────────────────────────────────────
import { useState } from 'react'
import { CV_PDF } from '../data/projectsData.js'

const CONTACT_ITEMS = [
  {
    label: 'Email',
    value: 'idriss.abdellaoui@epitech.eu',
    link:  'mailto:idriss.abdellaoui@epitech.eu',
  },
  { label: 'Tél',     value: '07.83.35.42.34' },
  { label: 'Lieu',    value: 'Marseille et alentour' },
  {
    label: 'GitHub',
    value: 'github.com/idriss678',
    link:  'https://github.com/idriss678',
  },
  {
    label:   'Disponible',
    value:   'Stage avril → juillet 2027, puis alternance',
    style:   { color: 'var(--green)', fontWeight: 600 },
  },
]

/**
 * @param {function} onShowToast
 */
export default function Contact({ onShowToast }) {
  const [name,  setName]  = useState('')
  const [email, setEmail] = useState('')
  const [msg,   setMsg]   = useState('')

  const handleSend = async () => {
    if (!name.trim() || !email.trim()) {
      onShowToast('⚠️ Nom et email requis.')
      return
    }

    try {
      await fetch('https://formspree.io/f/xkoazzvn', {
        method: 'POST',
        body: JSON.stringify({ name, email, message: msg }),
        headers: { 'Content-Type': 'application/json' },
      })
      
      // TODO: intégrer un vrai service d'envoi (EmailJS, Formspree…)
      onShowToast('✅ Message envoyé à Idriss !')
      setName('')
      setEmail('')
      setMsg('')
    } catch (error) {
      onShowToast('❌ Une erreur est survenue lors de l\'envoi.')
    }
  }

  // Identique au resetPack() vanilla : vide le localStorage et recharge
  const handleResetPack = () => {
    localStorage.removeItem('idriss_portfolio_opened')
    window.location.reload()
  }

  const handleDownloadCV = () => {
    const link = document.createElement('a')
    link.href = CV_PDF
    link.download = 'CV_Idriss_Abdellaoui.pdf'
    link.click()
    onShowToast('📄 CV téléchargé !')
  }

  return (
    <div className="page active">
      <div className="ptitle">Offre de <span>Transfert</span></div>
      <p style={{ fontSize: '12px', color: 'var(--dim)', marginBottom: '16px' }}>
        Idriss Abdellaoui est libre de tout contrat — disponible pour un stage d'avril à juillet 2027, puis une alternance.
      </p>

      <div className="contact-grid">

        {/* ── Informations de contact ── */}
        <div className="cblock">
          <h3>Fiche de <span>Transfert</span></h3>
          {CONTACT_ITEMS.map(item => (
            <div key={item.label} className="c-item">
              <div className="c-label">{item.label}</div>
              <div className="c-value" style={item.style ?? {}}>
                {item.link ? (
                    <a
                    href={item.link}
                    target={item.link.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    >
                    {item.value}
                    </a>
                ) : (
                    item.value
                )}
              </div>
            </div>
          ))}
          <button className="mp-cv-btn" onClick={handleDownloadCV} style={{ marginTop: '12px' }}>
            <DownloadIcon />
            Télécharger CV
          </button>
        </div>

        {/* ── Formulaire ── */}
        <div className="cblock">
          <h3>Faire une <span>Offre</span></h3>

          <label className="flabel" htmlFor="c-name">Nom complet</label>
          <input
            id="c-name"
            className="finput"
            type="text"
            placeholder="Votre nom"
            value={name}
            onChange={e => setName(e.target.value)}
          />

          <label className="flabel" htmlFor="c-email">Email</label>
          <input
            id="c-email"
            className="finput"
            type="email"
            placeholder="votre@email.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <label className="flabel" htmlFor="c-msg">Message</label>
          <textarea
            id="c-msg"
            className="finput"
            rows={4}
            placeholder="Proposition de stage..."
            value={msg}
            onChange={e => setMsg(e.target.value)}
          />

          <button className="btn-send" onClick={handleSend}>
            Envoyer →
          </button>

          {/* Bouton caché : rejouer l'intro (debug / démo) */}
          <button
            onClick={handleResetPack}
            style={{
              background:   'rgba(255,255,255,0.05)',
              border:       '1px solid rgba(255,255,255,0.1)',
              borderRadius: '5px',
              padding:      '6px 12px',
              color:        'var(--dim)',
              fontFamily:   '"Barlow Condensed", sans-serif',
              fontSize:     '11px',
              cursor:       'pointer',
              marginTop:    '10px',
              display:      'block',
            }}
          >
            🎴 Rejouer l'intro
          </button>
        </div>

      </div>
    </div>
  )
}

function DownloadIcon() {
  return (
    <svg
      width="13" height="13"
      viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2.5"
    >
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  )
}