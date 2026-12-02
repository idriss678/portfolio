// ─────────────────────────────────────────────────────────────
//  src/components/HoloCard.jsx
//  Enveloppe PlayerCard avec un reflet holographique qui suit
//  la souris (inclinaison 3D légère + dégradé), désactivé si
//  l'utilisateur préfère moins d'animations.
// ─────────────────────────────────────────────────────────────
import { useRef } from 'react';
import PlayerCard from './PlayerCard';
import '../styles/HoloCard.css';

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * @param {object} data      — données du projet / idriss_pro
 * @param {string} sizeClass — taille de carte (ex: 'pc-lg')
 */
export default function HoloCard({ data, sizeClass }) {
  const wrapRef = useRef(null);

  const handleMove = (e) => {
    if (prefersReducedMotion()) return;
    const el = wrapRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;  // 0 → 1
    const py = (e.clientY - rect.top) / rect.height;  // 0 → 1

    el.style.setProperty('--holo-x', `${px * 100}%`);
    el.style.setProperty('--holo-y', `${py * 100}%`);
    el.style.setProperty('--holo-rx', `${(0.5 - py) * 16}deg`);
    el.style.setProperty('--holo-ry', `${(px - 0.5) * 16}deg`);
    el.style.setProperty('--holo-opacity', '1');
  };

  const handleLeave = () => {
    const el = wrapRef.current;
    if (!el) return;
    el.style.setProperty('--holo-rx', '0deg');
    el.style.setProperty('--holo-ry', '0deg');
    el.style.setProperty('--holo-opacity', '0');
  };

  return (
    <div
      className="holo-card"
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <PlayerCard data={data} sizeClass={sizeClass} noHover />
      <div className="holo-sheen" />
    </div>
  );
}
