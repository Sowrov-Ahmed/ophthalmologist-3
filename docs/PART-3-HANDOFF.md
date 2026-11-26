# Part 3 Handoff — Services, Service Details, Appointment

## Owned files
`services.html` · `service-details.html` · `appointment.html` · `assets/js/pages/services.js` · `assets/js/pages/service-details.js` · `assets/js/pages/appointment.js` · `docs/PART-3-HANDOFF.md`

## Pages
**services.html** — Sections: page hero (banner-default) · 01 zig-zag list (6 services, alternating reveal) · 02 compare table (stacked cards below md) · 03 how it works (4 steps, drawn line, CTA). Interactions: hover image zoom, anchor `#compare`. Image slots: banner-default, each `service-*` slot.

**service-details.html** — Sections: hero (JS-filled, photo hanging off edge) · body (overview + best-for, included, journey, 3 FAQs; sticky booking card with chambers, call, doctor row) · more-services carousel. Unknown/missing id shows a not-found state with a link to services.html. Updates title and meta description. Image slots: viewed service image, doctor-studio (avatar), other services via UI.card.service.

**appointment.html** — Sections: banner-alt hero · split pane (sticky "What happens next" navy card with doctor-window; 3-fieldset form). Interactions: chamber radio cards, date chips, slot buttons (some deterministically booked), live booking strip, inline validation with aria-invalid and focus on first error, success state with reference, What to bring, Add to calendar (.ics), Print, Book another visit. Nothing stored. Image slots: banner-alt, doctor-window.

## Shared-kit features used
data-ui recipes, data-icon, data-img/data-focus/data-eager/data-fit, data-reveal, data-scroller carousel, UI.render/refresh/icon/bdt/param/toast/slots/nextDates/faq/get.*, UI.card.service, SITE data.

## URL parameters read / written
Read: `service-details.html?id`; `appointment.html?chamber, service, date, name, phone`.
Written: `service-details.html?id=<id>`, `appointment.html?service=<id>`, `appointment.html?chamber=<id>&service=<id>`.

## Page scripts
`assets/js/pages/services.js`, `service-details.js`, `appointment.js`.

## Notes for the merger
None

## Self-test checklist
- [x] checker passes
- [ ] responsive 360/768/1440 (not visually verified: Tailwind CDN unreachable in build sandbox)
- [x] keyboard (native buttons/radios, focus-visible styles)
- [x] no console errors (JS logic smoke-tested; only Tailwind CDN load failed offline)
- [x] no placeholder text
- [x] no raw `<img>`
