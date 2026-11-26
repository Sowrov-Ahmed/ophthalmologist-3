/* ================================================================
   IMAGE MANIFEST — the ONLY place images are defined.
   Change any picture in ONE of three ways:
     1. Replace the file at its path (keep the file name), or
     2. Edit `src` here. Accepted forms:
          'assets/images/name.jpg'          local file
          'https://example.com/photo.jpg'   any image link
          'pexels:6749697'                  Pexels photo id (free licence)
          'unsplash:photo-1576091160399-112ba8d25d1d'   Unsplash photo id
          'slot:service-cataract-surgery'   reuse another slot's picture
     3. Paste links into assets/images/sources.json and run tools/fetch-images.py
   Every page uses <div data-img="slot-key">, so one edit updates the whole site.
   If a file/link is missing or fails, a designed fallback tile (navy + cyan icon)
   is shown automatically — never a broken image.
   Fields: src · alt (accessibility text) · pos (focal point, CSS object-position)
           icon (fallback icon) · ratio (recommended crop) · hint (stock-photo search words)
   NOTE: the provided `doctor-hallway` photo shows a "Gynecology & Obstetrics" ward sign at the
   top of the frame. It is only used in short, wide crops (focal point set low) that hide the sign.
   Replace it with a neutral corridor photo if you ever need the full frame.
   ================================================================ */
window.IMG = {
  /* ---- Doctor photos (provided) ---- */
  'doctor-studio':    { src: 'assets/images/doctor-studio.webp',    alt: 'Dr. Anika Tabassum in a white coat with a stethoscope', pos: 'center top', icon: 'user', ratio: '1:1 transparent', hint: 'doctor portrait cut-out' },
  'doctor-hallway':   { src: 'assets/images/doctor-hallway.webp',   alt: 'Dr. Anika Tabassum holding a clipboard in a hospital corridor', pos: '62% 80%', icon: 'user', ratio: '16:9 (use short wide crops only)', hint: 'doctor in hospital corridor' },
  'doctor-listening': { src: 'assets/images/doctor-listening.webp', alt: 'Dr. Anika Tabassum listening attentively to a patient', pos: '55% 30%', icon: 'user', ratio: '4:3', hint: 'doctor listening to patient' },
  'doctor-tablet':    { src: 'assets/images/doctor-tablet.webp',    alt: 'Dr. Anika Tabassum reviewing patient records on a tablet', pos: '60% 30%', icon: 'user', ratio: '4:3', hint: 'doctor reviewing tablet' },
  'doctor-window':    { src: 'assets/images/doctor-window.webp',    alt: 'Dr. Anika Tabassum looking out of a hospital window', pos: '78% 30%', icon: 'user', ratio: '16:9', hint: 'doctor looking out window' },

  /* ---- Banners & backdrops ---- */
  'banner-default': { src: 'slot:doctor-window',   alt: '', pos: '78% 30%', icon: 'eye', ratio: '4:3', hint: 'modern eye clinic interior' },
  'banner-alt':     { src: 'slot:doctor-listening', alt: '', pos: '55% 30%', icon: 'eye', ratio: '4:3', hint: 'doctor patient consultation' },
  'about-clinic':   { src: 'assets/images/doctor-tablet.webp', alt: 'Dr. Anika Tabassum reviewing patient records in her clinic', pos: 'center', icon: 'home', ratio: '4:3', hint: 'ophthalmologist reviewing patient records in a clinic' },

  /* ---- Services (provided photos; one slot per service id) ---- */
  'service-comprehensive-eye-exam':   { src: 'assets/images/service-comprehensive-eye-exam.webp',   alt: 'An ophthalmologist examining a patient’s eye at a slit lamp', pos: '62% 45%', icon: 'eye', ratio: '16:9 or 4:3', hint: 'ophthalmologist eye examination patient slit lamp' },
  'service-cataract-surgery':         { src: 'assets/images/service-cataract-surgery.webp',         alt: 'A surgeon performing micro-incision cataract surgery under a microscope', pos: '48% 55%', icon: 'sparkles', ratio: '16:9 or 4:3', hint: 'cataract surgery operating microscope' },
  'service-retina-diabetic-eye-care': { src: 'assets/images/service-retina-diabetic-eye-care.webp', alt: 'A doctor reviewing OCT and retinal scans on a monitor', pos: '55% 45%', icon: 'retina', ratio: '3:2 or 4:3', hint: 'retina scan OCT eye imaging' },
  'service-glaucoma-management':      { src: 'assets/images/service-glaucoma-management.webp',      alt: 'Eye pressure testing for glaucoma at a slit lamp', pos: '55% 40%', icon: 'shield', ratio: '16:9 or 4:3', hint: 'glaucoma eye pressure test tonometer' },
  'service-lasik-refractive-surgery': { src: 'assets/images/service-lasik-refractive-surgery.webp', alt: 'Close-up of a healthy human eye', pos: '55% 45%', icon: 'glasses', ratio: '5:4', hint: 'LASIK laser eye surgery' },
  'service-pediatric-eye-care':       { src: 'assets/images/service-pediatric-eye-care.webp',       alt: 'A doctor examining a child’s eyes with an ophthalmoscope', pos: '58% 42%', icon: 'heart', ratio: '3:2 or 4:3', hint: 'child eye exam optometrist kids glasses' },

  /* ---- Blog covers (reuse the service photos; give any post its own picture by editing its src) ---- */
  'blog-yearly-diabetic-eye-screening':     { src: 'slot:service-retina-diabetic-eye-care', alt: 'Retinal scan review for diabetic eye screening', pos: '55% 45%', icon: 'retina', ratio: '16:10', hint: 'diabetes eye screening retina' },
  'blog-20-20-20-rule-digital-eye-strain':  { src: 'slot:service-lasik-refractive-surgery', alt: 'Close-up of a tired human eye', pos: '55% 45%', icon: 'eye', ratio: '16:10', hint: 'tired eyes laptop screen strain' },
  'blog-cataract-signs-and-surgery-timing': { src: 'slot:service-cataract-surgery', alt: 'Cataract surgery in progress', pos: '48% 55%', icon: 'sparkles', ratio: '16:10', hint: 'senior eye care cataract' },
  'blog-glaucoma-the-silent-thief-of-sight':{ src: 'slot:service-glaucoma-management', alt: 'Glaucoma pressure test', pos: '55% 40%', icon: 'shield', ratio: '16:10', hint: 'glaucoma screening eye test' },
  'blog-childrens-vision-before-school':    { src: 'slot:service-pediatric-eye-care', alt: 'A child at an eye check-up before school', pos: '58% 42%', icon: 'heart', ratio: '16:10', hint: 'child school glasses eye test' },
  'blog-dry-eye-in-air-conditioned-offices':{ src: 'slot:service-comprehensive-eye-exam', alt: 'A slit-lamp eye examination for dry eye', pos: '62% 45%', icon: 'drop', ratio: '16:10', hint: 'dry eye drops office worker' }
};
