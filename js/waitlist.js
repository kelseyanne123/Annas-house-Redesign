// Waitlist page: filter locations and open the "Join the waitlist" pop-up.
(function () {
  var popup = document.getElementById('wlPopup');
  var where = document.getElementById('wlLocation');
  var form = document.getElementById('wlForm');

  document.querySelectorAll('.js-join').forEach(function (btn) {
    btn.addEventListener('click', function () {
      where.textContent = 'Anna’s House ' + btn.closest('.loc').dataset.name;
      form.reset();
      form.querySelector('select').classList.remove('has-value');
      Popup.open(popup);
      form.querySelector('input').focus();
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    Popup.close(popup);
  });

  var search = document.getElementById('locSearch');
  search.addEventListener('input', function () {
    var q = search.value.trim().toLowerCase();
    document.querySelectorAll('.loc').forEach(function (card) {
      card.classList.toggle('is-hidden', q && card.textContent.toLowerCase().indexOf(q) === -1);
    });
  });
})();
