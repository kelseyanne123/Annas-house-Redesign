// Mobile pages: switch back to the desktop version (the same page one folder up)
// when the window is 768px or wider, on load or when you drag it wider.
// Phones never switch, even sideways. Loaded in the <head> of every mobile page,
// after <base href="../">, so the page name below points at the desktop file.
(function () {
  var BREAK = 768;
  var page = location.pathname.split('/').pop() || 'index.html';
  var isPhone = window.screen && Math.min(screen.width, screen.height) < BREAK &&
                window.matchMedia && matchMedia('(pointer: coarse)').matches;   // small touch screen
  if (isPhone) return;

  function check() {
    if (window.innerWidth >= BREAK) location.replace(page + location.search + location.hash);
  }
  check();
  var t;
  window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(check, 150); });
})();
