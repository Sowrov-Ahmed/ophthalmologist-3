# IMAGE SYSTEM — how to change any picture

Every picture on the site is a **slot**. Pages never contain image paths; they contain `<div data-img="slot-key">`. The only file that knows which picture belongs to a slot is `assets/js/images.js`.

## Change an image — pick one way
1. **Replace the file** at the path in the table (same file name).
2. **Edit one line** in `assets/js/images.js`: set `src` to a local path, any `https://` image link, `pexels:<photo id>` (e.g. `pexels:6749697`), `unsplash:<photo-xxxx id>`, or `slot:<other-slot>` to reuse another slot's picture.
3. **Bulk**: paste links (or `pexels:ID`) into `assets/images/sources.json`, then run `python3 tools/fetch-images.py` on a computer with internet (downloads, resizes, saves to the right paths).

Nothing else changes — crop, hover zoom, parallax, lazy loading, alt text and fade-in work automatically. A missing or failing file never shows a broken image: a designed navy tile with the slot's icon appears until the photo exists. Adjust `alt` and `pos` (focal point such as `'60% 30%'`) in the same manifest entry.
Finding Pexels IDs: open a photo on pexels.com — the number at the end of its URL is the id. Free stock sources: Pexels, Unsplash, Pixabay (follow each licence).

## Slots
| Slot key | Current source | Recommended crop | Stock-photo search words |
|---|---|---|---|
| `doctor-studio` | `assets/images/doctor-studio.webp` | 1:1 transparent | doctor portrait cut-out |
| `doctor-hallway` | `assets/images/doctor-hallway.webp` | 16:9 (use short wide crops only) | doctor in hospital corridor |
| `doctor-listening` | `assets/images/doctor-listening.webp` | 4:3 | doctor listening to patient |
| `doctor-tablet` | `assets/images/doctor-tablet.webp` | 4:3 | doctor reviewing tablet |
| `doctor-window` | `assets/images/doctor-window.webp` | 16:9 | doctor looking out window |
| `banner-default` | `slot:doctor-window` | 4:3 | modern eye clinic interior |
| `banner-alt` | `slot:doctor-listening` | 4:3 | doctor patient consultation |
| `about-clinic` | `assets/images/about-clinic.jpg` | 4:5 | ophthalmology clinic diagnostic room equipment |
| `service-comprehensive-eye-exam` | `assets/images/service-comprehensive-eye-exam.webp` | 16:9 or 4:3 | ophthalmologist eye examination patient slit lamp |
| `service-cataract-surgery` | `assets/images/service-cataract-surgery.webp` | 16:9 or 4:3 | cataract surgery operating microscope |
| `service-retina-diabetic-eye-care` | `assets/images/service-retina-diabetic-eye-care.webp` | 3:2 or 4:3 | retina scan OCT eye imaging |
| `service-glaucoma-management` | `assets/images/service-glaucoma-management.webp` | 16:9 or 4:3 | glaucoma eye pressure test tonometer |
| `service-lasik-refractive-surgery` | `assets/images/service-lasik-refractive-surgery.webp` | 5:4 | LASIK laser eye surgery |
| `service-pediatric-eye-care` | `assets/images/service-pediatric-eye-care.webp` | 3:2 or 4:3 | child eye exam optometrist kids glasses |
| `blog-yearly-diabetic-eye-screening` | `slot:service-retina-diabetic-eye-care` | 16:10 | diabetes eye screening retina |
| `blog-20-20-20-rule-digital-eye-strain` | `slot:service-lasik-refractive-surgery` | 16:10 | tired eyes laptop screen strain |
| `blog-cataract-signs-and-surgery-timing` | `slot:service-cataract-surgery` | 16:10 | senior eye care cataract |
| `blog-glaucoma-the-silent-thief-of-sight` | `slot:service-glaucoma-management` | 16:10 | glaucoma screening eye test |
| `blog-childrens-vision-before-school` | `slot:service-pediatric-eye-care` | 16:10 | child school glasses eye test |
| `blog-dry-eye-in-air-conditioned-offices` | `slot:service-comprehensive-eye-exam` | 16:10 | dry eye drops office worker |

Slots set to `slot:…` reuse another slot's photo (blog covers reuse the service photos).
**Chambers have no image slots** — each chamber is shown with an embedded map only (`UI.map`).

**Branding notes**
- `service-cataract-surgery` and `service-comprehensive-eye-exam` show the old brand "Drishti" on signage and a "Dr. Nabila Sultana" name tag. Regenerate/retouch them or point those slots at other photos before launch.
- `doctor-hallway` shows a "Gynecology & Obstetrics" ward sign at the top. The site only uses it in short wide crops (`pos: '62% 80%'`) that hide the sign; replace it with a neutral corridor photo when convenient.
