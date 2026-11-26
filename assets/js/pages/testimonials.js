document.addEventListener('DOMContentLoaded', function () {
  var T = SITE.testimonials, D = SITE.doctor, $ = function (id) { return document.getElementById(id); };
  var card = function (t) { return UI.card.testimonial(t); };

  UI.render($('rating-stars'), UI.stars(5));
  $('rating-reviews').textContent = 'Based on ' + D.reviews.toLocaleString('en-US') + ' reviews';
  var dist = [[5, 90], [4, 8], [3, 2], [2, 0], [1, 0]];
  UI.render($('rating-bars'), dist.map(function (d) {
    return '<li class="flex items-center gap-3 text-sm"><span class="flex w-9 items-center gap-1 font-heading font-bold text-navy">' + d[0] + '<span data-icon="star" class="h-3.5 w-3.5 text-cyan-700"></span></span><span class="h-2.5 flex-1 overflow-hidden rounded bg-ice" role="img" aria-label="' + d[1] + ' percent"><span data-bar="' + d[1] + '" class="block h-full w-full origin-left scale-x-0 rounded bg-cyan-gradient transition-transform duration-1000 ease-out"></span></span><span class="w-10 text-right font-semibold">' + d[1] + '%</span></li>';
  }).join(''));
  var list = $('rating-bars'), grow = function () { list.querySelectorAll('[data-bar]').forEach(function (b) { b.style.transform = 'scaleX(' + (b.dataset.bar / 100) + ')'; }); };
  if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { grow(); io.disconnect(); } }, { threshold: 0.3 }); io.observe(list); } else grow();

  var cards = T.map(function (t) { return '<div class="w-[340px] shrink-0 whitespace-normal">' + card(t) + '</div>'; });
  UI.marquee($('mq-one'), cards, { reverse: false });
  UI.marquee($('mq-two'), cards.slice().reverse(), { reverse: true });

  // filters + load more
  var services = ['All'], PAGE = 3, shown = PAGE, active = 'All';
  T.forEach(function (t) { if (services.indexOf(t.service) < 0) services.push(t.service); });
  var fbox = $('t-filters'), grid = $('t-grid'), more = $('t-more'), empty = $('t-empty'), status = $('t-status');
  var on = 'bg-navy text-white border-navy', off = 'bg-white text-navy border-line hover:border-cyan';
  fbox.innerHTML = services.map(function (s) {
    return '<button type="button" aria-pressed="' + (s === 'All') + '" data-f="' + s + '" class="min-h-[44px] rounded-lg border px-4 font-heading text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan ' + (s === 'All' ? on : off) + '">' + s + '</button>';
  }).join('');
  function render() {
    var f = T.filter(function (t) { return active === 'All' || t.service === active; });
    UI.render(grid, f.slice(0, shown).map(card).join(''));
    more.hidden = shown >= f.length; empty.hidden = f.length > 0;
    status.textContent = 'Showing ' + Math.min(shown, f.length) + ' of ' + f.length + ' stories';
  }
  fbox.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-f]'); if (!b) return;
    active = b.dataset.f; shown = PAGE;
    fbox.querySelectorAll('button').forEach(function (x) {
      var p = x === b; x.setAttribute('aria-pressed', p);
      x.className = x.className.replace(on, '').replace(off, '').trim() + ' ' + (p ? on : off);
    });
    render();
  });
  more.addEventListener('click', function () { shown += PAGE; render(); });
  render();
});
