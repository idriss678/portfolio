# PROGRESSION — FC 27 revamp

Branch: `feature/fc27-revamp` (never commit to main directly).
Goal: modernize the FC27-themed portfolio, keep the DA, add game-menu gadgets.
No push to GitHub until the user explicitly approves.

## Plan (one commit per step)
- [x] 0. Branch + this file
- [x] 1. Shared game-ui base: focus-visible, prefers-reduced-motion, Web Audio blip util
- [x] 2. Loading screen with tips → prepended to existing PackOpening intro
- [x] 3. MonPro player card: mouse-follow holographic reflect
- [x] 4. Live GitHub stats widget on Home (public API, graceful fallback)
- [x] 5. Club timeline restyled as "Career Mode" seasons
- [x] 6. Achievements/trophies system (localStorage + toast unlocks + panel)
- [x] 7. Sidebar keyboard nav (arrows + Enter) + menu sound toggle (muted by default)
- [x] 8. Konami code easter egg
- [x] 9. Contact reframed as "offre de transfert" + CV button
- [x] 10. Content updates: stage avril-juillet 2027 + alternance, Save Your Friends wording
- [x] 11. Perf/a11y pass: meta description/OG, lazy images, reduced-motion audit
- [ ] 12. Fresh-context subagent review ("advisor") before declaring done — in progress
- [ ] 13. Final report to user, ask before push

## TODO manquant (info à me confirmer)
- Image `public/team_photo.jpeg` (340 Ko) non recompressée : aucun outil d'image
  dispo sur la machine (pas d'ImageMagick/cwebp) et interdiction d'installer via
  sudo. À compresser côté utilisateur si Lighthouse le réclame.

## Notes
- No EA/FC official assets, logos, fonts or sounds — everything original (CSS/SVG/Web Audio).
- No invented facts; missing info marked TODO and listed at the end.
- Existing good parts kept as-is: PlayerCard system, pitch (projects), SBC, pack opening base.

## Refonte "home kit" (décembre 2026)
- [x] Single-page rebuild: header, hero, temps forts, effectif, carrière, attributs, presse, contact
- [x] Removed: pack intro, SBC, évolutions, boutique, trophées, coins, sounds, Ctrl+K (in git history)
- [x] Squad domain filters, sheet browsing with ← →, hero bio strip, copy email
- [x] CV update (Dec 2026): stage 4-6 mois dès mai 2027 (France ou Montréal/Québec), permis
      Stage coop Canada, LinkedIn, full stack from CV, LunarLander results, student jobs
- [x] Press room: club backdrop, journalists rush in, camera flashes; answers are a fixed
      keyword-matched FAQ (no LLM)
- [ ] User decisions: push branch? Save Your Friends repo private (remove button or make public)?
      Site email (epitech.eu) differs from the CV email (gmail): which one to show?
- Never published on the site: phone number, postal address (CV PDF still contains them)

### Notes et offre de transfert (3 décembre 2026)
- Note d'une carte = moyenne pondérée des 4 meilleurs axes (2 axes hors-poste ignorés). Stats relevées pour Piscine Java, LOGIRAZ, Délégué, DRIPDAY, Escape Epitech. Note minimale : 65 (avant : 41).
- "Start Trek — Lunar Lander" renommé "Start Trek" partout.
- Contact : bloc "Offre de transfert" (contrat, lieu, durée) envoyé avec le message Formspree.
