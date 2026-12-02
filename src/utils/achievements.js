// ─────────────────────────────────────────────────────────────
//  src/utils/achievements.js
//  Succès/trophées débloqués en explorant le site (localStorage).
// ─────────────────────────────────────────────────────────────

const ACH_KEY     = 'idriss_portfolio_achievements'
const VISITED_KEY = 'idriss_portfolio_visited_pages'
const OPENED_KEY  = 'idriss_portfolio_opened_projects'

// Pages qui comptent pour le succès "Explorateur" (la page Trophées elle-même exclue).
export const EXPLORABLE_PAGES = ['home', 'equipe', 'monpro', 'sbc', 'evolutions', 'boutique', 'club', 'contact']

export const ACHIEVEMENTS = {
  explorer:  { label: 'Explorateur',      desc: 'Visiter toutes les pages du menu.',          icon: '🧭' },
  collector: { label: 'Collectionneur',   desc: 'Ouvrir la fiche de tous les projets.',       icon: '🗂️' },
  sbc:       { label: "Chef d'équipe",    desc: 'Compléter le Squad Build Challenge.',        icon: '🏆' },
  shopper:   { label: 'Investisseur',     desc: 'Acquérir la carte vedette de la Boutique.',  icon: '💰' },
  konami:    { label: 'Code Secret',      desc: 'Entrer le bon code au clavier...',           icon: '🕹️' },
  penalty:   { label: 'Buteur',           desc: 'Marquer au moins 3 tirs au but sur 5.',       icon: '⚽' },
}

function readSet(key) {
  try { return new Set(JSON.parse(localStorage.getItem(key)) || []) } catch { return new Set() }
}
function writeSet(key, set) {
  try { localStorage.setItem(key, JSON.stringify([...set])) } catch { /* ignore */ }
}

export function getUnlockedAchievements() {
  return readSet(ACH_KEY)
}

/** Débloque un succès par id. Retourne true si c'était nouveau (pour déclencher un toast). */
export function unlockAchievement(id) {
  if (!ACHIEVEMENTS[id]) return false
  const set = readSet(ACH_KEY)
  if (set.has(id)) return false
  set.add(id)
  writeSet(ACH_KEY, set)
  return true
}

/** À appeler à chaque navigation. Retourne true si "Explorateur" vient d'être débloqué. */
export function recordPageVisit(page) {
  const visited = readSet(VISITED_KEY)
  visited.add(page)
  writeSet(VISITED_KEY, visited)
  const allVisited = EXPLORABLE_PAGES.every((p) => visited.has(p))
  return allVisited ? unlockAchievement('explorer') : false
}

/** À appeler à chaque ouverture de modale projet. Retourne true si "Collectionneur" vient d'être débloqué. */
export function recordProjectOpened(projectId, totalProjects) {
  const opened = readSet(OPENED_KEY)
  opened.add(projectId)
  writeSet(OPENED_KEY, opened)
  return opened.size >= totalProjects ? unlockAchievement('collector') : false
}
