/* FROZEN SHARED FILE — do not edit. Header, footer, design recipes, image system, carousels, marquees, card renderers. */
(function () {
  'use strict';
  var S = window.SITE, IMG = window.IMG || {};
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var uid = 0;

  /* ---------- Icons ---------- */
  var ICONS = {
    retina: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3.5"/>',
    glasses: '<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 14h4M3 14l1.5-6M21 14l-1.5-6"/>',
    'arrow-left': '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    calendar: '<rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M8 3v3M16 3v3M3 10h18"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3.5 7 8.5 6 8.5-6"/>',
    pin: '<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6L12 3Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/>',
    'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'arrow-up-right': '<path d="M7 17 17 7M8 7h9v9"/>',
    menu: '<path d="M4 8h16M4 16h10"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.7-3.5 3.2-5 6.5-5s5.8 1.5 6.5 5M16 5a3.5 3.5 0 0 1 0 7M18 15c2 .5 3.2 2 3.5 5"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="3"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    heart: '<path d="M12 20s-8-4.7-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.3 12 20 12 20Z"/>',
    sparkles: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/>',
    pulse: '<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>',
    leaf: '<path d="M5 19c0-8 5-14 14-14 0 9-6 14-14 14Z"/><path d="M5 19c3-4 6-7 10-9"/>',
    drop: '<path d="M12 3s6 6.2 6 10.5A6 6 0 0 1 6 13.5C6 9.2 12 3 12 3Z"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    quote: '<path d="M9 7H6a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v1a3 3 0 0 1-3 3M19 7h-3a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v1a3 3 0 0 1-3 3"/>',
    award: '<circle cx="12" cy="9" r="5.5"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
    home: '<path d="M4 11 12 4l8 7v9H4v-9Z"/><path d="M10 20v-5h4v5"/>',
    message: '<path d="M4 5h16v11H9l-5 4V5Z"/>',
    file: '<path d="M7 3h7l5 5v13H7V3Z"/><path d="M14 3v5h5"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v6h4v-6h3l1-4h-4V8Z"/>',
    linkedin: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5V16M8 8h.01M12 16v-3.2a2.3 2.3 0 0 1 4.6 0V16M12 10.5V16"/>',
    youtube: '<rect x="3" y="6" width="18" height="12" rx="4"/><path d="m10.5 9.5 4 2.5-4 2.5v-5Z"/>',
    instagram: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/><path d="M16.8 7.2h.01"/>'
  };
  function icon(name, cls) {
    return '<svg class="' + (cls || 'h-5 w-5') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  /* ---------- Class recipes (data-ui). Light by default; `dk:` applies inside navy sections ---------- */
  var FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan';
  var HL = '[&_h1]:text-navy [&_h2]:text-navy [&_h3]:text-navy [&_h4]:text-navy';
  var HD = '[&_h1]:text-white [&_h2]:text-white [&_h3]:text-white [&_h4]:text-white';
  var RECIPES = {
    'card': 'relative rounded-xl border border-line bg-white shadow-soft dk:border-white/10 dk:bg-white/[0.06] dk:shadow-none',
    'card-hover': 'transition duration-300 hover:-translate-y-1 hover:border-cyan hover:shadow-lift',
    'btn': 'inline-flex items-center justify-center gap-2 rounded-lg bg-cyan px-6 py-3.5 font-heading text-[15px] font-bold text-navy-900 shadow-cyan transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-600 hover:text-white ' + FOCUS,
    'btn-navy': 'inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-6 py-3.5 font-heading text-[15px] font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-navy-900 ' + FOCUS,
    'btn-outline': 'inline-flex items-center justify-center gap-2 rounded-lg border-2 border-navy px-6 py-3 font-heading text-[15px] font-bold text-navy transition duration-300 hover:bg-navy hover:text-white dk:border-white/60 dk:text-white dk:hover:bg-white dk:hover:text-navy ' + FOCUS,
    'eyebrow': "inline-flex items-center gap-3 font-heading text-[13px] font-bold uppercase tracking-[0.16em] text-cyan-700 before:grid before:h-6 before:w-6 before:place-items-center before:rounded-md before:bg-cyan before:text-base before:font-bold before:leading-none before:text-navy-900 before:content-['+'] after:h-px after:w-10 after:bg-current after:opacity-40 dk:text-cyan",
    'h1': 'font-heading text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.5rem]',
    'h2': 'font-heading text-3xl font-bold leading-tight sm:text-4xl',
    'h3': 'font-heading text-xl font-bold leading-snug',
    'lead': 'text-lg leading-relaxed text-copy dk:text-navy-100',
    'accent': 'text-cyan-600 dk:text-cyan',
    'input': 'w-full rounded-lg border border-line bg-white px-4 py-3.5 text-navy placeholder:text-copy/60 focus:border-cyan focus:outline-none focus:ring-4 focus:ring-cyan/20 dk:border-white/20 dk:bg-white/10 dk:text-white dk:placeholder:text-navy-100/60',
    'label': 'mb-1.5 block font-heading text-sm font-bold text-navy dk:text-white',
    'chip': 'inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700 dk:bg-white/10 dk:text-cyan',
    'icon-box': 'grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-navy text-cyan shadow-soft dk:bg-cyan dk:text-navy-900',
    'section': 'relative px-4 py-16 sm:px-8 sm:py-24',
    'section-white': 'bg-white text-copy ' + HL,
    'section-ice': 'bg-ice bg-plus-light text-copy ' + HL,
    'section-navy': 'dk bg-navy-gradient bg-plus-dark text-navy-100 ' + HD,
    'container': 'mx-auto w-full max-w-7xl',
    'page-hero': 'dk relative isolate bg-navy-gradient bg-plus-dark px-4 pb-24 pt-14 text-navy-100 sm:px-8 sm:pb-28 sm:pt-16 ' + HD
  };

  /* ---------- Helpers ---------- */
  function bdt(n) { return '\u09F3' + Number(n).toLocaleString('en-IN'); }
  function fmtDate(iso) { return new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); }
  function param(k) { return new URLSearchParams(window.location.search).get(k); }
  function initials(n) { return n.replace(/^(Dr\.|Md\.)\s*/i, '').split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase(); }
  function stars(n) { var s = ''; for (var i = 1; i <= 5; i++) s += '<span class="inline-block h-4 w-4 ' + (i <= n ? 'text-cyan' : 'text-navy/15 dk:text-white/20') + '"><svg viewBox="0 0 24 24" fill="currentColor" class="h-full w-full" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/></svg></span>'; return '<span class="inline-flex gap-0.5" role="img" aria-label="' + n + ' out of 5 stars">' + s + '</span>'; }
  function to12(h, m) { var ap = h >= 12 ? 'PM' : 'AM', hh = h % 12 || 12; return hh + ':' + (m < 10 ? '0' : '') + m + ' ' + ap; }
  function slots(ch) {
    var o = ch.open.split(':'), c = ch.close.split(':'), cur = +o[0] * 60 + +o[1], end = +c[0] * 60 + +c[1], out = [];
    for (; cur + ch.slot <= end; cur += ch.slot) out.push(to12(Math.floor(cur / 60), cur % 60));
    return out;
  }
  function nextDates(ch, n) {
    var out = [], d = new Date(), names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    for (var i = 0; i < 60 && out.length < (n || 6); i++) {
      if (ch.dayIdx.indexOf(d.getDay()) > -1) {
        var m = d.getMonth() + 1, dd = d.getDate();
        out.push({ iso: d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (dd < 10 ? '0' : '') + dd, day: names[d.getDay()], label: names[d.getDay()] + ', ' + dd + ' ' + mon[d.getMonth()] });
      }
      d.setDate(d.getDate() + 1);
    }
    return out;
  }
  function byKey(list, key) { return function (v) { for (var i = 0; i < list.length; i++) if (list[i][key] === v) return list[i]; return null; }; }

  function toast(msg, type) {
    var box = document.getElementById('toast-root');
    if (!box) { box = document.createElement('div'); box.id = 'toast-root'; box.className = 'fixed bottom-20 left-1/2 z-[90] flex w-[92%] max-w-sm -translate-x-1/2 flex-col gap-2 md:bottom-6 md:left-auto md:right-6 md:translate-x-0'; box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
    var t = document.createElement('div'), ok = type !== 'error';
    t.setAttribute('role', 'status');
    t.className = 'flex items-start gap-3 rounded-xl bg-navy-900 p-4 text-sm font-medium text-white shadow-lift motion-safe:animate-fade-up';
    t.innerHTML = '<span class="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ' + (ok ? 'bg-cyan text-navy-900' : 'bg-rose-400 text-navy-900') + '">' + icon(ok ? 'check' : 'x', 'h-4 w-4') + '</span><span>' + msg + '</span>';
    box.appendChild(t);
    setTimeout(function () { t.classList.add('opacity-0', 'transition', 'duration-500'); setTimeout(function () { t.remove(); }, 500); }, 3800);
  }

  /* ---------- Image system: <div data-img="slot-key"> is resolved from window.IMG ---------- */
  function resolveSrc(s, depth) {
    depth = depth || 0; if (!s || depth > 4) return '';
    if (s.indexOf('slot:') === 0) { var o = IMG[s.slice(5)]; return o ? resolveSrc(o.src, depth + 1) : ''; }
    if (s.indexOf('pexels:') === 0) { var id = s.slice(7); return 'https://images.pexels.com/photos/' + id + '/pexels-photo-' + id + '.jpeg?auto=compress&cs=tinysrgb&w=1400'; }
    if (s.indexOf('unsplash:') === 0) return 'https://images.unsplash.com/' + s.slice(9) + '?auto=format&fit=crop&w=1400&q=80';
    return s;
  }
  function tile(ic) {
    return '<div aria-hidden="true" class="absolute inset-0 grid place-items-center bg-navy-gradient"><div class="absolute inset-0 bg-plus-dark"></div><div class="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(0,196,223,0.35),transparent_55%)]"></div><span class="relative h-14 w-14 text-cyan">' + icon(ic || 'eye', 'h-full w-full') + '</span></div>';
  }
  function hydrateImg(el) {
    var key = el.dataset.img, m = IMG[key] || {}, src = resolveSrc(el.dataset.src || m.src), alt = el.dataset.alt !== undefined ? el.dataset.alt : (m.alt || '');
    if (getComputedStyle(el).position === 'static') el.classList.add('relative');
    el.classList.add('overflow-hidden');
    el.insertAdjacentHTML('afterbegin', tile(el.dataset.icon || m.icon));
    if (alt) { el.setAttribute('role', 'img'); el.setAttribute('aria-label', alt); } else el.setAttribute('aria-hidden', 'true');
    if (!src) return;
    var im = new Image(), fit = el.dataset.fit === 'contain' ? 'object-contain' : 'object-cover';
    im.alt = ''; im.decoding = 'async'; im.className = 'absolute inset-0 h-full w-full ' + fit + ' opacity-0 transition-opacity duration-700';
    im.style.objectPosition = el.dataset.pos || m.pos || 'center';
    if (el.hasAttribute('data-eager')) { im.loading = 'eager'; im.fetchPriority = 'high'; } else im.loading = 'lazy';
    im.onload = function () { im.classList.remove('opacity-0'); };
    im.onerror = function () { im.remove(); };
    im.src = src; el.appendChild(im);
  }

  /* ---------- Marquee, scroller, rotating words ---------- */
  function marquee(el, items, o) {
    o = o || {};
    var set = items.join('');
    el.classList.add('overflow-hidden');
    el.innerHTML = '<div class="flex w-max gap-6 ' + (o.reverse ? 'motion-safe:animate-marquee-rev' : 'motion-safe:animate-marquee') + ' hover:[animation-play-state:paused]">' + set + '<div class="contents" aria-hidden="true">' + set + '</div></div>';
    refresh(el);
  }
  function bindScroller(wrap) {
    var track = wrap.querySelector('[data-track]'); if (!track) return;
    var prev = wrap.querySelectorAll('[data-prev]'), next = wrap.querySelectorAll('[data-next]');
    function step() { return Math.max(track.clientWidth * 0.8, 280); }
    function upd() {
      var max = track.scrollWidth - track.clientWidth - 4;
      prev.forEach(function (b) { b.disabled = track.scrollLeft <= 4; b.classList.toggle('opacity-40', b.disabled); });
      next.forEach(function (b) { b.disabled = track.scrollLeft >= max; b.classList.toggle('opacity-40', b.disabled); });
    }
    prev.forEach(function (b) { b.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }); }); });
    next.forEach(function (b) { b.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }); }); });
    track.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
  }
  function bindRotate(el) {
    var words = el.dataset.rotate.split('|'), i = 0; el.textContent = words[0];
    if (reduce || words.length < 2) return;
    el.classList.add('inline-block', 'transition', 'duration-500');
    setInterval(function () {
      el.classList.add('opacity-0', '-translate-y-2');
      setTimeout(function () { i = (i + 1) % words.length; el.textContent = words[i]; el.classList.remove('opacity-0', '-translate-y-2'); }, 500);
    }, 2600);
  }

  /* ---------- Attribute processors ---------- */
  var HIDE = { up: 'opacity-0 translate-y-8', left: 'opacity-0 -translate-x-8', right: 'opacity-0 translate-x-8', zoom: 'opacity-0 scale-95', fade: 'opacity-0' };
  var rio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, kind = el.dataset.reveal in HIDE ? el.dataset.reveal : 'up';
      HIDE[kind].split(' ').forEach(function (c) { el.classList.remove(c); });
      rio.unobserve(el);
      setTimeout(function () { el.classList.remove('transition-all', 'duration-700', 'ease-out'); el.style.transitionDelay = ''; }, 1000 + (+el.dataset.delay || 0));
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }) : null;
  var cio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { cio.unobserve(e.target); runCount(e.target); } });
  }, { threshold: 0.4 }) : null;
  function runCount(el) {
    var to = parseFloat(el.dataset.count), suf = el.dataset.suffix || '', dec = +(el.dataset.decimals || 0), t0 = null;
    function step(ts) { if (!t0) t0 = ts; var p = Math.min((ts - t0) / 1500, 1), v = to * (1 - Math.pow(1 - p, 3)); el.textContent = v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf; if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  var BR = '<span aria-hidden="true" class="pointer-events-none absolute z-10 h-6 w-6 border-cyan ';
  function refresh(root) {
    root = root || document;
    var q = function (sel) { var l = Array.prototype.slice.call(root.querySelectorAll(sel)); if (root.matches && root.matches(sel)) l.unshift(root); return l; };
    q('[data-ui]:not([data-ui-done])').forEach(function (el) { el.dataset.uiDone = '1'; el.dataset.ui.split(/\s+/).forEach(function (k) { if (RECIPES[k]) RECIPES[k].split(' ').forEach(function (c) { el.classList.add(c); }); }); });
    q('[data-banner]:not([data-banner-done])').forEach(function (el) {
      el.dataset.bannerDone = '1';
      el.insertAdjacentHTML('afterbegin', '<div aria-hidden="true" class="absolute inset-x-0 bottom-0 -z-10 h-1.5 bg-cyan-gradient"></div><div class="pointer-events-none absolute inset-0 z-10 hidden lg:block"><div class="relative mx-auto h-full max-w-7xl px-8"><div data-focus class="absolute -bottom-10 right-8 top-12 w-[36%] overflow-hidden rounded-xl border-4 border-white shadow-lift"><div data-img="' + el.dataset.banner + '" data-eager class="h-full w-full"></div></div></div></div>');
    });
    q('[data-icon]:not([data-icon-done])').forEach(function (el) { el.dataset.iconDone = '1'; el.classList.add('inline-block', 'shrink-0'); el.innerHTML = icon(el.dataset.icon, 'h-full w-full'); });
    q('[data-img]:not([data-img-done])').forEach(function (el) { el.dataset.imgDone = '1'; hydrateImg(el); });
    q('[data-focus]:not([data-focus-done])').forEach(function (el) {
      el.dataset.focusDone = '1'; el.classList.add('relative');
      el.insertAdjacentHTML('beforeend', BR + 'left-3 top-3 border-l-[3px] border-t-[3px]"></span>' + BR + 'right-3 top-3 border-r-[3px] border-t-[3px]"></span>' + BR + 'bottom-3 left-3 border-b-[3px] border-l-[3px]"></span>' + BR + 'bottom-3 right-3 border-b-[3px] border-r-[3px]"></span>');
    });
    q('[data-count]:not([data-count-done])').forEach(function (el) { el.dataset.countDone = '1'; if (cio && !reduce) { el.textContent = '0' + (el.dataset.suffix || ''); cio.observe(el); } });
    q('[data-rotate]:not([data-rot-done])').forEach(function (el) { el.dataset.rotDone = '1'; bindRotate(el); });
    q('[data-scroller]:not([data-sc-done])').forEach(function (el) { el.dataset.scDone = '1'; bindScroller(el); });
    q('[data-reveal]:not([data-rv])').forEach(function (el) {
      el.dataset.rv = '1'; if (!rio || reduce) return;
      var kind = el.dataset.reveal in HIDE ? el.dataset.reveal : 'up';
      el.classList.add('transition-all', 'duration-700', 'ease-out'); HIDE[kind].split(' ').forEach(function (c) { el.classList.add(c); });
      if (el.dataset.delay) el.style.transitionDelay = el.dataset.delay + 'ms';
      rio.observe(el);
    });
  }
  function render(el, html) { el.innerHTML = html; refresh(el); return el; }

  /* ---------- Maps (chambers have no photos: an embedded map is their only media) ---------- */
  function map(c, cls) {
    return '<iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map of ' + c.name + ', ' + c.area + '" src="https://www.google.com/maps?q=' + encodeURIComponent(c.mapQuery) + '&output=embed" class="' + (cls || 'h-72 w-full border-0') + '"></iframe>';
  }
  function directions(c) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.address); }

  /* ---------- Card renderers (light cards; they adapt inside navy sections) ---------- */
  var arrow = function (c) { return '<span data-icon="arrow-right" class="h-4 w-4 ' + (c || '') + '"></span>'; };
  var card = {
    service: function (s) {
      var u = 'service-details.html?id=' + s.id;
      return '<article data-ui="card card-hover" data-reveal class="group flex h-full flex-col overflow-hidden"><a href="' + u + '" class="relative block overflow-hidden" aria-label="' + s.title + '"><div data-img="' + s.image + '" class="aspect-[4/3] w-full transition duration-700 group-hover:scale-105"></div><span class="absolute right-3 top-3 rounded-full bg-cyan px-3 py-1 font-heading text-xs font-bold text-navy-900 shadow-cyan">From ' + bdt(s.from) + '</span></a><div class="flex flex-1 flex-col px-6 pb-6"><span data-ui="icon-box" class="relative z-10 -mt-7 mb-4 shadow-lift"><span data-icon="' + s.icon + '" class="h-6 w-6"></span></span><h3 data-ui="h3">' + s.title + '</h3><p class="mt-2 flex-1 text-[15px] leading-relaxed">' + s.short + '</p><div class="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm dk:border-white/10"><span class="inline-flex items-center gap-1.5 text-copy dk:text-navy-100"><span data-icon="clock" class="h-4 w-4"></span>' + s.duration + '</span><a href="' + u + '" class="inline-flex items-center gap-1.5 font-heading font-bold text-cyan-700 dk:text-cyan">Details ' + arrow('transition group-hover:translate-x-1') + '</a></div></div></article>';
    },
    chamber: function (c) {
      var pills = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(function (d) { var on = c.days.indexOf(d) > -1; return '<span class="grid h-9 w-11 place-items-center rounded-md text-xs font-bold ' + (on ? 'bg-navy text-white dk:bg-cyan dk:text-navy-900' : 'bg-ice-2 text-copy/50 dk:bg-white/5 dk:text-white/30') + '">' + d + '</span>'; }).join('');
      return '<article data-ui="card card-hover" data-reveal class="flex h-full flex-col overflow-hidden">' + map(c, 'aspect-[16/10] w-full border-0') + '<div class="flex flex-1 flex-col p-6"><div class="mb-3 flex items-center justify-between gap-2"><span data-ui="chip">' + c.city + ' · ' + c.area + '</span><span class="font-heading text-sm font-bold text-navy dk:text-white">' + bdt(c.fee) + '</span></div><h3 data-ui="h3">' + c.name + '</h3><p class="mt-2 text-[15px] leading-relaxed">' + c.address + '</p><div class="mt-4 flex flex-wrap gap-1.5">' + pills + '</div><p class="mt-4 flex items-center gap-2 text-sm font-semibold"><span data-icon="clock" class="h-4 w-4 text-cyan-600 dk:text-cyan"></span>' + c.hoursLabel + '</p><a href="appointment.html?chamber=' + c.id + '" class="mt-auto inline-flex items-center gap-1.5 pt-5 font-heading text-sm font-bold text-cyan-700 dk:text-cyan">Book at this chamber ' + arrow() + '</a></div></article>';
    },
    blog: function (b) {
      var u = 'blog-details.html?slug=' + b.slug;
      return '<article data-ui="card card-hover" data-reveal class="group flex h-full flex-col overflow-hidden"><a href="' + u + '" class="block overflow-hidden" aria-label="' + b.title + '"><div data-img="' + b.image + '" class="aspect-[16/10] w-full transition duration-700 group-hover:scale-105"></div></a><div class="flex flex-1 flex-col p-6"><div class="mb-3 flex flex-wrap items-center gap-3 text-xs"><span data-ui="chip">' + b.category + '</span><span class="text-copy dk:text-navy-100">' + fmtDate(b.date) + '</span></div><h3 data-ui="h3" class="line-clamp-2"><a href="' + u + '">' + b.title + '</a></h3><p class="mt-2 line-clamp-3 flex-1 text-[15px] leading-relaxed">' + b.excerpt + '</p><div class="mt-4 flex items-center justify-between border-t border-line pt-4 text-xs dk:border-white/10"><span>By ' + S.doctor.short + '</span><span>' + b.readMin + ' min read</span></div></div></article>';
    },
    testimonial: function (t) {
      return '<figure data-ui="card card-hover" data-reveal class="flex h-full flex-col p-7"><div class="mb-5 flex items-center justify-between"><span class="grid h-12 w-12 place-items-center rounded-full bg-navy text-cyan dk:bg-cyan dk:text-navy-900"><span data-icon="quote" class="h-6 w-6"></span></span>' + stars(t.rating) + '</div><blockquote class="flex-1 text-[16px] leading-relaxed">' + t.text + '</blockquote><figcaption class="mt-6 flex items-center gap-3 border-t border-line pt-5 dk:border-white/10"><span class="grid h-11 w-11 place-items-center rounded-full bg-cyan-50 font-heading text-sm font-bold text-cyan-700 dk:bg-white/10 dk:text-cyan">' + initials(t.name) + '</span><span class="leading-tight"><span class="block font-heading font-bold text-navy dk:text-white">' + t.name + '</span><span class="block text-xs">' + t.role + '</span></span></figcaption></figure>';
    }
  };

  function faq(el, list, o) {
    o = o || {}; var k = ++uid, open = typeof o.open === 'number' ? o.open : -1;
    el.classList.add('space-y-3');
    el.innerHTML = list.map(function (f, i) {
      var on = i === open;
      return '<div data-ui="card" data-reveal data-faq class="overflow-hidden transition duration-300 ' + (on ? 'border-cyan' : '') + '"><h3><button type="button" data-acc-btn aria-expanded="' + on + '" aria-controls="faq' + k + '-' + i + '" class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-bold text-navy dk:text-white sm:text-[17px] ' + FOCUS + '"><span>' + f.q + '</span><span data-plus class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cyan-50 text-cyan-700 transition duration-300 dk:bg-white/10 dk:text-cyan ' + (on ? 'rotate-45 bg-cyan text-navy-900' : '') + '"><span data-icon="plus" class="h-4 w-4"></span></span></button></h3><div id="faq' + k + '-' + i + '" role="region" class="grid transition-[grid-template-rows] duration-300 ' + (on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]') + '"><div class="overflow-hidden"><p class="px-5 pb-5 text-[15px] leading-relaxed">' + f.a + '</p></div></div></div>';
    }).join('');
    refresh(el);
    if (!el.dataset.accBound) {
      el.dataset.accBound = '1';
      el.addEventListener('click', function (e) {
        var b = e.target.closest('[data-acc-btn]'); if (!b) return;
        var p = document.getElementById(b.getAttribute('aria-controls')), isOpen = b.getAttribute('aria-expanded') === 'true', pl = b.querySelector('[data-plus]');
        b.setAttribute('aria-expanded', String(!isOpen));
        p.classList.toggle('grid-rows-[1fr]', !isOpen); p.classList.toggle('grid-rows-[0fr]', isOpen);
        pl.classList.toggle('rotate-45', !isOpen); pl.classList.toggle('bg-cyan', !isOpen); pl.classList.toggle('text-navy-900', !isOpen);
        b.closest('[data-faq]').classList.toggle('border-cyan', !isOpen);
      });
    }
  }

  /* ---------- Layout ---------- */
  var NAV = [['Home', 'index.html', 'home'], ['About', 'about.html', 'about'], ['Services', 'services.html', 'services'], ['Chambers', 'chambers.html', 'chambers'], ['Contact', 'contact.html', 'contact']];
  function buildHeader(page) {
    var cur = page === 'service-details' ? 'services' : page, c = S.contact;
    var links = NAV.map(function (n) { var on = n[2] === cur; return '<a href="' + n[1] + '" ' + (on ? 'aria-current="page"' : '') + ' class="relative px-4 py-2 font-heading text-[15px] font-bold transition ' + (on ? 'text-cyan' : 'text-white/90 hover:text-cyan') + '">' + n[0] + '<span class="absolute inset-x-4 -bottom-1 h-0.5 rounded bg-cyan transition duration-300 ' + (on ? 'scale-x-100' : 'scale-x-0') + '"></span></a>'; }).join('');
    var dl = NAV.map(function (n) { var on = n[2] === cur; return '<a href="' + n[1] + '" class="flex items-center justify-between border-b border-line py-4 font-heading text-lg font-bold ' + (on ? 'text-cyan-700' : 'text-navy') + '">' + n[0] + icon('arrow-right', 'h-5 w-5') + '</a>'; }).join('');
    return '<header id="site-header" class="sticky top-0 z-50 bg-navy transition-shadow duration-300"><div class="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-8"><a href="index.html" class="flex items-center gap-3" aria-label="' + S.brand.short + ', home"><span class="grid h-11 w-11 place-items-center rounded-xl bg-cyan text-navy-900">' + icon('eye', 'h-6 w-6') + '</span><span class="leading-none"><span class="block font-heading text-2xl font-bold text-white">' + S.brand.short + '</span><span class="mt-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan">Eye &amp; Vision Clinic</span></span></a><nav class="hidden items-center gap-1 lg:flex" aria-label="Primary">' + links + '</nav><div class="flex items-center gap-3"><a href="' + c.phoneHref + '" class="hidden items-center gap-2 font-heading text-sm font-bold text-white xl:inline-flex"><span class="grid h-9 w-9 place-items-center rounded-full border border-white/25 text-cyan">' + icon('phone', 'h-4 w-4') + '</span>' + c.phone + '</a><a href="sign-in.html" class="hidden px-2 py-2 font-heading text-sm font-bold text-white/90 transition hover:text-cyan md:inline-flex">Sign in</a><a href="appointment.html" class="hidden items-center gap-2 rounded-lg bg-cyan px-5 py-3 font-heading text-sm font-bold text-navy-900 shadow-cyan transition hover:bg-white sm:inline-flex">Appointment ' + icon('arrow-right', 'h-4 w-4') + '</a><button id="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Open menu" class="grid h-11 w-11 place-items-center rounded-lg border border-white/25 text-white lg:hidden">' + icon('menu', 'h-5 w-5') + '</button></div></div></header><div id="drawer-overlay" aria-hidden="true" class="invisible fixed inset-0 z-[60] bg-navy-900/60 opacity-0 transition duration-300"></div><aside id="mobile-drawer" aria-hidden="true" aria-label="Menu" class="invisible fixed inset-y-0 right-0 z-[70] flex w-[86%] max-w-sm translate-x-full flex-col overflow-y-auto bg-white p-6 shadow-lift transition duration-300"><div class="mb-4 flex items-center justify-between"><span class="font-heading text-2xl font-bold text-navy">' + S.brand.short + '</span><button id="nav-close" type="button" aria-label="Close menu" class="grid h-11 w-11 place-items-center rounded-lg border border-line text-navy">' + icon('x', 'h-5 w-5') + '</button></div><nav aria-label="Mobile">' + dl + '</nav><div class="mt-6 grid gap-3"><a href="appointment.html" class="inline-flex items-center justify-center rounded-lg bg-cyan px-6 py-4 font-heading font-bold text-navy-900">Book Appointment</a><a href="sign-in.html" class="inline-flex items-center justify-center rounded-lg border-2 border-navy px-6 py-3.5 font-heading font-bold text-navy">Sign in</a></div><p class="mt-6 text-sm text-copy">' + c.phone + '<br>' + c.email + '<br>' + c.hours + '</p></aside><nav aria-label="Quick actions" class="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-white/10 bg-navy-900 md:hidden"><a href="' + c.phoneHref + '" class="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-white">' + icon('phone', 'h-5 w-5 text-cyan') + 'Call</a><a href="' + c.whatsappHref + '" class="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-white">' + icon('message', 'h-5 w-5 text-cyan') + 'WhatsApp</a><a href="appointment.html" class="flex flex-col items-center gap-1 bg-cyan py-2.5 text-[11px] font-bold text-navy-900">' + icon('calendar', 'h-5 w-5') + 'Book</a></nav>';
  }
  function buildFooter() {
    var d = S.doctor, c = S.contact;
    var col = function (t, items) { return '<div><h3 class="mb-5 font-heading text-base font-bold text-white">' + t + '</h3><ul class="space-y-3">' + items + '</ul></div>'; };
    var ex = [['Services', 'services.html'], ['Chambers', 'chambers.html'], ['Blog', 'blog.html'], ['Testimonials', 'testimonials.html'], ['FAQs', 'faqs.html'], ['Contact', 'contact.html']].map(function (l) { return '<li><a class="transition hover:text-cyan" href="' + l[1] + '">' + l[0] + '</a></li>'; }).join('');
    var svc = S.services.map(function (s) { return '<li><a class="transition hover:text-cyan" href="service-details.html?id=' + s.id + '">' + s.title + '</a></li>'; }).join('');
    var ch = S.chambers.map(function (x) { return '<div class="rounded-xl border border-white/10 bg-white/[0.06] p-5"><p class="flex items-center gap-2 font-heading font-bold text-white">' + icon('pin', 'h-4 w-4 text-cyan') + x.city + ' · ' + x.area + '</p><p class="mt-2 text-sm">' + x.days.join(', ') + '</p><p class="text-sm font-semibold text-cyan">' + x.hoursLabel + '</p></div>'; }).join('');
    var soc = S.social.map(function (s) { return '<a href="' + s.href + '" target="_blank" rel="noopener" aria-label="' + s.name + '" class="grid h-10 w-10 place-items-center rounded-lg border border-white/15 text-white transition hover:border-cyan hover:bg-cyan hover:text-navy-900">' + icon(s.icon, 'h-4 w-4') + '</a>'; }).join('');
    return '<footer class="dk bg-navy-900 bg-plus-dark text-sm text-navy-100"><div class="bg-cyan"><div class="mx-auto flex max-w-7xl flex-col items-start gap-2 px-4 py-4 text-navy-900 sm:px-8 md:flex-row md:items-center md:justify-between"><p class="flex items-center gap-2 font-heading font-bold">' + icon('shield', 'h-5 w-5') + 'Eye emergency?</p><p class="text-[15px] font-medium">' + c.emergency + '</p></div></div><div class="mx-auto max-w-7xl px-4 pt-16 sm:px-8"><div class="grid gap-4 pb-14 md:grid-cols-3">' + ch + '</div><div class="grid gap-12 border-t border-white/10 py-14 sm:grid-cols-2 lg:grid-cols-4"><div><a href="index.html" class="flex items-center gap-3"><span class="grid h-11 w-11 place-items-center rounded-xl bg-cyan text-navy-900">' + icon('eye', 'h-6 w-6') + '</span><span class="font-heading text-2xl font-bold text-white">' + S.brand.short + '</span></a><p class="mt-5 leading-relaxed">' + d.name + ', ' + d.title + '. Clear explanations and careful treatment for every age.</p><div class="mt-6 flex gap-2">' + soc + '</div></div>' + col('Explore', ex) + col('Services', svc) + col('Contact', '<li class="flex gap-2">' + icon('phone', 'h-4 w-4 shrink-0 translate-y-0.5 text-cyan') + '<a class="hover:text-cyan" href="' + c.phoneHref + '">' + c.phone + '</a></li><li class="flex gap-2">' + icon('mail', 'h-4 w-4 shrink-0 translate-y-0.5 text-cyan') + '<a class="break-all hover:text-cyan" href="mailto:' + c.email + '">' + c.email + '</a></li><li class="flex gap-2">' + icon('clock', 'h-4 w-4 shrink-0 translate-y-0.5 text-cyan') + c.hours + '</li>') + '</div><div class="flex flex-col items-start justify-between gap-3 border-t border-white/10 py-6 text-xs sm:flex-row sm:items-center"><p>&copy; <span data-year></span> ' + d.name + ' · BMDC Reg. No. ' + d.bmdc + '</p><nav aria-label="Legal" class="flex gap-6"><a class="hover:text-cyan" href="terms.html">Terms &amp; Conditions</a><a class="hover:text-cyan" href="privacy.html">Privacy Policy</a></nav></div></div></footer>';
  }

  function init() {
    var page = document.body.dataset.page || '';
    ['bg-white', 'text-copy', 'font-body', 'antialiased', 'overflow-x-hidden', 'pb-16', 'md:pb-0'].forEach(function (c) { document.body.classList.add(c); });
    var h = document.getElementById('app-header'); if (h) h.outerHTML = buildHeader(page);
    var f = document.getElementById('app-footer'); if (f) f.outerHTML = buildFooter();
    var main = document.getElementById('main'); if (main) main.setAttribute('tabindex', '-1');
    var skip = document.createElement('a'); skip.href = '#main'; skip.textContent = 'Skip to content';
    skip.className = 'sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-cyan focus:px-4 focus:py-2 focus:font-bold focus:text-navy-900';
    document.body.prepend(skip);

    var bar = document.createElement('div'); bar.setAttribute('aria-hidden', 'true'); bar.className = 'fixed inset-x-0 top-0 z-[95] h-[3px] origin-left bg-cyan'; bar.style.transform = 'scaleX(0)'; document.body.appendChild(bar);
    var top = document.createElement('button'); top.type = 'button'; top.setAttribute('aria-label', 'Back to top');
    top.className = 'pointer-events-none fixed bottom-20 right-4 z-30 grid h-12 w-12 translate-y-4 place-items-center rounded-xl bg-navy text-cyan opacity-0 shadow-lift transition duration-300 hover:bg-cyan hover:text-navy-900 md:bottom-6 md:right-6';
    top.innerHTML = '<span class="-rotate-90">' + icon('arrow-right', 'h-5 w-5') + '</span>'; document.body.appendChild(top);
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

    var hd = document.getElementById('site-header'), tk = false;
    function onScroll() {
      var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
      if (hd) { hd.classList.toggle('shadow-lift', y > 20); hd.classList.toggle('bg-navy-900', y > 20); hd.classList.toggle('bg-navy', y <= 20); }
      var show = y > 700; ['opacity-100', 'translate-y-0', 'pointer-events-auto'].forEach(function (c) { top.classList.toggle(c, show); }); ['opacity-0', 'translate-y-4', 'pointer-events-none'].forEach(function (c) { top.classList.toggle(c, !show); });
      tk = false;
    }
    window.addEventListener('scroll', function () { if (!tk) { tk = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();

    var tg = document.getElementById('nav-toggle'), cl = document.getElementById('nav-close'), dr = document.getElementById('mobile-drawer'), ov = document.getElementById('drawer-overlay');
    function setMenu(open) {
      if (!dr) return;
      dr.classList.toggle('translate-x-full', !open); dr.classList.toggle('invisible', !open); dr.setAttribute('aria-hidden', String(!open));
      ov.classList.toggle('invisible', !open); ov.classList.toggle('opacity-0', !open);
      tg.setAttribute('aria-expanded', String(open)); document.documentElement.classList.toggle('overflow-hidden', open);
      if (open) cl.focus(); else tg.focus();
    }
    if (tg) tg.addEventListener('click', function () { setMenu(true); });
    if (cl) cl.addEventListener('click', function () { setMenu(false); });
    if (ov) ov.addEventListener('click', function () { setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && dr && !dr.classList.contains('invisible')) setMenu(false); });

    document.querySelectorAll('[data-year]').forEach(function (e) { e.textContent = new Date().getFullYear(); });
    if (!reduce) document.body.classList.add('motion-safe:animate-fade-in');
    refresh(document);
  }

  window.UI = {
    icon: icon, refresh: refresh, render: render, toast: toast, faq: faq, card: card, marquee: marquee, map: map, directions: directions,
    bdt: bdt, fmtDate: fmtDate, param: param, initials: initials, stars: stars, slots: slots, nextDates: nextDates, recipes: RECIPES,
    get: { service: byKey(S.services, 'id'), blog: byKey(S.blogs, 'slug'), chamber: byKey(S.chambers, 'id') }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
