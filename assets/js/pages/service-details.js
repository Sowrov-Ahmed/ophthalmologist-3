document.addEventListener('DOMContentLoaded', function () {
  var id = UI.param('id');
  var s = id ? UI.get.service(id) : null;
  var hero = document.getElementById('sd-hero');
  var heroText = document.getElementById('sd-hero-text');
  var content = document.getElementById('sd-content');
  var notFound = document.getElementById('sd-notfound');
  var more = document.getElementById('sd-more');

  if (!s) {
    UI.render(heroText,
      '<span data-ui="eyebrow">Our services</span>' +
      '<h1 data-ui="h1" class="mt-5">Service <span data-ui="accent">not found</span></h1>' +
      '<p data-ui="lead" class="mt-5">That treatment page does not exist. Choose from our six services instead.</p>');
    content.classList.add('hidden');
    notFound.classList.remove('hidden');
    document.title = 'Service not found | Dr. Anika Tabassum, Ophthalmologist';
    return;
  }

  document.title = s.title + ' | Dr. Anika Tabassum, Ophthalmologist';
  var md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', s.short);

  // Hero
  var words = s.title.split(' ');
  var last = words.pop();
  var h1 = (words.length ? words.join(' ') + ' ' : '') + '<span data-ui="accent">' + last + '</span>';
  UI.render(heroText,
    '<span data-ui="eyebrow" data-reveal>' + s.group + '</span>' +
    '<h1 data-ui="h1" data-reveal class="mt-5">' + h1 + '</h1>' +
    '<p data-ui="lead" data-reveal class="mt-5">' + s.short + '</p>' +
    '<div class="mt-6 flex flex-wrap gap-2" data-reveal>' +
      '<span data-ui="chip" class="inline-flex items-center gap-1.5">' + UI.icon('clock', 'h-4 w-4 text-cyan-700') + s.duration + '</span>' +
      '<span data-ui="chip" class="inline-flex items-center gap-1.5">From ' + UI.bdt(s.from) + '</span>' +
      '<span data-ui="chip" class="inline-flex items-center gap-1.5">' + UI.icon('user', 'h-4 w-4 text-cyan-700') + s.bestFor + '</span>' +
    '</div>' +
    '<div class="mt-7 flex flex-wrap gap-3" data-reveal>' +
      '<a href="appointment.html?service=' + s.id + '" data-ui="btn" class="inline-flex min-h-[44px] items-center gap-2 px-6 py-3">Book this service ' + UI.icon('arrow-right', 'h-4 w-4') + '</a>' +
      '<a href="' + SITE.contact.phoneHref + '" data-ui="btn-outline" class="inline-flex min-h-[44px] items-center gap-2 px-6 py-3">' + UI.icon('phone', 'h-4 w-4') + 'Call ' + SITE.contact.phone + '</a>' +
    '</div>');
  var photo = document.createElement('div');
  photo.className = 'pointer-events-none absolute inset-0 z-10 hidden lg:block';
  photo.innerHTML = '<div class="relative mx-auto h-full max-w-7xl px-8"><div data-focus class="absolute -bottom-10 right-8 top-12 w-[36%] overflow-hidden rounded-xl border-4 border-white shadow-lift"><div data-img="' + s.image + '" data-eager class="h-full w-full"></div></div></div>';
  hero.appendChild(photo);
  UI.refresh(hero);

  // Body
  var feats = s.features.map(function (f) {
    return '<div data-ui="card" class="flex items-start gap-3 bg-ice p-5" data-reveal>' +
      '<span data-ui="icon-box" class="inline-flex h-10 w-10 shrink-0 items-center justify-center">' + UI.icon('check', 'h-5 w-5 text-cyan') + '</span>' +
      '<p class="font-medium text-navy">' + f + '</p></div>';
  }).join('');

  var steps = s.steps.map(function (t, i) {
    return '<li class="relative flex-1 rounded-xl border border-line bg-white p-5 shadow-soft lg:rounded-none lg:first:rounded-l-xl lg:last:rounded-r-xl lg:[clip-path:polygon(0_0,92%_0,100%_50%,92%_100%,0_100%)] lg:pr-9" data-reveal data-delay="' + (i * 100) + '">' +
      '<span class="flex h-9 w-9 items-center justify-center rounded-full bg-cyan font-heading font-bold text-navy-900">' + (i + 1) + '</span>' +
      '<p class="mt-3 text-sm text-copy">' + (typeof t === 'string' ? t : (t.title || t.text || '')) + '</p></li>';
  }).join('');

  var ch = SITE.chambers.map(function (c) {
    return '<a href="appointment.html?chamber=' + c.id + '&service=' + s.id + '" class="group flex items-start gap-3 rounded-lg border border-line p-3 transition hover:border-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan">' +
      '<span data-ui="icon-box" class="inline-flex h-10 w-10 shrink-0 items-center justify-center">' + UI.icon('pin', 'h-5 w-5 text-cyan') + '</span>' +
      '<span class="min-w-0"><span class="block font-heading font-semibold text-navy">' + c.city + ' · ' + c.area + '</span>' +
      '<span class="block text-sm text-copy">' + c.days.join(', ') + '</span></span>' +
      UI.icon('arrow-right', 'ml-auto mt-3 h-4 w-4 shrink-0 text-navy transition group-hover:translate-x-1') + '</a>';
  }).join('');

  var d = SITE.doctor;
  UI.render(content,
    '<div class="space-y-12 lg:col-span-8">' +
      '<div data-reveal><h2 data-ui="h2">Overview</h2>' +
        '<p class="mt-4 text-copy">' + s.overview + '</p>' +
        '<div class="mt-5 rounded-r-xl border-l-4 border-cyan bg-ice p-5"><p class="font-heading font-semibold text-navy">Best for</p><p class="mt-1 text-copy">' + s.bestFor + '</p></div></div>' +
      '<div><h2 data-ui="h2" data-reveal>What’s included</h2><div class="mt-5 grid gap-4 sm:grid-cols-2">' + feats + '</div></div>' +
      '<div><h2 data-ui="h2" data-reveal>Your treatment journey</h2><ol class="mt-5 flex flex-col gap-3 lg:flex-row lg:gap-0">' + steps + '</ol></div>' +
      '<div><h2 data-ui="h2" data-reveal>Common questions</h2><div id="sd-faq" class="mt-5"></div></div>' +
    '</div>' +
    '<aside class="lg:col-span-4" aria-label="Book this service"><div data-ui="card" class="overflow-hidden lg:sticky lg:top-28" data-reveal="up">' +
      '<div class="bg-navy-gradient px-6 py-5 text-white"><p class="text-sm opacity-80">Starting from</p>' +
        '<p class="font-heading text-3xl font-bold">' + UI.bdt(s.from) + '</p>' +
        '<p class="mt-1 flex items-center gap-2 text-sm opacity-80">' + UI.icon('clock', 'h-4 w-4 text-cyan') + s.duration + '</p></div>' +
      '<div class="space-y-3 p-5"><p class="font-heading font-semibold text-navy">Choose a chamber</p>' + ch +
        '<a href="' + SITE.contact.phoneHref + '" data-ui="btn" class="mt-2 flex min-h-[44px] w-full items-center justify-center gap-2 px-5 py-3">' + UI.icon('phone', 'h-4 w-4') + 'Call ' + SITE.contact.phone + '</a>' +
        '<div class="mt-3 flex items-center gap-3 border-t border-line pt-4">' +
          '<div class="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-line bg-ice"><div data-img="doctor-studio" data-fit="contain" class="h-full w-full"></div></div>' +
          '<div><p class="font-heading font-semibold text-navy">' + d.name + '</p><p class="text-sm text-copy">' + d.bmdc + '</p></div></div>' +
      '</div></div></aside>');

  UI.faq(document.getElementById('sd-faq'), SITE.faqs.filter(function (f) { return f.cat === 'Treatments'; }).slice(0, 3), { open: 0 });

  // More services
  var others = SITE.services.filter(function (x) { return x.id !== s.id; });
  UI.render(document.getElementById('sd-more-track'), others.map(function (x) {
    return '<div class="w-[85%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]">' + UI.card.service(x) + '</div>';
  }).join(''));
  more.hidden = false;
  UI.refresh(document.body);
});
