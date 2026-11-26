# Part 2 Handoff — About, Testimonials, FAQs

## Owned files
`about.html` · `testimonials.html` · `faqs.html` · `assets/js/pages/about.js` · `assets/js/pages/testimonials.js` · `assets/js/pages/faqs.js` · `docs/PART-2-HANDOFF.md`

## Pages
**about** — Hero (banner-alt) · 01 Profile (doctor-studio cut-out, bio, philosophy, 4 count-up stats) · 02 Experience & education (two timeline cards with drawn rails + milestone strip, scroller on mobile) · 03 My approach (two reversed marquees) · 04 Technology & recognition (tech grid, memberships chips, awards, CTA band). Interactions: count-up, rail draw-in, marquees, carousel arrows. Slots: banner-alt, doctor-studio, doctor-tablet.

**testimonials** — Hero (banner-default) · 01 Rating (count-up 4.9, bars grow on view, "98% would recommend" chip) · 02 Wall of stories (two marquees) · 03 All stories (service filter chips with aria-pressed, 3 at a time + Load more, empty state, CTAs). Slots: banner-default, doctor-listening.

**faqs** — Hero (banner-alt) · 01 Questions (debounced live search with `<mark>` highlight, aria-live count, clear button, Esc to clear, 2×2 category panels using UI.faq, empty state with Contact button) · 02 Still need help? (call / WhatsApp / email tiles, Book Appointment). Slots: banner-alt, doctor-window.

## Shared-kit features used
page-hero, section tones, eyebrow/h1/h2/h3/lead/accent, card, card-hover, btn, btn-outline, chip, icon-box, input, label, data-img, data-focus, data-reveal, data-count, data-scroller, UI.marquee, UI.card.testimonial, UI.faq, UI.stars, UI.render, SITE data.

## URL parameters read / written
Read: none. Written: none (plain links to appointment.html, services.html, contact.html).

## Page scripts
`about.js`, `testimonials.js`, `faqs.js` (all wrapped in DOMContentLoaded, no storage or network).

## Notes for the merger
None

## Self-test checklist
- [x] checker passes
- [ ] responsive 360/768/1440 (built mobile-first; not browser-tested here)
- [x] keyboard (buttons/inputs native, focus styles on filters)
- [ ] no console errors (not browser-tested here)
- [x] no placeholder text
- [x] no raw `<img>`
