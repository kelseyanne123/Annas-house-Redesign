// Small helper for opening and closing the pop-ups.
window.Popup = {
  open: function (el) { el.classList.add('is-open'); document.body.style.overflow = 'hidden'; },
  close: function (el) { el.classList.remove('is-open'); document.body.style.overflow = ''; }
};
document.addEventListener('click', function (e) {
  var overlay = e.target.classList && e.target.classList.contains('overlay') ? e.target : null;
  var closeBtn = e.target.closest && e.target.closest('.js-close');
  if (overlay) Popup.close(overlay);
  if (closeBtn) Popup.close(closeBtn.closest('.overlay'));
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') document.querySelectorAll('.overlay.is-open').forEach(Popup.close);
});
// Grey placeholder text in selects until an option is picked
document.addEventListener('change', function (e) {
  if (e.target.tagName === 'SELECT') e.target.classList.toggle('has-value', !!e.target.value);
});
