document.addEventListener('DOMContentLoaded', function () {
  var D = SITE.doctor, C = SITE.contact;
  var $ = function (id) { return document.getElementById(id); };

  // Contact links
  var tel = $('tel-tile'); if (tel) tel.setAttribute('href', C.phoneHref);

  // Hero trust row
  var colors = ['bg-navy text-white', 'bg-cyan text-navy-900', 'bg-navy text-white', 'bg-cyan text-navy-900'];
  UI.render($('avatar-stack'), SITE.testimonials.slice(0, 4).map(function (t, i) {
    return '<span class="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ice text-sm font-bold ' + colors[i] + '">' + UI.initials(t.name) + '</span>';
  }).join(''));
  UI.render($('hero-stars'), UI.stars(5));
  UI.render($('rating-stars'), UI.stars(5));

  // About
  $('about-bio').textContent = D.bio[0];
  function timeline(list) {
    return '<div class="relative border-l border-navy/30 pl-6">' + list.map(function (x) {
      return '<li class="relative pb-6 last:pb-0"><span class="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-cyan ring-4 ring-white"></span>' +
        '<span class="inline-block rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-navy">' + x.period + '</span>' +
        '<h4 class="mt-2 font-heading font-bold text-navy">' + x.title + '</h4>' +
        '<p class="text-sm text-copy">' + x.place + '</p></li>';
    }).join('') + '</div>';
  }
  UI.render($('tl-exp'), timeline(D.experience));
  UI.render($('tl-edu'), timeline(D.education));

  // Services carousel
  UI.render($('svc-track'), SITE.services.map(function (s) {
    return '<div class="w-[85%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]">' + UI.card.service(s) + '</div>';
  }).join(''));
  UI.refresh(document.getElementById('services'));

  // Chambers & blog
  UI.render($('chamber-grid'), SITE.chambers.map(function (c, i) {
    return '<div data-reveal data-delay="' + (i * 100) + '">' + UI.card.chamber(c) + '</div>';
  }).join(''));
  UI.render($('blog-grid'), SITE.blogs.slice(0, 3).map(function (b, i) {
    return '<div data-reveal data-delay="' + (i * 100) + '">' + UI.card.blog(b) + '</div>';
  }).join(''));

  // Testimonial marquees
  var cards = SITE.testimonials.map(function (t) {
    return '<div class="w-[340px] shrink-0">' + UI.card.testimonial(t) + '</div>';
  });
  UI.marquee($('mq-1'), cards, { reverse: false });

  // FAQs
  UI.faq($('faq-list'), SITE.faqs.slice(0, 5), { open: 0 });

  // Contact rows
  var rows = [['phone', 'Phone', C.phone, C.phoneHref], ['mail', 'Email', C.email, 'mailto:' + C.email],
    ['pin', 'Address', SITE.chambers[0].address, UI.directions(SITE.chambers[0])]];
  UI.render($('contact-rows'), rows.map(function (r) {
    return '<a href="' + r[3] + '"' + (r[0] === 'pin' ? ' target="_blank" rel="noopener"' : '') + ' class="flex items-center gap-4 rounded-xl border border-white/30 p-3 transition hover:border-cyan">' +
      '<span data-ui="icon-box" class="shrink-0"><span data-icon="' + r[0] + '" class="h-5 w-5"></span></span>' +
      '<span><span class="block text-xs font-semibold uppercase tracking-wide opacity-80">' + r[1] + '</span><span class="block font-medium">' + r[2] + '</span></span></a>';
  }).join(''));

  // Appointment form
  var form = $('home-form'), selC = $('hf-chamber'), selD = $('hf-date'), selR = $('hf-reason');
  var reasons = {
    'New consultation': 'comprehensive-eye-exam', 'Follow-up visit': '', 'Cataract assessment': 'cataract-surgery',
    'Diabetic eye check': 'retina-diabetic-eye-care', 'Laser vision enquiry': 'lasik-refractive-surgery',
    'Children’s eye check': 'pediatric-eye-care', 'Report review': ''
  };
  selC.innerHTML = SITE.chambers.map(function (c) { return '<option value="' + c.id + '">' + c.name + '</option>'; }).join('');
  selR.innerHTML = Object.keys(reasons).map(function (k) { return '<option>' + k + '</option>'; }).join('');
  function fillDates() {
    var list = UI.nextDates(selC.value, 6);
    selD.innerHTML = list.map(function (d) { return '<option value="' + d.iso + '">' + d.label + '</option>'; }).join('');
  }
  fillDates();
  selC.addEventListener('change', fillDates);

  var phoneRe = /^(?:\+?88)?01[3-9]\d{8}$/;
  var nameIn = $('hf-name'), phoneIn = $('hf-phone');
  function check() {
    var ok = true, n = nameIn.value.trim(), p = phoneIn.value.replace(/[\s-]/g, '');
    $('hf-name-err').textContent = n.length < 2 ? 'Please enter your full name.' : '';
    $('hf-phone-err').textContent = phoneRe.test(p) ? '' : 'Enter a valid Bangladesh mobile number, e.g. 01712 345678.';
    nameIn.setAttribute('aria-invalid', n.length < 2 ? 'true' : 'false');
    phoneIn.setAttribute('aria-invalid', phoneRe.test(p) ? 'false' : 'true');
    if (n.length < 2) { ok = false; nameIn.focus(); }
    else if (!phoneRe.test(p)) { ok = false; phoneIn.focus(); }
    return ok;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!check()) return;
    var q = 'chamber=' + encodeURIComponent(selC.value) + '&date=' + encodeURIComponent(selD.value) +
      '&name=' + encodeURIComponent(nameIn.value.trim()) + '&phone=' + encodeURIComponent(phoneIn.value.replace(/[\s-]/g, ''));
    var svc = reasons[selR.value];
    if (svc) q += '&service=' + encodeURIComponent(svc);
    window.location.href = 'appointment.html?' + q;
  });
});
