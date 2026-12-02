// ─────────────────────────────────────────────────────────────
//  src/components/Modal.jsx
//  Modale de détail d'un projet (remplace openModal / closeModal).
//
//  Stratégie de rendu :
//  - Si project === null  → return null (pas dans le DOM)
//  - Si project !== null  → rendu avec className="modal-overlay active"
//    → l'animation .modal-content { animation: modalBounce } se joue
//      à chaque montage (comportement identique à l'original)
//
//  Styles : pages.css (importé dans main.jsx)
// ─────────────────────────────────────────────────────────────

import { useEffect } from 'react';
import PlayerCard from './PlayerCard';

/**
 * @param {object|null} project  — données du projet à afficher ; null = fermée
 * @param {function}    onClose  — callback de fermeture
 */
export default function Modal({ project, onClose }) {

  // ── Fermeture avec la touche Échap ─────────────────────────
  useEffect(() => {
    if (!project) return;

    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);

    // Nettoyage quand le projet change ou que la modale se ferme
    return () => document.removeEventListener('keydown', handleEsc);
  }, [project, onClose]);

  // ── Pas de rendu si pas de projet ──────────────────────────
  if (!project) return null;

  // ── Fermeture au clic sur le fond (pas sur le contenu) ─────
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="modal-overlay active"
      onClick={handleOverlayClick}
    >

      <div className="modal-content">

        {/* ── Carte du projet (md) ── */}
        <PlayerCard data={project} sizeClass="pc-md" noHover />

        {/* ── Détails textuels ── */}
        <div>
          <div className="modal-type">{project.type}</div>
          <div className="modal-name">{project.name}</div>
          <div className="modal-desc">{project.desc}</div>

          {/* Tags */}
          <div className="modal-tags">
            {project.tags.map((tag) => (
              <span key={tag} className="modal-tag">{tag}</span>
            ))}
          </div>

          {/* Rôle / résultat / statut — uniquement sur les fiches de l'effectif */}
          {(project.role || project.result) && (
            <div className="bio-grid" style={{ margin: '10px 0' }}>
              {project.role && (
                <div className="bi">
                  <div className="bil">Rôle</div>
                  <div className="biv" style={{ fontSize: '12px' }}>{project.role}</div>
                </div>
              )}
              {project.result && (
                <div className="bi">
                  <div className="bil">Résultat</div>
                  <div className="biv" style={{ fontSize: '12px' }}>{project.result}</div>
                </div>
              )}
            </div>
          )}

          {/* Stats détaillées */}
          <div className="modal-stats-grid">
            {project.detStats.map((s, i) => (
              <div key={i} className="ms-row">
                <div className="ms-num">{s.v}</div>
                <div className="ms-lbl">{s.l}</div>
              </div>
            ))}
          </div>

          {/* Liens — gère à la fois l'ancien format (github) et le nouveau (links.repo/demo) */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {project.links?.repo && (
              <a className="modal-link" href={project.links.repo} target="_blank" rel="noreferrer">
                <GitHubIcon />
                Voir le code
              </a>
            )}
            {project.links?.demo && (
              <a className="modal-link" href={project.links.demo} target="_blank" rel="noreferrer">
                Voir la démo →
              </a>
            )}
            {!project.links && project.github && (
              <a className="modal-link" href={project.github} target="_blank" rel="noreferrer">
                <GitHubIcon />
                Voir sur GitHub
              </a>
            )}
          </div>
        </div>

      </div>

      {/* ── Bouton ✕ ── */}
      <button className="modal-close" onClick={onClose}>
        ✕
      </button>

    </div>
  );
}

// ── Icône GitHub (sous-composant inline) ──────────────────────
function GitHubIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
    </svg>
  );
}