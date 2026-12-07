// Desktop pages: switch to the mobile version (mobile/<same page>) when
//  - the window is narrower than 768px (on load, or when you drag it narrower), or
//  - the page is opened on a phone, unless "View desktop site" was picked.
// Loaded in the <head> of every desktop page.
(function () {
  var BREAK = 768;
  var page = location.pathname.split('/').pop() || 'index.html';
  var isPhone = window.screen && Math.min(screen.width, screen.height) < BREAK &&
                window.matchMedia && matchMedia('(pointer: coarse)').matches;   // small touch screen
  var pref = null;
  try { pref = sessionStorage.getItem('ah-view'); } catch (e) {}

  function check() {
    if (window.innerWidth < BREAK || (isPhone && pref !== 'desktop')) {
      location.replace('mobile/' + page + location.search + location.hash);
      return true;
    }
    return false;
  }
  if (check()) return;

  var t;
  window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(check, 150); });

  if (isPhone) {
    // Viewing the desktop site on a phone on purpose: offer a way back.
    document.addEventListener('DOMContentLoaded', function () {
      var a = document.createElement('a');
      a.href = 'mobile/' + page;
      a.textContent = 'View mobile site';
      a.style.cssText = 'display:block;padding:28px;background:#91b7bd;color:#fff;text-align:center;font:40px "Myriad Pro",Arial,sans-serif';
      a.addEventListener('click', function () { try { sessionStorage.removeItem('ah-view'); } catch (e) {} });
      document.body.insertBefore(a, document.body.firstChild);
    });
  }
})();
