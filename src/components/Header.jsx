// ─────────────────────────────────────────────────────────────
//  src/components/Header.jsx
//  Sticky top bar: club crest, section links, contact button.
//  Turns solid once the page is scrolled past the hero top.
// ─────────────────────────────────────────────────────────────
import { useEffect, useState } from 'react';

const LINKS = [
  { href: '#effectif', label: 'Effectif' },
  { href: '#carriere', label: 'Carrière' },
  { href: '#attributs', label: 'Attributs' },
  { href: '#presse', label: 'Presse' },
];

export default function Header() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`header${solid ? ' solid' : ''}`}>
      <a className="crest" href="#top" aria-label="Idriss FC 27, retour en haut">
        <Crest />
        <span>Idriss FC <b>27</b></span>
      </a>
      <nav className="header-nav" aria-label="Sections">
        {LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
      </nav>
      <a className="btn btn-small header-cta" href="#contact">Me recruter</a>
    </header>
  );
}

function Crest() {
  return (
    <svg className="crest-svg" viewBox="0 0 32 36" aria-hidden="true">
      <path d="M16 1 L30 6 V18 C30 27 23 32 16 35 C9 32 2 27 2 18 V6 Z" />
      <text x="16" y="23" textAnchor="middle">IA</text>
    </svg>
  );
}
