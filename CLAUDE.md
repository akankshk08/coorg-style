# Project rules — Coorg Coffee Plantation Wedding Invitation

Static React + Vite site (no backend, no database, no secrets). Shared as a link on WhatsApp.

- All wedding details live in `src/config/wedding.js`. Never hardcode names, dates, venue, phone or links in components.
- Derived values (formatted dates, map/RSVP/calendar links, monogram) come from `src/lib/wedding.js`.
- Photos: `public/assets/*.webp` are the couple's supplied images. Never replace, combine, stretch or regenerate them. Use the `Photo` component (object-fit: cover).
- Palette and fonts are defined in `src/styles/base.css` (`:root`). Keep to them.
- Animations: GSAP + ScrollTrigger inside `useGSAP` with `gsap.matchMedia(MOTION_OK)` so reduced-motion users see everything without motion. Never hide content with CSS that only GSAP reveals.
- No autoplay audio. No third-party scripts, fonts or trackers (the CSP in `vercel.json` / `public/_headers` allows `'self'` only; update both files and `vite.config.js` together if that ever changes).
- Links built from config are https-only (`httpsOnly` in `src/lib/wedding.js`). External links use `rel="noopener noreferrer"`.
- The page is `noindex` on purpose: it is a private invitation containing an address.
- Before calling work done: `npm run lint`, `npm run build`, `npm audit --omit=dev`, and check on a phone-sized viewport.
