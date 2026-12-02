// ─────────────────────────────────────────────────────────────
//  src/utils/sound.js
//  Tiny synthesized "menu" sounds (Web Audio oscillator — no
//  audio files, so zero licensing risk). Muted by default;
//  state persisted in localStorage and toggled from the Topbar.
// ─────────────────────────────────────────────────────────────

const STORAGE_KEY = 'idriss_portfolio_sound'
let audioCtx = null

function getCtx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext
    audioCtx = AC ? new AC() : null
  }
  return audioCtx
}

export function isSoundEnabled() {
  try { return localStorage.getItem(STORAGE_KEY) === '1' } catch { return false }
}

export function setSoundEnabled(enabled) {
  try { localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0') } catch { /* ignore */ }
}

const PRESETS = {
  move:   { freq: 520, duration: 0.06, type: 'sine' },
  select: { freq: 740, duration: 0.09, type: 'triangle' },
  unlock: { freq: 880, duration: 0.18, type: 'sawtooth' },
}

/** Plays a short synthesized blip. No-op if sound is muted or Web Audio is unavailable. */
export function playBlip(preset = 'move') {
  if (!isSoundEnabled()) return
  const ctx = getCtx()
  if (!ctx) return

  const { freq, duration, type } = PRESETS[preset] ?? PRESETS.move
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = type
  osc.frequency.value = freq
  gain.gain.value = 0.06
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration)

  osc.connect(gain).connect(ctx.destination)
  osc.start()
  osc.stop(ctx.currentTime + duration)
}
