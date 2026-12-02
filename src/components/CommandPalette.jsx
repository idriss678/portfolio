// ─────────────────────────────────────────────────────────────
//  src/components/CommandPalette.jsx
//  Palette de commandes (Ctrl/Cmd+K) : aller à une page ou
//  ouvrir directement la fiche d'un joueur/projet, au clavier.
// ─────────────────────────────────────────────────────────────
import { useState, useEffect, useMemo, useRef } from 'react';
import { NAV_CONFIG } from './Sidebar.jsx';
import { ALL_PLAYERS } from '../data/squad.js';
import { projects } from '../data/projectsData.js';
import { playBlip } from '../utils/sound.js';

const PAGES = NAV_CONFIG.filter((i) => i.type === 'item');
const PLAYERS = Object.values({ ...projects, ...ALL_PLAYERS });

/**
 * @param {boolean}  open
 * @param {function} onClose
 * @param {function} onNavigate  — (page) => void
 * @param {function} onOpenPlayer — (id) => void
 */
export default function CommandPalette({ open, onClose, onNavigate, onOpenPlayer }) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef(null);

  // Réinitialise et remet le focus à chaque ouverture
  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIdx(0);
    const t = setTimeout(() => inputRef.current?.focus(), 10);
    return () => clearTimeout(t);
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pageResults = PAGES
      .filter((p) => !q || p.label.toLowerCase().includes(q))
      .map((p) => ({ kind: 'page', id: p.page, label: p.label }));
    const playerResults = PLAYERS
      .filter((p) => !q || p.name.toLowerCase().includes(q))
      .map((p) => ({ kind: 'player', id: p.id, label: p.name, sub: p.type }));
    return [...pageResults, ...playerResults].slice(0, 8);
  }, [query]);

  const select = (item) => {
    if (!item) return;
    playBlip('select');
    if (item.kind === 'page') onNavigate(item.id);
    else onOpenPlayer(item.id);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => Math.min(i + 1, results.length - 1));
        playBlip('move');
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => Math.max(i - 1, 0));
        playBlip('move');
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        select(results[activeIdx]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, results, activeIdx]);

  if (!open) return null;

  return (
    <div className="cmdk-overlay" onClick={onClose}>
      <div className="cmdk-box" onClick={(e) => e.stopPropagation()}>
        <input
          ref={inputRef}
          className="cmdk-input"
          placeholder="Aller à une page ou un projet…"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setActiveIdx(0); }}
        />
        <div className="cmdk-list">
          {results.length === 0 && <div className="cmdk-empty">Aucun résultat</div>}
          {results.map((r, i) => (
            <div
              key={`${r.kind}-${r.id}`}
              className={`cmdk-item${i === activeIdx ? ' active' : ''}`}
              onMouseEnter={() => setActiveIdx(i)}
              onClick={() => select(r)}
            >
              <span className="cmdk-kind">{r.kind === 'page' ? '→' : '★'}</span>
              <span className="cmdk-label">{r.label}</span>
              {r.sub && <span className="cmdk-sub">{r.sub}</span>}
            </div>
          ))}
        </div>
        <div className="cmdk-hint">↑↓ naviguer · ↵ ouvrir · esc fermer</div>
      </div>
    </div>
  );
}
