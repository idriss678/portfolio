# PROGRESSION — FC 27 revamp

Branch: `feature/fc27-revamp` (never commit to main directly).
Goal: modernize the FC27-themed portfolio, keep the DA, add game-menu gadgets.
No push to GitHub until the user explicitly approves.

## Plan (one commit per step)
- [x] 0. Branch + this file
- [ ] 1. Shared game-ui base: focus-visible, prefers-reduced-motion, Web Audio blip util
- [ ] 2. Loading screen with tips → prepended to existing PackOpening intro
- [ ] 3. MonPro player card: mouse-follow holographic reflect
- [ ] 4. Live GitHub stats widget on Home (public API, graceful fallback)
- [ ] 5. Club timeline restyled as "Career Mode" seasons
- [ ] 6. Achievements/trophies system (localStorage + toast unlocks + panel)
- [ ] 7. Sidebar keyboard nav (arrows + Enter) + menu sound toggle (muted by default)
- [ ] 8. Konami code easter egg
- [ ] 9. Contact reframed as "offre de transfert" + CV button
- [ ] 10. Content updates: stage avril-juillet 2027 + alternance, Save Your Friends wording
- [ ] 11. Perf/a11y pass: meta description/OG, lazy images, reduced-motion audit
- [ ] 12. Fresh-context subagent review ("advisor") before declaring done
- [ ] 13. Final report to user, ask before push

## Notes
- No EA/FC official assets, logos, fonts or sounds — everything original (CSS/SVG/Web Audio).
- No invented facts; missing info marked TODO and listed at the end.
- Existing good parts kept as-is: PlayerCard system, pitch (projects), SBC, pack opening base.
