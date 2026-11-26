document.addEventListener('DOMContentLoaded', function () {
  var list = document.getElementById('svc-list');
  var cmp = document.getElementById('svc-compare');
  if (!list || !cmp || !window.SITE) return;
  var svcs = SITE.services;

  var rows = svcs.map(function (s, i) {
    var flip = i % 2 === 1;
    var feats = s.features.map(function (f) {
      return '<li class="flex items-start gap-2"><span data-icon="check" class="mt-0.5 h-5 w-5 shrink-0 text-cyan-700"></span><span>' + f + '</span></li>';
    }).join('');
    return '' +
      '<article class="grid items-center gap-8 lg:grid-cols-2 lg:gap-14" id="' + s.id + '">' +
        '<div class="' + (flip ? 'lg:order-2' : '') + '" data-reveal="' + (flip ? 'right' : 'left') + '">' +
          '<div class="group overflow-hidden rounded-xl shadow-lift"' + (i === 0 ? ' data-focus' : '') + '>' +
            '<div data-img="' + s.image + '" class="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-105"></div>' +
          '</div>' +
        '</div>' +
        '<div class="' + (flip ? 'lg:order-1' : '') + '" data-reveal="' + (flip ? 'left' : 'right') + '">' +
          '<span data-ui="chip" class="inline-flex items-center gap-1.5">' + UI.icon(s.icon, 'h-4 w-4 text-cyan-700') + s.group + '</span>' +
          '<h3 data-ui="h3" class="mt-4 text-2xl">' + s.title + '</h3>' +
          '<p class="mt-3 text-copy">' + s.overview + '</p>' +
          '<ul class="mt-5 grid gap-x-6 gap-y-2 text-copy sm:grid-cols-2">' + feats + '</ul>' +
          '<div class="mt-5 flex flex-wrap gap-2">' +
            '<span data-ui="chip" class="inline-flex items-center gap-1.5">' + UI.icon('clock', 'h-4 w-4 text-cyan-700') + s.duration + '</span>' +
            '<span data-ui="chip" class="inline-flex items-center gap-1.5">From ' + UI.bdt(s.from) + '</span>' +
          '</div>' +
          '<div class="mt-6 flex flex-wrap gap-3">' +
            '<a href="service-details.html?id=' + s.id + '" data-ui="btn-navy" class="inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5">Learn more ' + UI.icon('arrow-right', 'h-4 w-4') + '</a>' +
            '<a href="appointment.html?service=' + s.id + '" data-ui="btn" class="inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5">Book</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }).join('');
  UI.render(list, rows);

  var trs = svcs.map(function (s, i) {
    var zebra = i % 2 ? 'md:bg-ice' : 'md:bg-white';
    return '' +
      '<tr class="mb-3 block border-b border-line p-4 md:mb-0 md:table-row md:border-0 md:p-0 ' + zebra + '">' +
        '<th scope="row" class="block pb-2 font-heading text-lg font-semibold text-navy md:table-cell md:px-5 md:py-4 md:text-base">' +
          '<a href="service-details.html?id=' + s.id + '" class="hover:text-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan">' + s.title + '</a></th>' +
        '<td class="block py-1 text-copy md:table-cell md:px-5 md:py-4"><span class="font-semibold text-navy md:hidden">Best for: </span>' + s.bestFor + '</td>' +
        '<td class="block py-1 text-copy md:table-cell md:px-5 md:py-4"><span class="font-semibold text-navy md:hidden">Duration: </span>' + s.duration + '</td>' +
        '<td class="block py-1 font-semibold text-navy md:table-cell md:px-5 md:py-4"><span class="font-semibold md:hidden">From: </span>' + UI.bdt(s.from) + '</td>' +
        '<td class="block pt-3 md:table-cell md:px-5 md:py-4 md:text-right">' +
          '<a href="appointment.html?service=' + s.id + '" data-ui="btn" class="inline-flex min-h-[44px] items-center px-5 py-2">Book<span class="sr-only"> ' + s.title + '</span></a></td>' +
      '</tr>';
  }).join('');
  UI.render(cmp, trs);
});
