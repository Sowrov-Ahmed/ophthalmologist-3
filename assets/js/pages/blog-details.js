document.addEventListener('DOMContentLoaded', function () {
  var $ = function (id) { return document.getElementById(id); };
  var slug = UI.param('slug'), post = slug ? UI.get.blog(slug) : null;
  var root = $('post-root'), D = SITE.doctor;

  if (!post) {
    $('post-title').textContent = 'Article not found';
    $('post-section').classList.add('lg:pb-24');
    UI.render(root, '<div class="mx-auto max-w-xl rounded-xl border border-line bg-ice p-8 text-center"><span data-ui="icon-box" class="mx-auto inline-flex h-12 w-12 items-center justify-center"><span data-icon="file" class="h-5 w-5 text-cyan"></span></span><h2 data-ui="h3" class="mt-4">We couldn’t find that article</h2><p class="mt-2 opacity-80">The link may be incomplete or the article may have moved. Browse the full journal instead.</p><a href="blog.html" data-ui="btn" class="mt-6 inline-flex min-h-[44px] items-center gap-2 px-6">Back to all articles <span data-icon="arrow-right" class="h-4 w-4"></span></a></div>');
    return;
  }

  document.title = post.title + ' | Dr. Anika Tabassum, Ophthalmologist';
  var md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', post.excerpt);

  UI.render($('post-cat'), '<span data-ui="chip">' + post.category + '</span>');
  $('post-title').textContent = post.title;
  UI.render($('post-meta'), '<span class="inline-flex items-center gap-1.5"><span data-icon="calendar" class="h-4 w-4 text-cyan"></span>' + UI.fmtDate(post.date) + '</span><span class="inline-flex items-center gap-1.5"><span data-icon="clock" class="h-4 w-4 text-cyan"></span>' + post.readMin + ' min read</span>');
  UI.render($('post-author'), '<div class="flex items-center gap-3"><div data-img="doctor-studio" data-fit="contain" class="h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-cyan bg-navy-700"></div><div><p class="font-heading font-bold">' + D.name + '</p><p class="text-sm opacity-80">Consultant Ophthalmologist · BMDC ' + D.bmdc + '</p></div></div>');

  var ids = post.sections.map(function (s, i) { return 'sec-' + (i + 1); });
  var toc = post.sections.map(function (s, i) {
    return '<li><a href="#' + ids[i] + '" data-toc="' + ids[i] + '" class="block rounded-md border-l-2 border-transparent py-2 pl-3 text-base transition hover:text-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan">' + s.h + '</a></li>';
  }).join('');
  var body = post.sections.map(function (s, i) {
    return '<h2 id="' + ids[i] + '" data-ui="h2" class="mt-12 scroll-mt-28 text-2xl sm:text-3xl">' + s.h + '</h2><p class="mt-4">' + s.p + '</p>';
  }).join('');
  var takes = post.takeaways.map(function (t) {
    return '<li class="flex gap-3"><span class="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-cyan"><span data-icon="check" class="h-4 w-4 text-navy-900"></span></span><span>' + t + '</span></li>';
  }).join('');
  var shareBtn = 'inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-white text-navy transition hover:border-cyan hover:text-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan';
  var share = function (cls) {
    return '<div class="' + cls + '"><span class="text-xs font-bold uppercase tracking-wide opacity-80">Share</span>' +
      '<button type="button" data-share="copy" aria-label="Copy link" class="' + shareBtn + '"><span data-icon="link" class="h-5 w-5"></span></button>' +
      '<a data-share="facebook" target="_blank" rel="noopener" aria-label="Share on Facebook" href="#" class="' + shareBtn + '"><span data-icon="facebook" class="h-5 w-5"></span></a>' +
      '<a data-share="linkedin" target="_blank" rel="noopener" aria-label="Share on LinkedIn" href="#" class="' + shareBtn + '"><span data-icon="linkedin" class="h-5 w-5"></span></a></div>';
  };
  var idx = SITE.blogs.indexOf(post), n = SITE.blogs.length;
  var prev = SITE.blogs[(idx - 1 + n) % n], next = SITE.blogs[(idx + 1) % n];
  var nav = function (b, dir) {
    var left = dir === 'prev';
    return '<a href="blog-details.html?slug=' + b.slug + '" data-ui="card card-hover" class="group flex flex-col gap-1 p-5 ' + (left ? '' : 'sm:text-right') + '"><span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-cyan-700 ' + (left ? '' : 'sm:justify-end') + '">' + (left ? '<span data-icon="arrow-left" class="h-4 w-4"></span>Previous article' : 'Next article<span data-icon="arrow-right" class="h-4 w-4"></span>') + '</span><span class="font-heading font-bold text-navy group-hover:text-cyan-700">' + b.title + '</span></a>';
  };
  var bio = D.bio[0].split(/(?<=\.)\s+/).slice(0, 2).join(' ');

  UI.render(root, '<div class="grid justify-center gap-8 lg:grid-cols-[3.5rem_minmax(0,42rem)_3.5rem]">' +
    '<div class="hidden lg:block">' + '<div class="sticky top-28">' + share('flex flex-col items-center gap-3') + '</div></div>' +
    '<article class="min-w-0 text-[18px] leading-8">' +
      '<div data-img="blog-' + post.slug + '" data-focus data-eager class="aspect-[16/9] w-full overflow-hidden rounded-xl" data-reveal></div>' +
      '<details open class="mt-8 rounded-xl border border-line bg-white p-5 shadow-soft"><summary class="flex min-h-[44px] cursor-pointer items-center justify-between font-heading text-lg font-bold text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan">In this article <span data-icon="chevron-down" class="h-5 w-5 text-cyan-700"></span></summary><ol id="toc" class="mt-2 text-[16px] leading-6">' + toc + '</ol></details>' +
      body +
      '<div class="mt-12 rounded-xl bg-navy-gradient p-6 text-white shadow-soft sm:p-8" data-reveal><h2 class="font-heading text-2xl font-bold">Key takeaways</h2><ul class="mt-5 space-y-4 text-[17px] leading-7">' + takes + '</ul></div>' +
      share('mt-8 flex items-center gap-3 lg:hidden') +
      '<div data-ui="card" class="mt-10 bg-ice p-6" data-reveal><div class="flex items-center gap-4"><div data-img="doctor-studio" data-fit="contain" class="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-cyan bg-navy-700"></div><div><p class="font-heading text-lg font-bold">' + D.name + '</p><p class="text-sm opacity-80">' + D.title + '</p></div></div><p class="mt-4 text-base leading-7">' + bio + '</p><div class="mt-5 flex flex-wrap gap-3"><a href="about.html" data-ui="btn-outline" class="inline-flex min-h-[44px] items-center px-5 text-base">About the doctor</a><a href="appointment.html" data-ui="btn" class="inline-flex min-h-[44px] items-center px-5 text-base">Book Appointment</a></div></div>' +
      '<div class="mt-8 grid gap-4 text-base leading-6 sm:grid-cols-2">' + nav(prev, 'prev') + nav(next, 'next') + '</div>' +
    '</article><div class="hidden lg:block"></div></div>');

  var href = encodeURIComponent(location.href);
  root.querySelectorAll('[data-share]').forEach(function (el) {
    var k = el.dataset.share;
    if (k === 'facebook') el.href = 'https://www.facebook.com/sharer/sharer.php?u=' + href;
    if (k === 'linkedin') el.href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + href;
    if (k === 'copy') el.addEventListener('click', function () {
      try { navigator.clipboard.writeText(location.href).then(function () { UI.toast('Link copied', 'success'); }, function () { UI.toast('Could not copy the link', 'error'); }); }
      catch (e) { UI.toast('Could not copy the link', 'error'); }
    });
  });

  var links = root.querySelectorAll('[data-toc]');
  function setActive(id) {
    links.forEach(function (a) {
      var on = a.dataset.toc === id;
      a.classList.toggle('border-cyan', on); a.classList.toggle('font-semibold', on); a.classList.toggle('text-cyan-700', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-15% 0px -70% 0px' });
    ids.forEach(function (id) { io.observe($(id)); });
  }
  setActive(ids[0]);

  var others = SITE.blogs.filter(function (b) { return b.slug !== post.slug; });
  var rest = [next, prev].filter(function (b, i, a) { return a.indexOf(b) === i && b !== post; });
  others.forEach(function (b) { if (rest.length < 3 && rest.indexOf(b) < 0) rest.push(b); });
  UI.render($('more-grid'), rest.slice(0, 3).map(function (b) { return '<div data-reveal>' + UI.card.blog(b) + '</div>'; }).join(''));
  $('more-section').hidden = false;
});
