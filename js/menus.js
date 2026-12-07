// Menus page: highlight the tab for the section you're looking at.
(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.mtab'));
  var groups = tabs.map(function (t) { return document.querySelector(t.getAttribute('href')); });
  var bar = document.getElementById('mtabs');
  function update() {
    var stickTop = parseFloat(getComputedStyle(bar).top) || 0;
    bar.classList.toggle('is-stuck', bar.getBoundingClientRect().top <= stickTop + 1);
    var line = Math.max(200, bar.getBoundingClientRect().bottom + 40);
    var current = 0;
    groups.forEach(function (g, i) { if (g.getBoundingClientRect().top < line) current = i; });
    tabs.forEach(function (t, i) { t.classList.toggle('is-active', i === current); });
  }
  window.addEventListener('scroll', update, { passive: true });
  tabs.forEach(function (t) {
    t.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelector(t.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
  });
})();
