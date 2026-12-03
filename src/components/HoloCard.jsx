// ─────────────────────────────────────────────────────────────
//  src/components/HoloCard.jsx
//  Wraps a PlayerCard with a 3D tilt and a light sheen that
//  follow the pointer. Disabled when reduced motion is requested.
// ─────────────────────────────────────────────────────────────
import { useRef } from 'react';
import PlayerCard from './PlayerCard.jsx';

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function HoloCard({ data, size }) {
  const ref = useRef(null);

  const move = (e) => {
    const el = ref.current;
    if (!el || reduced()) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--hx', `${px * 100}%`);
    el.style.setProperty('--hy', `${py * 100}%`);
    el.style.setProperty('--rx', `${(0.5 - py) * 18}deg`);
    el.style.setProperty('--ry', `${(px - 0.5) * 18}deg`);
    el.style.setProperty('--ho', '1');
  };

  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--ho', '0');
  };

  return (
    <div className="holo" ref={ref} onPointerMove={move} onPointerLeave={leave}>
      <PlayerCard data={data} size={size} />
      <span className="holo-sheen" aria-hidden="true" />
    </div>
  );
}
