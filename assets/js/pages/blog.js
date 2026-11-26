document.addEventListener('DOMContentLoaded', function () {
  var posts = SITE.blogs, STEP = 2, shown = STEP, cat = 'All', term = '';
  var $ = function (id) { return document.getElementById(id); };
  var grid = $('blog-grid'), feat = $('blog-featured'), more = $('blog-more'), empty = $('blog-empty');

  function match(b) {
    var t = term.toLowerCase();
    return (cat === 'All' || b.category === cat) &&
      (!t || (b.title + ' ' + b.excerpt + ' ' + b.category).toLowerCase().indexOf(t) > -1);
  }
  function featured(b) {
    return '<article data-ui="card card-hover" class="group grid overflow-hidden md:grid-cols-5" data-reveal>' +
      '<div class="relative overflow-hidden md:col-span-2"><div data-img="blog-' + b.slug + '" data-eager class="aspect-[16/10] w-full transition-transform duration-500 group-hover:scale-105 md:aspect-auto md:h-full md:min-h-[300px]"></div>' +
      '<span class="absolute left-3 top-3 rounded-md bg-cyan px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-navy-900">Featured</span></div>' +
      '<div class="p-6 md:col-span-3 md:p-8"><div class="flex flex-wrap items-center gap-3 text-sm opacity-80"><span data-ui="chip">' + b.category + '</span><span>' + UI.fmtDate(b.date) + '</span><span>' + b.readMin + ' min read</span></div>' +
      '<h3 data-ui="h3" class="mt-4 text-2xl"><a href="blog-details.html?slug=' + b.slug + '" class="hover:text-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan">' + b.title + '</a></h3>' +
      '<p class="mt-3">' + b.excerpt + '</p>' +
      '<a href="blog-details.html?slug=' + b.slug + '" data-ui="btn" class="mt-6 inline-flex min-h-[44px] items-center gap-2 px-5">Read article <span data-icon="arrow-right" class="h-4 w-4"></span></a></div></article>';
  }
  function render() {
    var active = cat !== 'All' || term.trim() !== '';
    var list = active ? posts.filter(match) : posts.slice(1);
    var vis = active ? list : list.slice(0, shown);
    UI.render(feat, active ? '' : featured(posts[0]));
    UI.render(grid, vis.map(function (b) { return '<div data-reveal>' + UI.card.blog(b) + '</div>'; }).join(''));
    more.parentNode.classList.toggle('hidden', active || shown >= list.length);
    empty.classList.toggle('hidden', !active || list.length > 0);
    $('blog-count').textContent = active ? list.length + (list.length === 1 ? ' article found' : ' articles found') : '';
    document.querySelectorAll('#blog-cats button').forEach(function (btn) {
      var on = btn.dataset.cat === cat;
      btn.setAttribute('aria-pressed', on);
      btn.classList.toggle('bg-navy', on); btn.classList.toggle('text-white', on);
      btn.classList.toggle('hover:bg-ice', !on);
    });
  }
  var cats = ['All'].concat(posts.map(function (b) { return b.category; }).filter(function (c, i, a) { return a.indexOf(c) === i; }));
  UI.render($('blog-cats'), cats.map(function (c) {
    var n = c === 'All' ? posts.length : posts.filter(function (b) { return b.category === c; }).length;
    return '<button type="button" data-cat="' + c + '" aria-pressed="false" class="flex min-h-[44px] items-center justify-between rounded-lg px-3 text-left font-medium text-navy transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan"><span>' + c + '</span><span class="rounded-md bg-cyan-50 px-2 text-sm text-cyan-700">' + n + '</span></button>';
  }).join(''));
  UI.render($('blog-recent'), posts.slice(0, 3).map(function (b) {
    return '<a href="blog-details.html?slug=' + b.slug + '" class="group flex items-center gap-3"><div data-img="blog-' + b.slug + '" class="h-16 w-16 shrink-0 overflow-hidden rounded-lg"></div><span><span class="block font-heading text-sm font-bold leading-snug text-navy group-hover:text-cyan-700">' + b.title + '</span><span class="mt-1 block text-xs opacity-80">' + UI.fmtDate(b.date) + '</span></span></a>';
  }).join(''));

  $('blog-cats').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    cat = b.dataset.cat; shown = STEP; render();
  });
  $('blog-search').addEventListener('input', function (e) { term = e.target.value; shown = STEP; render(); });
  more.addEventListener('click', function () { shown += STEP; render(); });
  $('blog-reset').addEventListener('click', function () { cat = 'All'; term = ''; $('blog-search').value = ''; shown = STEP; render(); });

  render();
});
