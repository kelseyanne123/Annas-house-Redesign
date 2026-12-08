// Shared header and footer, inserted into every page that has
// <div data-include="header"></div> / <div data-include="footer"></div>.
// One header works at every size: a compact bar with a menu button on phones and
// tablets, the full header with links and search on desktop (see css/site.css).
(function () {
  var page = location.pathname.split('/').pop() || 'index.html';
  var links = [['index.html', 'Home'], ['menus.html', 'Menus'], ['waitlist.html', 'Waitlist'], ['menu.html', 'Order online'], ['careers.html', 'Careers']];
  var link = function (l) {
    return '<a href="' + l[0] + '"' + (l[0] === page ? ' class="is-current" aria-current="page"' : '') + '>' + l[1] + '</a>';
  };

  var header =
    '<header class="site-header" id="siteHeader">' +
      '<button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="menuPanel" aria-label="Open menu"><span></span><span></span><span></span></button>' +
      '<nav class="nav" aria-label="Main">' + links.slice(1).map(link).join('') + '</nav>' +
      '<a class="site-logo" href="index.html"><img src="images/logo.png" alt="Anna\'s House" width="165" height="165"></a>' +
      '<label class="search header-search"><i class="fa fa-solid" aria-hidden="true">&#xf002;</i>' +
        '<input type="search" placeholder="Search" aria-label="Search menu items"></label>' +
      '<a class="btn btn--teal btn--caps header-order" href="menu.html">Order</a>' +
      '<nav class="menu-panel" id="menuPanel" aria-label="Pages" hidden>' + links.map(link).join('') + '</nav>' +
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
