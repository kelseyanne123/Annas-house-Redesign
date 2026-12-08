// Every page: menu button, the "near you" waitlist toast (phones), waitlist helpers.
(function () {
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Menu button ---------- */
  var btn = $('menuBtn'), panel = $('menuPanel');
  if (btn && panel) {
    var setOpen = function (open) {
      panel.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    btn.addEventListener('click', function () { setOpen(panel.hidden); });
    document.addEventListener('click', function (e) {
      if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }

  /* ---------- Waitlist: "no matches" message, and ?join=<location> opens that pop-up ---------- */
  var locSearch = $('locSearch'), empty = $('locEmpty');
  if (locSearch && empty) {
    locSearch.addEventListener('input', function () { empty.hidden = !!document.querySelector('.loc:not(.is-hidden)'); });
  }
  var join = new URLSearchParams(location.search).get('join');
  if (join) {
    var card = Array.prototype.filter.call(document.querySelectorAll('.loc'), function (c) { return c.dataset.name === join; })[0];
    if (card) { card.scrollIntoView({ block: 'center' }); card.querySelector('.js-join').click(); }
  }

  /* ---------- "You're near Anna's House" toast ---------- */
  // A prototype of the location pop-up. On phones (under 768px) it slides up a few
  // seconds after a page opens, once per visit, as if the phone were near East Beltline.
  var toast = $('toast');
  if (toast && window.matchMedia('(max-width: 767px)').matches) {
    var seen = false;
    try { seen = sessionStorage.getItem('ah-toast') === 'done'; } catch (e) {}
    var done = function () { try { sessionStorage.setItem('ah-toast', 'done'); } catch (e) {} };
    var close = function () { toast.classList.remove('is-open'); done(); };
    if (!seen) setTimeout(function () { toast.hidden = false; setTimeout(function () { toast.classList.add('is-open'); }, 30); }, 2500);
    toast.querySelectorAll('.js-toast-close').forEach(function (b) { b.addEventListener('click', close); });
    toast.querySelector('.js-toast-join').addEventListener('click', done);
    var startY = null;   // swipe down to dismiss
    toast.addEventListener('touchstart', function (e) { startY = e.touches[0].clientY; }, { passive: true });
    toast.addEventListener('touchend', function (e) {
      if (startY !== null && e.changedTouches[0].clientY - startY > 40) close();
      startY = null;
    });
  }
})();
