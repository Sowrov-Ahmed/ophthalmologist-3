# PART 5 Handoff — Blog, Blog Details, Terms, Privacy

## Owned files
`blog.html` · `blog-details.html` · `terms.html` · `privacy.html` · `assets/js/pages/blog.js` · `assets/js/pages/blog-details.js` · `assets/js/pages/legal.js` · `docs/PART-5-HANDOFF.md`

## Pages
**blog.html** — sections: hero (banner-default) → 01 Articles (featured card, grid of 2 + "Load more", search, category buttons, recent posts, navy CTA; sidebar above grid on mobile) → 02 Newsletter (navy). Interactions: search with aria-live count, category filter (aria-pressed), load more, empty state with reset, email validation + toast. Slots: banner-default, `blog-<slug>` (featured, recent thumbs, cards).

**blog-details.html** — sections: static page-hero (JS fills chip, h1, meta, author) → article (image figure, collapsible "In this article" with scroll-spy, h2 sections, Key takeaways, share rail/row, author box, prev/next) → "Keep reading" (3 cards). Unknown/missing slug shows a not-found state with button to blog.html. Slots: `blog-<slug>`, `doctor-studio` (avatars, contain).

**terms.html / privacy.html** — hero (banner-alt) → ice section: sticky numbered nav (select below lg), navy "At a glance", 10-section document sheet, "Questions?" card with SITE email/phone and Print button. Slots: banner-alt.

## Shared-kit features used
data-ui recipes, data-icon, data-img (+data-focus, data-fit, data-eager), data-reveal, data-banner, UI.render, UI.param, UI.get.blog, UI.card.blog, UI.fmtDate, UI.toast, SITE.blogs / doctor / contact.

## URL parameters read / written
Read: `blog-details.html?slug=`. Written: `blog-details.html?slug=<slug>`. Links to `appointment.html`, `about.html`, `contact.html`, `blog.html`.

## Page scripts
`blog.js`, `blog-details.js`, `legal.js` (terms + privacy).

## Notes for the merger
None

## Self-test checklist
- [x] checker passes
- [x] responsive layout classes for 360/768/1440 (mobile-first)
- [x] keyboard: buttons, links, select, details are native/focusable
- [ ] no console errors (not run in a browser here)
- [x] no placeholder text
- [x] no raw `<img>`
