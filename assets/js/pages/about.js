document.addEventListener('DOMContentLoaded', function () {
  var D = SITE.doctor, $ = function (id) { return document.getElementById(id); };
  var show = function (id, html) { var el = $(id); if (el) UI.render(el, html); };

  $('about-summary').textContent = D.summary;
  show('about-bio', D.bio.map(function (p) { return '<p>' + p + '</p>'; }).join(''));
  show('about-philosophy', D.philosophy.map(function (p, i) {
    return '<li data-reveal data-delay="' + (i * 100) + '" class="flex gap-4"><span data-ui="icon-box" class="h-12 w-12 shrink-0"><span data-icon="' + p.icon + '" class="h-5 w-5"></span></span><div><h3 class="font-heading text-lg font-bold text-navy">' + p.title + '</h3><p class="mt-1 text-[15px] leading-relaxed">' + p.text + '</p></div></li>';
  }).join(''));
  var stats = [[D.experience, '+', 0, 'Years of practice'], [D.patients, '+', 0, 'Patients cared for'], [D.surgeries, '+', 0, 'Surgeries performed'], [D.rating, '', 1, 'Patient rating']];
  show('about-stats', stats.map(function (s, i) {
    return '<div data-reveal="zoom" data-delay="' + (i * 100) + '" class="dk rounded-xl border-t-4 border-cyan bg-navy-gradient p-4 text-center shadow-soft"><p class="font-heading text-3xl font-bold text-white"><span data-count="' + s[0] + '" data-suffix="' + s[1] + '" data-decimals="' + s[2] + '">0</span></p><p class="mt-1 text-xs font-medium text-navy-100">' + s[3] + '</p></div>';
  }).join(''));

  function rail(items, firstLine) {
    return items.map(function (t, i) {
      return '<li data-reveal data-delay="' + (i * 100) + '" class="relative pl-14"><span class="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full bg-cyan font-heading font-bold text-navy-900 shadow-cyan">' + (i + 1) + '</span><p class="text-xs font-bold uppercase tracking-wider text-cyan-700">' + t.period + '</p><h4 class="mt-1 font-heading text-lg font-bold text-navy">' + t.title + '</h4><p class="text-sm">' + t.place + '</p></li>';
    }).join('');
  }
  show('tl-work', rail(D.experience));
  show('tl-edu', rail(D.education));
  // vertical rails that draw in when visible
  ['tl-work', 'tl-edu'].forEach(function (id) {
    var ol = $(id); if (!ol) return;
    var line = document.createElement('span');
    line.setAttribute('aria-hidden', 'true');
    line.className = 'absolute bottom-4 left-5 top-6 -z-0 w-0.5 origin-top scale-y-0 bg-cyan-gradient';
    ol.insertBefore(line, ol.firstChild);
    var draw = function () { line.classList.remove('scale-y-0'); line.classList.add('motion-safe:animate-draw-line'); line.style.transform = 'scaleY(1)'; };
    if (!('IntersectionObserver' in window)) { draw(); return; }
    var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { draw(); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(ol);
  });

  show('about-timeline', D.timeline.map(function (m, i) {
    return '<div data-reveal data-delay="' + (i * 100) + '" class="w-[62%] shrink-0 snap-start rounded-xl border border-line border-t-cyan border-t-4 bg-white p-5 shadow-soft transition hover:-translate-y-1 sm:w-[40%] md:w-auto"><p class="font-heading text-4xl font-bold text-navy">' + m.year + '</p><h4 class="mt-2 font-heading text-base font-bold text-navy">' + m.title + '</h4><p class="mt-1 text-sm">' + m.place + '</p></div>';
  }).join(''));

  function quoteCard(x, tag) {
    return '<article class="h-full w-[360px] shrink-0 rounded-xl border-t-4 border-cyan bg-white p-7 shadow-lift"><div class="flex items-start justify-between"><span class="rounded-md bg-navy px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">' + tag + '</span><span data-icon="quote" class="h-10 w-10 text-cyan-700"></span></div><h3 class="mt-5 font-heading text-xl font-bold !text-navy">' + x.title + '</h3><p class="mt-2 whitespace-normal text-[15px] leading-relaxed text-copy">' + x.text + '</p></article>';
  }
  var ap = D.approach.map(function (a) { return quoteCard(a, a.tag); });
  UI.marquee($('mq-approach'), ap.concat(ap), { reverse: false });

  show('about-tech', D.technology.map(function (t, i) {
    return '<li data-reveal data-delay="' + ((i % 2) * 100) + '" data-ui="card card-hover" class="flex items-center gap-3 p-4"><span data-ui="icon-box" class="h-11 w-11 shrink-0"><span data-icon="' + ['pulse', 'sparkles', 'eye', 'retina', 'shield'][i % 5] + '" class="h-5 w-5"></span></span><span class="font-heading text-[15px] font-bold leading-snug text-navy">' + t + '</span></li>';
  }).join(''));
  show('about-members', D.memberships.map(function (m) {
    return '<li data-ui="chip" class="inline-flex items-center gap-2"><span data-icon="check" class="h-4 w-4 text-cyan-700"></span>' + m + '</li>';
  }).join(''));
  show('about-awards', D.awards.map(function (a) {
    return '<li class="flex items-start gap-3 rounded-xl border border-line bg-ice p-5"><span data-icon="award" class="h-7 w-7 shrink-0 text-cyan-700"></span><span class="font-heading text-[15px] font-bold leading-snug text-navy">' + a + '</span></li>';
  }).join(''));

  var call = $('about-call'); if (call) { call.href = SITE.contact.phoneHref; call.querySelector('[data-phone]').textContent = 'Call ' + SITE.contact.phone; }
});
