document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('ap-form');
  if (!form || !window.SITE) return;
  var $ = function (id) { return document.getElementById(id); };
  var PHONE_RE = /^(?:\+?88)?01[3-9]\d{8}$/;
  var CH = SITE.chambers;
  var state = { chamber: null, date: null, slot: null };

  // Contact rows
  $('ap-phone').textContent = SITE.contact.phone;
  $('ap-phone').href = SITE.contact.phoneHref;
  $('ap-mail').textContent = SITE.contact.email;
  $('ap-mail').href = 'mailto:' + SITE.contact.email;
  $('ap-hours').textContent = SITE.contact.hours;

  // Services select
  $('ap-service').innerHTML = '<option value="">General consultation</option>' + SITE.services.map(function (s) {
    return '<option value="' + s.id + '">' + s.title + '</option>';
  }).join('');

  // Chamber radio cards
  var radioCls = 'flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-white p-4 transition hover:border-cyan peer-checked:border-cyan peer-checked:bg-cyan-50 peer-checked:shadow-soft peer-focus-visible:ring-2 peer-focus-visible:ring-cyan';
  UI.render($('ap-chambers'), CH.map(function (c) {
    return '<label class="relative block"><input type="radio" name="chamber" value="' + c.id + '" class="peer sr-only">' +
      '<span class="' + radioCls + '">' +
        '<span data-ui="icon-box" class="inline-flex h-11 w-11 shrink-0 items-center justify-center">' + UI.icon('pin', 'h-5 w-5 text-cyan') + '</span>' +
        '<span class="min-w-0 flex-1"><span class="block font-heading font-semibold text-navy">' + c.city + ' · ' + c.area + '</span>' +
        '<span class="block text-sm text-copy">' + c.days.join(', ') + ' · ' + c.hoursLabel + '</span></span>' +
        '<span class="shrink-0 text-right font-heading font-bold text-navy">' + UI.bdt(c.fee) + '</span>' +
      '</span></label>';
  }).join(''));

  function chamber() { return CH.filter(function (c) { return c.id === state.chamber; })[0] || null; }
  function visitFee() {
    var c = chamber(); if (!c) return null;
    return form.vtype.value === 'Follow-up' ? c.followUp : c.fee;
  }
  function hash(str) { var h = 0; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0; return h; }

  var dateCls = 'min-h-[44px] rounded-lg border border-line bg-white px-4 py-2 text-sm font-medium text-navy transition hover:border-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan aria-checked:border-cyan aria-checked:bg-navy aria-checked:text-white';

  function renderDates(prefDate) {
    var c = chamber(), box = $('ap-dates');
    if (!c) { box.innerHTML = '<p class="text-sm text-copy">Choose a chamber to see available days.</p>'; return; }
    var ds = UI.nextDates(c, 6);
    if (prefDate && !ds.some(function (d) { return d.iso === prefDate; })) state.date = null;
    box.innerHTML = ds.map(function (d) {
      return '<button type="button" role="radio" aria-checked="false" data-iso="' + d.iso + '" data-label="' + d.label + '" class="' + dateCls + '">' + d.label + '</button>';
    }).join('');
    Array.prototype.forEach.call(box.querySelectorAll('button'), function (b) {
      b.addEventListener('click', function () { selectDate(b.getAttribute('data-iso')); });
    });
    if (prefDate) selectDate(prefDate, true); else renderSlots();
  }
  function selectDate(iso, quiet) {
    state.date = iso; state.slot = null;
    Array.prototype.forEach.call($('ap-dates').querySelectorAll('button'), function (b) {
      b.setAttribute('aria-checked', b.getAttribute('data-iso') === iso ? 'true' : 'false');
    });
    setErr('ap-date-err', null);
    renderSlots(); strip();
  }
  function renderSlots() {
    var c = chamber(), box = $('ap-slots');
    if (!c || !state.date) { box.innerHTML = '<p class="col-span-full text-sm text-copy">Pick a date to see available times.</p>'; return; }
    box.innerHTML = UI.slots(c).map(function (t) {
      var booked = hash(c.id + state.date + t) % 4 === 0;
      return '<button type="button" role="radio" aria-checked="false" data-slot="' + t + '"' + (booked ? ' disabled aria-label="' + t + ', booked"' : '') +
        ' class="min-h-[44px] rounded-lg border px-2 py-2 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan ' +
        (booked ? 'cursor-not-allowed border-line bg-ice text-copy/60 line-through' : 'border-line bg-white text-navy hover:border-cyan aria-checked:border-cyan aria-checked:bg-navy aria-checked:text-white') + '">' + t + '</button>';
    }).join('');
    Array.prototype.forEach.call(box.querySelectorAll('button:not([disabled])'), function (b) {
      b.addEventListener('click', function () {
        state.slot = b.getAttribute('data-slot');
        Array.prototype.forEach.call(box.querySelectorAll('button'), function (x) { x.setAttribute('aria-checked', x === b ? 'true' : 'false'); });
        setErr('ap-slot-err', null); strip();
      });
    });
  }
  function dateLabel() {
    var b = $('ap-dates').querySelector('[data-iso="' + state.date + '"]');
    return b ? b.getAttribute('data-label') : '';
  }
  function strip() {
    var c = chamber(), p = [];
    if (c) p.push(c.city + ' · ' + c.area); else { $('ap-strip').textContent = 'Select a chamber'; return; }
    if (state.date) p.push(dateLabel());
    if (state.slot) p.push(state.slot);
    p.push(UI.bdt(visitFee()));
    $('ap-strip').textContent = p.join(' · ');
  }
  function setChamber(id, pref) {
    state.chamber = id; state.slot = null;
    var r = form.querySelector('input[name=chamber][value="' + id + '"]'); if (r) r.checked = true;
    state.date = null;
    renderDates(pref); strip();
  }
  Array.prototype.forEach.call(form.querySelectorAll('input[name=chamber]'), function (r) {
    r.addEventListener('change', function () { setErr('ap-chamber-err', null); setChamber(r.value); });
  });
  Array.prototype.forEach.call(form.querySelectorAll('input[name=vtype]'), function (r) { r.addEventListener('change', strip); });

  // Errors
  function setErr(id, msg, inputId) {
    var el = $(id); if (!el) return;
    var inp = inputId ? $(inputId) : null;
    if (msg) { el.textContent = msg; el.classList.remove('hidden'); if (inp) inp.setAttribute('aria-invalid', 'true'); }
    else { el.textContent = ''; el.classList.add('hidden'); if (inp) inp.removeAttribute('aria-invalid'); }
  }
  ['ap-name', 'ap-phone-in', 'ap-email', 'ap-age'].forEach(function (id) {
    $(id).addEventListener('input', function () { $(id).removeAttribute('aria-invalid'); var e = $(id === 'ap-phone-in' ? 'ap-phone-err' : id + '-err'); if (e) e.classList.add('hidden'); });
  });
  $('ap-reason').addEventListener('input', function () { $('ap-count').textContent = $('ap-reason').value.length + ' / 300'; });

  // Prefill
  var pc = UI.param('chamber'), ps = UI.param('service'), pd = UI.param('date');
  if (UI.param('name')) $('ap-name').value = UI.param('name');
  if (UI.param('phone')) $('ap-phone-in').value = UI.param('phone');
  if (ps && UI.get.service(ps)) $('ap-service').value = ps;
  if (pc && UI.get.chamber(pc)) setChamber(pc, pd); else renderDates();
  renderSlots();

  // Validate
  var chErr = document.createElement('p');
  chErr.id = 'ap-chamber-err'; chErr.setAttribute('role', 'alert'); chErr.className = 'mt-1 hidden text-sm font-medium text-red-700';
  $('ap-chambers').insertAdjacentElement('afterend', chErr);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var first = null;
    function bad(id, msg, inputId, focusEl) { setErr(id, msg, inputId); if (!first) first = focusEl || $(inputId); }
    if (!state.chamber) bad('ap-chamber-err', 'Please choose a chamber.', null, form.querySelector('input[name=chamber]'));
    if (!state.date) bad('ap-date-err', 'Please choose a date.', null, $('ap-dates').querySelector('button') || $('ap-dates'));
    if (!state.slot) bad('ap-slot-err', 'Please choose an available time.', null, $('ap-slots').querySelector('button:not([disabled])') || $('ap-slots'));
    var name = $('ap-name').value.trim();
    if (name.length < 3) bad('ap-name-err', 'Enter your full name.', 'ap-name');
    var ph = $('ap-phone-in').value.replace(/[\s-]/g, '');
    if (!PHONE_RE.test(ph)) bad('ap-phone-err', 'Enter a valid Bangladesh mobile number, e.g. 01712345678.', 'ap-phone-in');
    var em = $('ap-email').value.trim();
    if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) bad('ap-email-err', 'Enter a valid email address.', 'ap-email');
    var age = $('ap-age').value;
    if (age === '' || +age < 0 || +age > 120) bad('ap-age-err', 'Enter an age between 0 and 120.', 'ap-age');
    if (!form.gender.value) bad('ap-gender-err', 'Please select a gender.', null, form.querySelector('input[name=gender]'));
    else setErr('ap-gender-err', null);
    if (!$('ap-terms').checked) bad('ap-terms-err', 'Please accept the terms to continue.', 'ap-terms');
    else setErr('ap-terms-err', null, 'ap-terms');
    if (em === '' || !first) setErr('ap-email-err', first && em ? $('ap-email-err').textContent : null, 'ap-email');
    if (first) { first.focus(); if (first.scrollIntoView) first.scrollIntoView({ block: 'center', behavior: 'smooth' }); UI.toast('Please fix the highlighted fields.', 'error'); return; }
    success(name, ph);
  });

  function success(name, ph) {
    var c = chamber(), svcId = $('ap-service').value;
    var svc = svcId ? UI.get.service(svcId).title : 'General consultation';
    var d = new Date(); var p2 = function (n) { return (n < 10 ? '0' : '') + n; };
    var ref = 'NAY-' + String(d.getFullYear()).slice(2) + p2(d.getMonth() + 1) + p2(d.getDate()) + '-' + (1000 + Math.floor(Math.random() * 9000));
    var when = dateLabel() + ' · ' + state.slot;
    var items = ['Previous prescriptions and eye reports', 'Your current glasses or contact lenses', 'Diabetes and blood pressure reports, if any', 'A companion if you may have dilating drops'];
    var rows = [['Patient', name], ['Mobile', ph], ['Service', svc], ['Visit type', form.vtype.value], ['Chamber', c.name + ', ' + c.address], ['When', when], ['Fee', UI.bdt(visitFee())]];
    UI.render($('ap-success'),
      '<span class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cyan-50"><span class="flex h-14 w-14 items-center justify-center rounded-full bg-cyan motion-safe:animate-pulse-ring">' + UI.icon('check', 'h-8 w-8 text-navy-900') + '</span></span>' +
      '<h2 data-ui="h2" class="mt-5">Request received</h2>' +
      '<p class="mt-2 text-copy">Thank you, ' + name.split(' ')[0] + '. We will call you to confirm.</p>' +
      '<p class="mx-auto mt-4 inline-block rounded-lg bg-ice px-4 py-2 font-heading text-lg font-bold text-navy">Reference ' + ref + '</p>' +
      '<dl class="mx-auto mt-6 max-w-md divide-y divide-line rounded-xl border border-line text-left text-sm">' + rows.map(function (r) {
        return '<div class="flex justify-between gap-4 px-4 py-2.5"><dt class="text-copy">' + r[0] + '</dt><dd class="text-right font-medium text-navy">' + r[1] + '</dd></div>';
      }).join('') + '</dl>' +
      '<div class="mx-auto mt-6 max-w-md rounded-xl bg-ice p-5 text-left"><h3 data-ui="h3" class="text-lg">What to bring</h3><ul class="mt-3 space-y-2 text-copy">' + items.map(function (t) {
        return '<li class="flex items-start gap-2"><span data-icon="check" class="mt-0.5 h-5 w-5 shrink-0 text-cyan-700"></span><span>' + t + '</span></li>';
      }).join('') + '</ul></div>' +
      '<div class="mt-7 flex flex-wrap justify-center gap-3">' +
        '<button type="button" id="ap-ics" data-ui="btn" class="inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5">' + UI.icon('calendar', 'h-4 w-4') + 'Add to calendar</button>' +
        '<button type="button" id="ap-print" data-ui="btn-navy" class="inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5">' + UI.icon('file', 'h-4 w-4') + 'Print</button>' +
        '<button type="button" id="ap-again" data-ui="btn-outline" class="inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5">Book another visit</button>' +
      '</div>');
    form.classList.add('hidden');
    var box = $('ap-success'); box.classList.remove('hidden'); box.focus();
    box.scrollIntoView({ block: 'start', behavior: 'smooth' });
    $('ap-print').addEventListener('click', function () { window.print(); });
    $('ap-again').addEventListener('click', function () {
      box.classList.add('hidden'); form.classList.remove('hidden'); form.reset();
      state.chamber = state.date = state.slot = null; $('ap-count').textContent = '0 / 300';
      renderDates(); renderSlots(); strip(); window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    $('ap-ics').addEventListener('click', function () {
      var iso = state.date.replace(/-/g, ''), m = /(\d+):(\d+)\s*(AM|PM)/.exec(state.slot);
      var h = +m[1] % 12 + (m[3] === 'PM' ? 12 : 0), mm = +m[2];
      var start = iso + 'T' + p2(h) + p2(mm) + '00';
      var endMin = h * 60 + mm + c.slot, end = iso + 'T' + p2(Math.floor(endMin / 60) % 24) + p2(endMin % 60) + '00';
      var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Nayan Eye & Vision Clinic//EN', 'BEGIN:VEVENT', 'UID:' + ref + '@nayan.clinic',
        'DTSTAMP:' + d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()) + 'T000000Z', 'DTSTART:' + start, 'DTEND:' + end,
        'SUMMARY:Eye appointment with ' + SITE.doctor.name, 'LOCATION:' + c.name + ', ' + c.address.replace(/,/g, '\\,'),
        'DESCRIPTION:Reference ' + ref + '. ' + svc + '. Arrive 10 minutes early.', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      var url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
      var a = document.createElement('a'); a.href = url; a.download = ref + '.ics'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });
  }
});
