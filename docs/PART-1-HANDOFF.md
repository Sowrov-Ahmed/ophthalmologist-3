# Part 1 Handoff — Home + 404

## Owned files
`index.html` · `404.html` · `assets/js/pages/home.js` · `assets/js/pages/404.js` · `docs/PART-1-HANDOFF.md`

## Pages
### index.html (`data-page="home"`)
Sections in order: `#hero` (navy console hero) → quick-action tray → `#about` → `#services` → `#chambers` → `#appointment` → `#testimonials` → `#blog` → `#faqs`.
- Interactions: rotating specialty word, count-up stats, services carousel with arrows, two testimonial marquees, appointment form with validation and chamber-linked date list, FAQ accordion.
- Image slots: `doctor-studio` (hero), `doctor-window` (about), `doctor-listening` (appointment), `doctor-tablet` (FAQs). Cards bring their own slots.

### 404.html (`data-page="404"`)
Sections: one full-height navy viewfinder band with a blurred "404", focus slider, Skip button, revealed action buttons and three helper links.
- Interactions: range slider un-blurs the number; at 95% or more the headline changes to "Page not found" and the buttons appear; Skip jumps to 100; auto-sharpens over 4 s; reduced motion shows it sharp at once.
- Image slots: none.

## Shared-kit features used
`data-ui` recipes, `data-icon`, `data-img` / `data-focus` / `data-eager` / `data-fit`, `data-reveal`, `data-count`, `data-rotate`, carousel (`data-scroller`), `UI.marquee`, `UI.card.service/chamber/blog/testimonial`, `UI.faq`, `UI.nextDates`, `UI.initials`, `UI.stars`, `UI.render`, `UI.refresh`, `UI.directions`.

## URL parameters read / written
- Written: `appointment.html?chamber=<id>&date=<YYYY-MM-DD>&name=<text>&phone=<text>[&service=<id>]`
- Read: none.

## Page scripts
`assets/js/pages/home.js`, `assets/js/pages/404.js`

## Notes for the merger
None

## Self-test checklist
- [x] checker passes
- [ ] responsive 360/768/1440 (not browser-tested here)
- [ ] keyboard (not browser-tested here)
- [ ] no console errors (not browser-tested here)
- [x] no placeholder text
- [x] no raw `<img>`
