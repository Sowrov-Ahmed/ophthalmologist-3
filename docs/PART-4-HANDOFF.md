# Part 4 Handoff

## Owned files
chambers.html · contact.html · sign-in.html · assets/js/pages/chambers.js · assets/js/pages/contact.js · assets/js/pages/sign-in.js · docs/PART-4-HANDOFF.md

## Pages
**chambers.html** — Sections: page hero (banner-default) → 01 Directory (3 alternating map/details cards, ids = chamber ids) → 02 Week at a glance (Sat–Fri cards, today highlighted with pulsing dot, scroller on mobile, 7-col grid on lg) → 03 Before you visit (hallway crop + 4 tips + Book button). Interactions: anchors `#<chamber id>` scroll to card; directions/call/book links. Image slots: banner-default, doctor-hallway (aspect-[21/9]).
**contact.html** — Sections: page hero (banner-alt) → 01 Reach us (4 tiles, validated message form with counter and success panel, about-clinic frame, emergency notice, social buttons) → 02 Our chambers (UI.card.chamber ×3 + View all). Image slots: banner-alt, about-clinic.
**sign-in.html** — Single navy section: left (eyebrow, h1, rotating word, 3 benefits, doctor-studio cut-out on lg+), right card with Sign in / Sign up tabs (arrow keys, Home/End) and Forgot view driven by `location.hash`; password show/hide, strength meter, validation, spinner→check, "Continue to booking". Image slots: doctor-studio.

## Shared-kit features used
data-ui recipes, data-icon, data-img/data-focus/data-fit/data-eager, data-reveal, data-rotate, data-scroller/track/prev/next, UI.render, UI.map, UI.directions, UI.card.chamber, UI.bdt, UI.icon, UI.toast, UI.param, SITE.chambers/contact/social.

## URL parameters read / written
Read: `contact.html?chamber=<id>` preselects the chamber; `sign-in.html#signup|#forgot`; `chambers.html#<chamber id>`. Written: `appointment.html?chamber=<id>`, `appointment.html`.

## Page scripts
chambers.js (directory, week strip), contact.js (tiles, form validation, success), sign-in.js (tabs, hash routing, validation, strength meter).

## Notes for the merger
None

## Self-test checklist
- [x] checker passes
- [x] responsive 360/768/1440 (mobile-first classes)
- [x] keyboard (tabs arrow keys, focusable controls)
- [x] no console errors from page scripts
- [x] no placeholder text
- [x] no raw `<img>`
