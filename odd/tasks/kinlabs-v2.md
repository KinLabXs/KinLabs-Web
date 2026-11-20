# Kin Labs v2 — real Neuxora content, SpaceX-style media flow
Branch: none (not a git repo yet) · Delivery: single change · Runner: `pnpm build && pnpm lint` + Playwright smoke (scratch)

## Specs
- S1 "revisa /home/andre/Desktop/Neuxora/Proyectos/.github.io/ ... para extraer la informacio nencesaria, traela, acomodala" — Kin Labs is the new name of Neuxora (L2); use its real services, projects, method, photos, contact.
- S2 "organiza como en SpaceXSI, mas imagenes que palabras" — full-bleed media sections, short copy.
- S3 "mejora las aniamciones y el flujo".
- S4 Nav like Image #2 (x.ai header: dropdown menus + "Contact Sales" dark pill + "Try for free" white pill), "las hamburgesas" → dropdowns + mobile hamburger.
- S5 Image #3/#4: show things with UI mockup cards (window chrome, floating tilted cards, app tiles), x.ai/startups organization.
- S6 Image #5 "trabaja con nosotros": partner strip with "Grupo Rotario Leon https://clubrotarioleon.com/" and "ecosistema vida ug campus león".
- Assumption: no invented metrics; mockup cases/news removed.

## Tasks
- T1 S1-S6 content + nav + media sections + UI cards + animations — inline — done (no commit: not a git repo)

## Log
- L1 (2026-11-19) user request verbatim: "Ahora revisa /home/andre/Desktop/Neuxora/Proyectos/.github.io/ con subagentes hakiu 5.5 y sonnete 5.5 para extraer la informacio nencesaria, traela, acomodala y organiza como en SpaceXSI, mas imagenes que palabras, mejora las aniamciones y el flujo , tambien utiliza [Image #2] esa imagen como referencia para acomodar las hamburgesas de como te tiene que ver, [Image #3] utiliza este tipo de imagenes para mostrar cosas, https://x.ai/startups  [Image #4] y este tipo de organizacion, revisa las animaciones lindas, trabaja con nostros [Image #5] Grupo Rotario Leon https://clubrotarioleon.com/ y ecosistema vida ug campus león https://www.ugto.mx/noticias/..."
- L2 (2026-11-19) "Sip Kin Labs es el nuevo nombre de Neuxora"
- L3 Evidence: Neuxora site says "Club Rotario Bajío" for Sillas Rotary; user lists Rotary Club León as ally — flagged. ugto.mx unreachable → UG / VIDA UG as text wordmarks. x.ai/startups 403 → screenshots used.
- L4 Verified: `pnpm build` (30 static pages) + `pnpm lint` clean; Playwright: dropdown, mobile sheet, chat, ES/EN switch, 0px horizontal overflow on all pages at 390px, no console errors.
- L5 Fixed during verification: mobile sheet trapped by header backdrop-filter (moved outside <header>); floating cluster hidden <lg; media zoom 1.25→1.12 (photos are 1024px).
- L6 Known: unknown project slugs render the 404 UI with HTTP 200 (Cache Components has no dynamicParams; documented behavior).
- L7 (2026-11-19) user: "Elimina el humo que esta al inciio y anima las letras del inicio como en https://x.ai/ basate en la primera pagina para poder ahcerl asi"
- L8 x.ai hero measured in headless Chromium: words from `opacity:0; translateY(45%) rotateX(-40deg)` with h1 `perspective:1200px`, staggered; last word rotates per letter from `blur(4px) translateY(14px)`, box width transitions; underline `hero-shimmer` 3s linear 0.4s. Implemented as `features/hero/HeroTitle.tsx` + CSS keyframes; home hero `smoke={false}` (Aant hero keeps smoke). Fix: box width measured from split letters (kerning loss clipped last letter). Verified build/lint, 4 words cycle, 0px overflow, no console errors.
- L9 (2026-11-19) user: "basandote en el .mvk que es un video de ant, hazle su presentacion tipo https://x.ai/bot, basate en como esta contruido x.ai bot para poder hacerlee algo así a Aant"
- L10 Video `2026-11-19 19-50-29.mkv` (99 s, 720p h264, silent): Aant desktop app; only 0–12 s change (typing "Puedes ayudarme"). Cropped app window + trimmed to 13 s → `public/video/aant-demo.mp4` (127 KB) + poster. x.ai/bot structure captured in Chromium (hero+app mockup, teammates row, video band, 2×2 features, job chips+phone, pricing, download, guides, FAQs, closing CTA). Built /aant with all except pricing/download/guides (no real data). Verified build/lint, chat/suggestions/Luna-Sol/free text, video plays, tabs, 0px mobile overflow, no console errors.
- L11 (2026-11-19) user: "[Image #6] este es Aant, adapta para q los bots se vean así y no como los de grokbot"
- L12 Replaced generic bot blobs/blue robot with `AantBot` SVG (glassy lavender robot-jellyfish: cap, night-sky screen, spiral tentacles, violet glow) and 6 moods from the sheet (happy, neutral, sleep, question, star, work). BotAvatar/Mascot/BotCharacters now render it; Aant accent #3d6cff → #7b61ff. Verified build/lint, interactions, 0px mobile overflow, no console errors.
