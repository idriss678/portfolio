// ─────────────────────────────────────────────────────────────
//  src/components/PenaltyShootout.jsx
//  Mini-jeu jouable : séance de tirs au but. Vise une zone,
//  le gardien choisit au hasard — 3 buts sur 5 débloquent un trophée.
// ─────────────────────────────────────────────────────────────
import { useState } from 'react';
import { unlockAchievement, ACHIEVEMENTS } from '../utils/achievements.js';
import { playBlip } from '../utils/sound.js';

const ZONES = ['left', 'center', 'right'];
const TOTAL_SHOTS = 5;

function randomZone() {
  return ZONES[Math.floor(Math.random() * ZONES.length)];
}

/** @param {function} onShowToast */
export default function PenaltyShootout({ onShowToast }) {
  const [attempt, setAttempt] = useState(0);
  const [score, setScore] = useState(0);
  const [phase, setPhase] = useState('aim'); // 'aim' | 'result' | 'done'
  const [lastResult, setLastResult] = useState(null);

  const shoot = (zone) => {
    if (phase !== 'aim') return;

    const keeperZone = randomZone();
    const scored = zone !== keeperZone;
    const nextScore = score + (scored ? 1 : 0);

    setLastResult({ zone, keeperZone, scored });
    setScore(nextScore);
    setPhase('result');
    playBlip(scored ? 'unlock' : 'move');

    setTimeout(() => {
      const nextAttempt = attempt + 1;
      if (nextAttempt >= TOTAL_SHOTS) {
        setPhase('done');
        if (nextScore >= 3 && unlockAchievement('penalty')) {
          onShowToast(`${ACHIEVEMENTS.penalty.icon} Succès débloqué : ${ACHIEVEMENTS.penalty.label}`);
          playBlip('unlock');
        }
      } else {
        setAttempt(nextAttempt);
        setPhase('aim');
      }
    }, 1100);
  };

  const replay = () => {
    setAttempt(0);
    setScore(0);
    setPhase('aim');
    setLastResult(null);
  };

  return (
    <div className="penalty-game">
      <div className="penalty-header">
        <span>Tir {Math.min(attempt + 1, TOTAL_SHOTS)} / {TOTAL_SHOTS}</span>
        <span>Score : {score}</span>
      </div>

      <div className="penalty-goal">
        <div className={`penalty-keeper zone-${lastResult?.keeperZone ?? 'center'}`}>🧤</div>
        {phase === 'result' && (
          <div key={attempt} className={`penalty-ball zone-${lastResult.zone}`}>⚽</div>
        )}
      </div>

      {phase === 'result' && (
        <div className={`penalty-feedback${lastResult.scored ? ' goal' : ' saved'}`}>
          {lastResult.scored ? '⚽ BUT !' : '🧤 ARRÊTÉ !'}
        </div>
      )}

      {phase === 'aim' && (
        <div className="penalty-zones">
          <button onClick={() => shoot('left')}>◀ Gauche</button>
          <button onClick={() => shoot('center')}>● Centre</button>
          <button onClick={() => shoot('right')}>Droite ▶</button>
        </div>
      )}

      {phase === 'done' && (
        <div className="penalty-done">
          <div className="penalty-done-score">{score} / {TOTAL_SHOTS} buts</div>
          <div className="penalty-done-msg">
            {score >= 3 ? 'Qualifié ! 🏆' : 'Raté… retente ta chance.'}
          </div>
          <button className="mp-cv-btn" onClick={replay}>Rejouer</button>
        </div>
      )}
    </div>
  );
}
