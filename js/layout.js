// Shared header and footer, inserted into every page that has
// <div data-include="header"></div> / <div data-include="footer"></div>.
// Plain JavaScript, no server needed.
(function () {
  var header =
    '<header class="site-header">' +
      '<div class="site-header__bar"></div>' +
      '<a class="menu-toggle" href="menus.html" aria-label="Menu"><span></span><span></span><span></span></a>' +
      '<nav class="nav" aria-label="Main">' +
        '<a class="n-menus" href="menus.html">Menus</a>' +
        '<a class="n-waitlist" href="waitlist.html">Waitlist</a>' +
        '<a class="n-order" href="menu.html">Order online</a>' +
        '<a class="n-careers" href="careers.html">Careers</a>' +
      '</nav>' +
      '<a class="site-header__logo" href="index.html"><img src="images/logo.png" alt="Anna\'s House" width="165" height="165"></a>' +
      '<label class="search"><i class="fa fa-pro" aria-hidden="true">magnifying-glass</i>' +
        '<input type="search" placeholder="Search" aria-label="Search menu items"></label>' +
    '</header>';

  var footer =
    '<footer class="site-footer">' +
      '<a href="index.html"><img class="site-footer__logo" src="images/logo-wide.png" alt="Anna\'s House: Food, Friends, Life" width="241" height="95"></a>' +
      '<p class="site-footer__tag">Anna’s House is saving the world from an ordinary breakfast. We celebrate dietary lifestyles and preferences so everyone feels welcome.</p>' +
      '<div class="socials">' +
        '<a href="https://www.instagram.com/annashouseus/" aria-label="Instagram" target="_blank" rel="noopener"><i class="fa fa-brands">&#xf16d;</i></a>' +
        '<a href="https://www.facebook.com/annashouseus/" aria-label="Facebook" target="_blank" rel="noopener"><i class="fa fa-brands">&#xf39e;</i></a>' +
        '<a href="https://www.youtube.com/channel/UCjgsf6cb4n-7A7YKdlhx99g" aria-label="YouTube" target="_blank" rel="noopener"><i class="fa fa-brands">&#xf167;</i></a>' +
        '<a href="https://www.pinterest.com/annashouseus/" aria-label="Pinterest" target="_blank" rel="noopener"><i class="fa fa-brands">&#xf231;</i></a>' +
      '</div>' +
      '<p class="site-footer__demo">Student UX redesign concept for a class at Kendall College of Art and Design. Not the official Anna’s House website: ordering, sign-in and the waitlist are demos.</p>' +
      '<div class="site-footer__bottom"><span>© 2026 Anna’s House. All rights reserved.</span><span>Breakfast · Brunch · Lunch, open every day</span></div>' +
    '</footer>';

  document.querySelectorAll('[data-include="header"]').forEach(function (el) { el.outerHTML = header; });
  document.querySelectorAll('[data-include="footer"]').forEach(function (el) { el.outerHTML = footer; });
})();
