document.addEventListener('DOMContentLoaded', function () {
  var secs = Array.prototype.slice.call(document.querySelectorAll('[data-legal-sec]'));
  var nav = document.getElementById('legal-nav'), sel = document.getElementById('legal-select');
  var items = secs.map(function (s, i) {
    return { id: s.id, n: i + 1, t: s.querySelector('h2').textContent };
  });
  UI.render(nav, items.map(function (it) {
    return '<li><a href="#' + it.id + '" data-nav="' + it.id + '" class="flex min-h-[44px] items-center gap-3 rounded-lg border-l-2 border-transparent px-3 py-2 text-sm font-medium text-navy transition hover:bg-ice focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan"><span class="font-heading font-bold text-cyan-700">' + it.n + '</span><span>' + it.t + '</span></a></li>';
  }).join(''));
  sel.innerHTML = items.map(function (it) { return '<option value="' + it.id + '">' + it.n + '. ' + it.t + '</option>'; }).join('');

  function go(id) {
    var el = document.getElementById(id); if (!el) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
  nav.addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (!a) return;
    e.preventDefault(); go(a.dataset.nav); setActive(a.dataset.nav);
  });
  sel.addEventListener('change', function () { go(sel.value); });

  function setActive(id) {
    nav.querySelectorAll('a').forEach(function (a) {
      var on = a.dataset.nav === id;
      a.classList.toggle('border-cyan', on); a.classList.toggle('bg-cyan-50', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    if (sel.value !== id) sel.value = id;
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-15% 0px -70% 0px' });
    secs.forEach(function (s) { io.observe(s); });
  }
  setActive(items[0].id);

  document.querySelectorAll('[data-site]').forEach(function (el) {
    var k = el.dataset.site;
    el.textContent = SITE.contact[k];
    el.href = k === 'email' ? 'mailto:' + SITE.contact.email : SITE.contact.phoneHref;
  });
  document.getElementById('legal-print').addEventListener('click', function () { window.print(); });
});
