// Mobile site (mobile/*.html): menu button, "near you" waitlist toast,
// carousel dots, and small fixes so the shared desktop scripts fit a phone.
(function () {
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Menu button ---------- */
  var burger = $('mBurger'), nav = $('mNav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.hidden;
      nav.hidden = !open;
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    document.addEventListener('click', function (e) {
      if (!nav.hidden && !nav.contains(e.target) && !burger.contains(e.target)) burger.click();
    });
  }

  /* ---------- "View desktop site" ---------- */
  document.querySelectorAll('.m-footer__switch').forEach(function (a) {
    a.addEventListener('click', function () { try { sessionStorage.setItem('ah-view', 'desktop'); } catch (e) {} });
  });

  /* ---------- Ordering menu: dots follow the swipeable carousel ---------- */
  var carousel = $('carousel');
  if (carousel) {
    var dots = document.querySelectorAll('#dots span');
    carousel.addEventListener('scroll', function () {
      var cards = carousel.querySelectorAll('.feat');
      if (!cards.length) return;
      var step = cards[0].offsetWidth + 16;
      var i = Math.min(dots.length - 1, Math.round(carousel.scrollLeft / step));
      dots.forEach(function (d, n) { d.classList.toggle('is-active', n === i); });
    }, { passive: true });
  }
  // Waitlist search: say so when nothing matches
  var locSearch = $('locSearch'), empty = $('locEmpty');
  if (locSearch && empty) {
    locSearch.addEventListener('input', function () {
      empty.hidden = !!document.querySelector('.loc:not(.is-hidden)');
    });
  }

  /* ---------- Waitlist: open the pop-up for ?join=<location> ---------- */
  var join = new URLSearchParams(location.search).get('join');
  if (join) {
    var card = Array.prototype.filter.call(document.querySelectorAll('.loc'), function (c) { return c.dataset.name === join; })[0];
    if (card) { card.scrollIntoView({ block: 'center' }); card.querySelector('.js-join').click(); }
  }

  /* ---------- "You're near Anna's House" toast ---------- */
  // A prototype of the location pop-up: it slides up a few seconds after a page
  // opens (once per visit) as if the phone were 0.3 mi from East Beltline.
  var toast = $('mToast');
  if (toast) {
    var seen = false;
    try { seen = sessionStorage.getItem('ah-toast') === 'done'; } catch (e) {}
    var close = function () {
      toast.classList.remove('is-open');
      try { sessionStorage.setItem('ah-toast', 'done'); } catch (e) {}
    };
    if (!seen) setTimeout(function () { toast.hidden = false; setTimeout(function () { toast.classList.add('is-open'); }, 30); }, 2500);
    toast.querySelectorAll('.js-toast-close').forEach(function (b) { b.addEventListener('click', close); });
    toast.querySelector('.js-toast-join').addEventListener('click', function () {
      try { sessionStorage.setItem('ah-toast', 'done'); } catch (e) {}
    });
    // Swipe down to dismiss
    var startY = null;
    toast.addEventListener('touchstart', function (e) { startY = e.touches[0].clientY; }, { passive: true });
    toast.addEventListener('touchend', function (e) {
      if (startY !== null && e.changedTouches[0].clientY - startY > 40) close();
      startY = null;
    });
  }
})();
