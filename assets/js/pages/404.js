document.addEventListener('DOMContentLoaded', function () {
  var num = document.getElementById('num'), range = document.getElementById('focus'),
      head = document.getElementById('headline'), val = document.getElementById('focus-val'),
      actions = document.getElementById('found-actions'), skip = document.getElementById('skip'),
      tools = document.getElementById('focus-tools');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var raf = null, found = false;

  function set(v) {
    v = Math.max(0, Math.min(100, Math.round(v)));
    range.value = v;
    range.setAttribute('aria-valuetext', 'Focus ' + v + '%');
    val.textContent = v + '%';
    num.style.filter = 'blur(' + (14 * (100 - v) / 100).toFixed(1) + 'px)';
    var now = v >= 95;
    if (now !== found) {
      found = now;
      head.textContent = now ? 'Page not found' : 'Adjust the focus to find your page';
      actions.classList.toggle('opacity-0', !now);
      actions.classList.toggle('pointer-events-none', !now);
      if (now) actions.removeAttribute('inert'); else actions.setAttribute('inert', '');
      tools.classList.toggle('opacity-40', now);
    }
  }
  function stopAuto() { if (raf) { cancelAnimationFrame(raf); raf = null; } }

  range.addEventListener('input', function () { stopAuto(); set(+range.value); });
  range.addEventListener('pointerdown', stopAuto);
  range.addEventListener('keydown', stopAuto);
  skip.addEventListener('click', function () { stopAuto(); set(100); actions.querySelector('a').focus(); });

  if (reduce) { set(100); return; }
  set(0);
  var start = null, from = 0;
  function tick(t) {
    if (start === null) start = t;
    var p = Math.min((t - start) / 4000, 1);
    set(from + (100 - from) * (1 - Math.pow(1 - p, 2)));
    raf = p < 1 ? requestAnimationFrame(tick) : null;
  }
  raf = requestAnimationFrame(tick);
});
