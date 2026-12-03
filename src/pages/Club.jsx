// ─────────────────────────────────────────────────────────────
//  pages/Club.jsx — Historique + photo d'équipe + stats
// ─────────────────────────────────────────────────────────────
import { TEAM_PHOTO } from '../data/projectsData.js'

const TIMELINE = [
  {
    date:  '2022 – 2025',
    title: 'Lycée Simone Veil',
    desc:  "Baccalauréat général, bases scientifiques et découverte de l'informatique.",
  },
  {
    date:  'Sept 2025',
    title: 'La Piscine Epitech',
    desc:  "Marathon d'apprentissage 10–15h/jour. Maîtrise de la POO, fichiers complexes, logique algorithmique.",
  },
  {
    date:  'Juillet – Août 2026',
    title: 'Stage — Site LOGIRAZ',
    desc:  "Stagiaire Développeur Web : conception et développement du site de l'entreprise, de la maquette à la livraison (transport et logistique, Auvergne-Rhône-Alpes).",
    link:  'https://idriss678.github.io/logiraz-preview/',
  },
  {
    date:  '2025 →',
    title: 'Epitech Bachelor',
    desc:  "Programme Bachelor en informatique. Spécialisation Data & IA, cybersécurité, développement web.",
    current: true,
  },
]

const CLUB_STATS = [
  { color: 'var(--accent)', label: 'Projets complétés',    value: '7',    valueColor: 'var(--accent-d)' },
  { color: 'var(--green)',  label: 'Commits GitHub',        value: '200+', valueColor: 'var(--green)'  },
  { color: 'var(--purple)', label: 'Heures de code / sem.', value: '40+',  valueColor: 'var(--purple)' },
  { color: 'var(--red)',    label: 'Cafés consommés',       value: '∞',    valueColor: 'var(--red)'    },
]

export default function Club() {
  return (
    <div className="page active">
      <div className="ptitle">Club &amp; <span>Historique</span></div>

      <div className="club-layout">

        {/* ── Photo de groupe (pleine largeur) ── */}
        <div className="club-card">
          <div className="fav-group-frame">
            <div className="fav-group-title">⚡ L'Équipe des Ténèbres</div>
            <div className="fav-group-sub">Groupe préféré • Epitech 2025–2026</div>
            <img
              className="fav-group-img"
              src={TEAM_PHOTO}
              alt="L'équipe des ténèbres — Epitech"
              loading="lazy"
              decoding="async"
            />
            <div className="club-photo-label">
              Dans les tranchées du code — Epitech
            </div>
          </div>
        </div>

        {/* ── Timeline parcours ── */}
        <div className="club-card club-career">
          <h3>Mode Carrière</h3>
          <div className="timeline">
            {TIMELINE.map((t, i) => (
              <div key={t.title} className="tl-item">
                <div className="tl-date">
                  <span className="tl-season">Saison {i + 1}</span> · {t.date}
                  {t.current && <span className="tl-current">● En cours</span>}
                </div>
                <div className="tl-title">{t.title}</div>
                <div className="tl-desc">{t.desc}</div>
                {t.link && (
                  <a
                    className="modal-link"
                    href={t.link}
                    target="_blank"
                    rel="noreferrer"
                    style={{ marginTop: '6px' }}
                  >
                    Voir le site →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Stats du club ── */}
        <div className="club-card">
          <h3>Stats du Club</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {CLUB_STATS.map(s => (
              <div key={s.label} className="act-item">
                <div className="act-dot" style={{ background: s.color }} />
                <span className="act-text">{s.label}</span>
                <span
                  className="act-date"
                  style={{
                    color:      s.valueColor,
                    fontFamily: 'Barlow Condensed, sans-serif',
                    fontSize:   '18px',
                    fontWeight: 900,
                  }}
                >
                  {s.value}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}