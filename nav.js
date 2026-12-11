// Header Industries dropdown, on desktop and in the phone menu. Plans stays a plain link.
// Works on the shared site header (.nav-links and #mobMenu). Pages with their own
// header, or the pay per lead pages, are left as they are.
(function () {
  var ul = document.querySelector('.site-header .nav-links');
  var mob = document.getElementById('mobMenu');
  if (!ul || ul.querySelector('a[href="/buy-leads"]')) return;

  var IND = [
    ['Solar + Battery', '/solar-and-battery-leads', '/solar-and-battery-leads-au.png'],
    ['Batteries', '/battery-retrofit-leads', '/battery-retrofit-leads-au.png'],
    ['Roofing', '/roofing-leads', '/roofing-leads-au.png'],
    ['HVAC', '/hvac-leads', '/hvac-leads-au.png'],
    ['Kitchens', '/kitchen-renovation-leads', '/kitchen-renovation-leads-au.png'],
    ['Bathrooms', '/bathroom-renovation-leads', '/renovation-leads-au.png'],
    ['Decks, Pergolas and Patios', '/get-started?trade=Decks%2C+Pergolas+and+Patios', '/trade-icons/decking.webp'],
    ['Painting', '/get-started?trade=Painting', '/trade-icons/painting.webp'],
    ['Pools', '/get-started?trade=Pools', '/trade-icons/pools.webp'],
    ['Landscaping', '/get-started?trade=Landscaping', '/trade-icons/landscaping.webp']
  ];
  var chev = '<svg class="dd-chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5"/></svg>';
  var arrow = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg>';
  var ico = function (src) { return '<span class="dd-ico"><img src="' + src + '" alt="" loading="lazy" width="46" height="46"></span>'; };

  var indPanel =
    '<div class="dd-panel dd-ind" role="menu"><div class="dd-grid3">' +
      IND.map(function (x) { return '<a class="dd-tile" href="' + x[1] + '">' + ico(x[2]) + '<b>' + x[0] + '</b>' + arrow + '</a>'; }).join('') +
    '</div></div>';

  // Desktop
  var plansLi = Array.prototype.find.call(ul.children, function (li) {
    var a = li.querySelector('a'); return a && !a.classList.contains('nav-cta-dark') && a.getAttribute('href') === '/plans';
  });
  if (!plansLi) return;
  var indLi = document.createElement('li');
  indLi.className = 'dd';
  indLi.innerHTML = '<button type="button" class="dd-btn" aria-expanded="false">Industries ' + chev + '</button>' + indPanel;
  plansLi.after(indLi);

  var dds = [indLi], timer;
  function place(dd) {
    var p = dd.querySelector('.dd-panel');
    p.style.marginLeft = '0px';
    var r = p.getBoundingClientRect(), over = r.right - (window.innerWidth - 16);
    if (over > 0) p.style.marginLeft = -over + 'px';
  }
  function open(dd) {
    dds.forEach(function (d) { if (d !== dd) close(d); });
    dd.classList.add('open'); dd.querySelector('.dd-btn').setAttribute('aria-expanded', 'true'); place(dd);
  }
  function close(dd) { dd.classList.remove('open'); dd.querySelector('.dd-btn').setAttribute('aria-expanded', 'false'); }
  var hover = window.matchMedia('(hover: hover)').matches;
  dds.forEach(function (dd) {
    dd.querySelector('.dd-btn').addEventListener('click', function (e) {
      // With a mouse, hovering already opened it: a click keeps it open rather than closing it.
      e.stopPropagation(); (dd.classList.contains('open') && !hover) ? close(dd) : open(dd);
    });
    if (hover) {
      dd.addEventListener('mouseenter', function () { clearTimeout(timer); open(dd); });
      dd.addEventListener('mouseleave', function () { timer = setTimeout(function () { close(dd); }, 160); });
    }
  });
  document.addEventListener('click', function (e) { dds.forEach(function (d) { if (!d.contains(e.target)) close(d); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') dds.forEach(close); });

  // Phone menu
  if (!mob) return;
  var mobPlans = Array.prototype.find.call(mob.querySelectorAll('a'), function (a) {
    return a.getAttribute('href') === '/plans' && a.textContent.trim() === 'Plans';
  });
  if (!mobPlans) return;
  var accI = document.createElement('div');
  accI.className = 'mob-acc';
  accI.innerHTML = '<button type="button" aria-expanded="false">Industries ' + chev + '</button><div class="mob-acc-body">' +
    IND.map(function (x) { return '<a class="mob-ind" href="' + x[1] + '">' + ico(x[2]) + x[0] + '</a>'; }).join('') + '</div>';
  mobPlans.after(accI);
  [accI].forEach(function (acc) {
    acc.querySelector('button').addEventListener('click', function () {
      var on = acc.classList.toggle('open');
      this.setAttribute('aria-expanded', on ? 'true' : 'false');
    });
  });
})();
