document.addEventListener('DOMContentLoaded', function () {
  var F = SITE.faqs, $ = function (id) { return document.getElementById(id); };
  var cats = [['Appointments', 'calendar'], ['Treatments', 'eye'], ['Fees & Payments', 'file'], ['Aftercare', 'heart']];
  var wrap = $('faq-panels'), input = $('faq-search'), clear = $('faq-clear'), count = $('faq-count'), empty = $('faq-empty');

  UI.render(wrap, cats.map(function (c, i) {
    return '<section data-panel="' + i + '" data-ui="card" data-reveal data-delay="' + ((i % 2) * 100) + '" class="bg-ice p-5 sm:p-6" aria-labelledby="fh' + i + '"><div class="mb-5 flex items-center gap-4"><span data-ui="icon-box" class="h-12 w-12 shrink-0"><span data-icon="' + c[1] + '" class="h-5 w-5"></span></span><div><h2 id="fh' + i + '" class="font-heading text-xl font-bold text-navy">' + c[0] + '</h2><p data-n class="text-sm"></p></div></div><div data-list></div></section>';
  }).join(''));

  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function mark(text, rx) { return rx ? text.replace(rx, '<mark class="rounded bg-cyan-100 px-0.5">$1</mark>') : text; }

  function update(q) {
    var term = q.trim().toLowerCase(), rx = term ? new RegExp('(' + esc(q.trim()) + ')', 'gi') : null, total = 0;
    cats.forEach(function (c, i) {
      var panel = wrap.querySelector('[data-panel="' + i + '"]');
      var items = F.filter(function (f) { return f.cat === c[0] && (!term || (f.q + ' ' + f.a).toLowerCase().indexOf(term) > -1); });
      total += items.length;
      panel.hidden = items.length === 0;
      panel.querySelector('[data-n]').textContent = items.length + (items.length === 1 ? ' question' : ' questions');
      UI.faq(panel.querySelector('[data-list]'), items.map(function (f) { return { q: mark(f.q, rx), a: mark(f.a, rx) }; }), { open: term && items.length ? 0 : -1 });
    });
    empty.hidden = total > 0; wrap.hidden = total === 0; clear.hidden = !term;
    count.textContent = term ? (total + (total === 1 ? ' question matches “' : ' questions match “') + q.trim() + '”') : 'Showing all ' + F.length + ' questions';
  }
  var timer;
  input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(function () { update(input.value); }, 200); });
  clear.addEventListener('click', function () { input.value = ''; update(''); input.focus(); });
  input.addEventListener('keydown', function (e) { if (e.key === 'Escape' && input.value) { input.value = ''; update(''); } });
  update('');

  var c = SITE.contact;
  [['help-call', c.phoneHref, c.phone], ['help-wa', c.whatsappHref, c.phone], ['help-mail', 'mailto:' + c.email, c.email]].forEach(function (x) {
    var a = $(x[0]); a.href = x[1]; a.querySelector('[data-t]').textContent = x[2];
  });
});
