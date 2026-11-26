document.addEventListener('DOMContentLoaded', function () {
  var S = SITE, K = S.contact;
  var $ = function (id) { return document.getElementById(id); };

  // Tiles
  var tiles = [
    ['phone', 'Call us', K.phone, K.phoneHref, 'Call now', ''],
    ['message', 'WhatsApp', K.phone, K.whatsappHref, 'Chat on WhatsApp', ' target="_blank" rel="noopener"'],
    ['mail', 'Email', K.email, 'mailto:' + K.email, 'Send an email', ''],
    ['clock', 'Hours', K.hours, 'chambers.html', 'See chamber days', '']
  ];
  UI.render($('contact-tiles'), tiles.map(function (t, i) {
    return '<div data-ui="card card-hover" data-reveal data-delay="' + (i * 100) + '" class="flex flex-col p-5">' +
      '<span data-ui="icon-box"><span data-icon="' + t[0] + '" class="h-6 w-6"></span></span>' +
      '<p class="mt-4 text-sm font-semibold uppercase tracking-wide opacity-80">' + t[1] + '</p>' +
      '<p class="mt-1 break-words font-heading text-lg font-bold text-navy">' + t[2] + '</p>' +
      '<a href="' + t[3] + '"' + t[5] + ' class="mt-auto inline-flex min-h-[44px] items-center gap-1.5 pt-2 font-heading text-sm font-bold text-cyan-700">' + t[4] + ' <span data-icon="arrow-right" class="h-4 w-4"></span></a></div>';
  }).join(''));

  // Emergency + social
  $('emergency').textContent = K.emergency;
  UI.render($('social'), S.social.map(function (s) {
    return '<a href="' + s.href + '" target="_blank" rel="noopener" aria-label="' + s.name + '" class="grid h-11 w-11 place-items-center rounded-lg bg-navy text-white transition hover:bg-cyan hover:text-navy-900"><span data-icon="' + s.icon + '" class="h-5 w-5"></span></a>';
  }).join(''));

  // Chamber cards
  UI.render($('chamber-cards'), S.chambers.map(UI.card.chamber).join(''));

  // Chamber select
  var sel = $('c-chamber');
  sel.innerHTML = '<option value="">No preference</option>' + S.chambers.map(function (c) { return '<option value="' + c.id + '">' + c.city + ' · ' + c.area + '</option>'; }).join('');
  var pre = UI.param('chamber');
  if (pre) sel.value = pre;

  // Counter
  var msg = $('c-message'), count = $('c-count');
  msg.addEventListener('input', function () { count.textContent = msg.value.length + ' / 500'; });

  // Validation
  var PHONE = /^(?:\+?88)?01[3-9]\d{8}$/;
  var form = $('contact-form');
  var rules = {
    'c-name': function (v) { return v.trim().length < 2 ? 'Please enter your full name.' : ''; },
    'c-phone': function (v) { return PHONE.test(v.replace(/[\s-]/g, '')) ? '' : 'Enter a valid Bangladesh mobile number, e.g. 01712-345678.'; },
    'c-email': function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter a valid email address.'; },
    'c-subject': function (v) { return v ? '' : 'Please choose a subject.'; },
    'c-message': function (v) { return v.trim().length < 10 ? 'Please write at least 10 characters.' : ''; }
  };
  function setErr(id, text) {
    var f = $(id), e = $('e-' + id.replace('c-', ''));
    if (!f || !e) return;
    e.textContent = text; e.classList.toggle('hidden', !text);
    if (f.type === 'checkbox') return;
    f.setAttribute('aria-invalid', text ? 'true' : 'false');
    f.classList.toggle('!border-rose-500', !!text);
  }
  Object.keys(rules).forEach(function (id) {
    var f = $(id);
    f.addEventListener('blur', function () { setErr(id, rules[id](f.value)); });
    f.addEventListener('input', function () { if (f.getAttribute('aria-invalid') === 'true') setErr(id, rules[id](f.value)); });
    f.addEventListener('change', function () { if (f.getAttribute('aria-invalid') === 'true') setErr(id, rules[id](f.value)); });
  });
  $('c-consent').addEventListener('change', function () { setErr('c-consent', this.checked ? '' : 'Please give your consent so we can reply.'); });

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var first = null;
    Object.keys(rules).forEach(function (id) {
      var m = rules[id]($(id).value); setErr(id, m);
      if (m && !first) first = $(id);
    });
    var cb = $('c-consent');
    if (!cb.checked) { setErr('c-consent', 'Please give your consent so we can reply.'); if (!first) first = cb; }
    if (first) { first.focus(); return; }
    $('ok-name').textContent = $('c-name').value.trim().split(/\s+/)[0];
    $('form-wrap').classList.add('hidden');
    var ok = $('form-success');
    ok.classList.remove('hidden');
    ok.classList.add('motion-safe:animate-fade-up');
    ok.focus();
    UI.toast('Message sent. We will reply within one working day.', 'success');
  });

  $('again').addEventListener('click', function () {
    form.reset(); count.textContent = '0 / 500';
    Object.keys(rules).forEach(function (id) { setErr(id, ''); });
    setErr('c-consent', '');
    $('form-success').classList.add('hidden');
    $('form-wrap').classList.remove('hidden');
    $('c-name').focus();
  });
});
