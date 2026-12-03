// ─────────────────────────────────────────────────────────────
//  App.jsx — single scrolling page.
//  Hero → squad → career → attributes → press room → contact.
//  The only shared state is the open player sheet and the toast.
// ─────────────────────────────────────────────────────────────
import { useCallback, useRef, useState } from 'react';

import Header from './components/Header.jsx';
import Modal from './components/Modal.jsx';
import Toast from './components/Toast.jsx';
import PressRoom from './components/PressRoom.jsx';
import Hero from './sections/Hero.jsx';
import Highlights from './sections/Highlights.jsx';
import Squad from './sections/Squad.jsx';
import Career from './sections/Career.jsx';
import Attributes from './sections/Attributes.jsx';
import Contact from './sections/Contact.jsx';
import { ALL_PLAYERS, PLAYER_ORDER } from './data/squad.js';

/** Previous and next player around `id`, wrapping at both ends. */
function neighboursOf(id) {
  const i = PLAYER_ORDER.indexOf(id);
  const at = (k) => ALL_PLAYERS[PLAYER_ORDER[(k + PLAYER_ORDER.length) % PLAYER_ORDER.length]];
  return { prev: at(i - 1), next: at(i + 1) };
}

export default function App() {
  const [openId, setOpenId] = useState(null);
  const [toast, setToast] = useState({ message: '', visible: false });
  const toastTimer = useRef(null);

  const showToast = useCallback((message) => {
    clearTimeout(toastTimer.current);
    setToast({ message, visible: true });
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 3500);
  }, []);

  const closeSheet = useCallback(() => setOpenId(null), []);

  return (
    <>
      <a className="skip" href="#effectif">Aller au contenu</a>
      <Header />
      <main>
        <Hero />
        <Highlights onOpen={setOpenId} />
        <Squad onOpen={setOpenId} />
        <Career />
        <Attributes />
        <section className="section section-mist" id="presse">
          <div className="press-layout">
            <div className="section-head">
              <h2 className="section-title">Conférence de presse</h2>
              <p className="section-lead">
                Pose-moi une question comme en interview d'après-match. Les réponses viennent de mon CV,
                rien n'est inventé.
              </p>
            </div>
            <PressRoom />
          </div>
        </section>
        <Contact onToast={showToast} />
      </main>
      <Modal
        player={openId ? ALL_PLAYERS[openId] : null}
        neighbours={openId ? neighboursOf(openId) : null}
        onClose={closeSheet}
        onGo={setOpenId}
      />
      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}
