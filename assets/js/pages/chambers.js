document.addEventListener('DOMContentLoaded', function () {
  var C = SITE.chambers;
  var DAYS = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  var JS_IDX = [6, 0, 1, 2, 3, 4, 5]; // Sat..Fri as Date.getDay()

  function el(id) { return document.getElementById(id); }

  // ---------- Directory ----------
  var list = el('chamber-list');
  if (list) {
    var html = C.map(function (c, i) {
      var pills = DAYS.map(function (d) {
        var on = c.days.indexOf(d) > -1;
        return '<span class="grid h-9 w-11 place-items-center rounded-md text-xs font-bold ' + (on ? 'bg-navy text-white' : 'bg-ice-2 text-copy/60') + '"' + (on ? '' : ' aria-label="' + d + ' closed"') + '>' + d + '</span>';
      }).join('');
      var fac = (c.facilities || []).map(function (f) { return '<span data-ui="chip">' + f + '</span>'; }).join('');
      var mapSide = i % 2 === 1 ? 'lg:order-2' : '';
      var focus = i === 0 ? ' data-focus' : '';
      return '<article id="' + c.id + '" data-ui="card card-hover" data-reveal class="scroll-mt-28 overflow-hidden">' +
        '<div class="grid lg:grid-cols-2">' +
        '<div' + focus + ' class="relative overflow-hidden bg-ice-2 ' + mapSide + '">' + UI.map(c, 'h-80 w-full border-0 lg:h-full lg:min-h-[22rem]') + '</div>' +
        '<div class="p-6 sm:p-8">' +
        '<span data-ui="chip">' + c.city + ' · ' + c.area + '</span>' +
        '<h3 data-ui="h3" class="mt-3">' + c.name + '</h3>' +
        '<p class="mt-2 flex items-start gap-2 text-[15px] leading-relaxed"><span data-icon="pin" class="mt-0.5 h-4 w-4 shrink-0 text-cyan-700"></span>' + c.address + '</p>' +
        '<a href="tel:' + c.phone.replace(/[^+\d]/g, '') + '" class="mt-2 inline-flex min-h-[44px] items-center gap-2 font-heading text-sm font-bold text-navy hover:text-cyan-700"><span data-icon="phone" class="h-4 w-4 text-cyan-700"></span>' + c.phone + '</a>' +
        '<div class="mt-2 flex flex-wrap gap-1.5" role="list" aria-label="Chamber days">' + pills + '</div>' +
        '<p class="mt-4 flex items-center gap-2 text-sm font-semibold text-navy"><span data-icon="clock" class="h-4 w-4 text-cyan-700"></span>' + c.hoursLabel + '</p>' +
        '<dl class="mt-4 grid grid-cols-2 gap-3 text-sm">' +
        '<div class="rounded-lg bg-ice p-3"><dt class="opacity-80">Consultation</dt><dd class="font-heading text-lg font-bold text-navy">' + UI.bdt(c.fee) + '</dd></div>' +
        '<div class="rounded-lg bg-ice p-3"><dt class="opacity-80">Follow-up</dt><dd class="font-heading text-lg font-bold text-navy">' + UI.bdt(c.followUp) + '</dd></div></dl>' +
        '<div class="mt-4 flex flex-wrap gap-1.5">' + fac + '</div>' +
        '<div class="mt-6 flex flex-wrap gap-3">' +
        '<a href="appointment.html?chamber=' + c.id + '" data-ui="btn" class="min-h-[44px]">Book here</a>' +
        '<a href="' + UI.directions(c) + '" target="_blank" rel="noopener" data-ui="btn-navy" class="min-h-[44px]">Get directions <span data-icon="arrow-up-right" class="h-4 w-4"></span></a>' +
        '<a href="tel:' + c.phone.replace(/[^+\d]/g, '') + '" data-ui="btn-outline" class="min-h-[44px]">Call</a>' +
        '</div></div></div></article>';
    }).join('');
    UI.render(list, html);
  }

  // ---------- Week at a glance ----------
  var strip = el('week-strip');
  if (strip) {
    var today = new Date().getDay();
    var full = { Sat: 'Saturday', Sun: 'Sunday', Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday' };
    var cards = DAYS.map(function (d, i) {
      var idx = JS_IDX[i];
      var isToday = idx === today;
      var open = C.filter(function (c) { return c.dayIdx.indexOf(idx) > -1; });
      var body = open.length ? open.map(function (c) {
        return '<a href="#' + c.id + '" class="block rounded-lg bg-navy px-3 py-2 text-white transition hover:bg-navy-800"><span class="block font-heading text-sm font-bold">' + c.area + '</span><span class="block text-xs text-cyan">' + c.hoursLabel + '</span></a>';
      }).join('') : '<p class="rounded-lg bg-ice-2 px-3 py-2 text-sm text-copy">' + (idx === 5 ? 'Closed' : 'No chamber') + '</p>';
      return '<div class="w-[62%] shrink-0 snap-start sm:w-[30%] lg:w-auto"><div data-ui="card" class="h-full border-2 p-4 ' + (isToday ? 'border-cyan' : 'border-transparent') + '">' +
        '<div class="flex items-center justify-between"><h3 class="font-heading text-lg font-bold text-navy">' + full[d] + '</h3>' +
        (isToday ? '<span class="flex items-center gap-1.5 text-xs font-bold text-cyan-700"><span class="relative inline-block h-2.5 w-2.5 rounded-full bg-cyan motion-safe:animate-pulse-ring"></span>Today</span>' : '') +
        '</div><div class="mt-3 space-y-2">' + body + '</div></div></div>';
    }).join('');
    UI.render(strip, cards);
  }

  // jump to chamber via hash after render
  if (location.hash.length > 1) {
    var t = document.getElementById(location.hash.slice(1));
    if (t) setTimeout(function () { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 300);
  }
});
