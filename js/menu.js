// Ordering menu (menu.html): categories, carousel, order pop-up, cart, sign-in.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var page = document.querySelector('.page.order');

  /* ---------- Most Popular carousel: swipe, or use the arrows (tablets and up) ---------- */
  var carousel = $('carousel'), track = $('track'), prev = $('prev'), next = $('next');
  var dots = document.querySelectorAll('#dots span');
  function step() {
    var c = track.querySelector('.feat');
    return c ? c.offsetWidth + (parseFloat(getComputedStyle(track).columnGap) || 16) : 300;
  }
  function syncCarousel() {
    var i = Math.round(carousel.scrollLeft / step());
    dots.forEach(function (d, n) { d.classList.toggle('is-active', n === Math.min(i, dots.length - 1)); });
    prev.disabled = carousel.scrollLeft <= 2;
    next.disabled = carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 2;
  }
  prev.addEventListener('click', function () { carousel.scrollBy({ left: -step(), behavior: 'smooth' }); });
  next.addEventListener('click', function () { carousel.scrollBy({ left: step(), behavior: 'smooth' }); });
  carousel.addEventListener('scroll', syncCarousel, { passive: true });
  window.addEventListener('resize', syncCarousel);
  syncCarousel();

  /* ---------- Every category on the page; the category tabs jump to their section ---------- */
  var pops = $('pops');
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; };
  var attr = function (s) { return esc(s).replace(/"/g, '&quot;'); };
  var slug = function (s) { return 'cat-' + s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, ''); };

  function card(it) {
    return '<button class="pop js-item" type="button" data-name="' + attr(it.name) + '" data-price="' + attr(it.price) +
      '" data-img="' + attr(it.img) + '" data-desc="' + attr(it.desc) + '"><span class="pop__in">' +
      '<img src="' + attr(it.img) + '" alt="" width="220" height="151" loading="lazy">' +
      '<span class="pop__text"><span class="pop__name">' + esc(it.name) + '</span>' +
      '<span class="pop__desc">' + esc(it.desc) + '</span></span>' +
      '<span class="pop__price">' + esc(it.price) + '</span></span></button>';
  }

  // "Local Favorites" is the Most Popular carousel; every other category gets its own section.
  var SECTIONS = Object.keys(window.CATEGORY_ITEMS).filter(function (k) { return k !== 'Local Favorites'; });
  pops.innerHTML = SECTIONS.map(function (name) {
    return '<section class="osec" id="' + slug(name) + '"><h2 class="osec__title">' + esc(name) + '</h2>' +
      '<div class="osec__grid">' + window.CATEGORY_ITEMS[name].map(card).join('') + '</div></section>';
  }).join('') + '<p class="o-nomatch" id="noMatch" hidden>No dishes match your search.</p>';

  function fitPage() {   // desktop pages have a fixed height; grow it to fit every section
    if (page) page.style.height = Math.max(1328, pops.offsetTop + pops.offsetHeight + 80) + 'px';
  }
  fitPage();

  var cats = $('cats');
  var catBtns = Array.prototype.slice.call(cats.querySelectorAll('button'));
  var targets = catBtns.map(function (b) {
    var n = b.textContent.trim();
    return n === 'Local Favorites' ? $('popular') : document.getElementById(slug(n));
  });
  var current = 0, lockUntil = 0;
  function setActive(i) {
    current = i;
    catBtns.forEach(function (b, n) { b.classList.toggle('is-active', n === i); });
    if (cats.scrollWidth > cats.clientWidth + 1) {   // mobile: keep the active chip in view
      var left = catBtns[i].getBoundingClientRect().left - cats.getBoundingClientRect().left + cats.scrollLeft - 24;
      cats.scrollTo({ left: left, behavior: 'smooth' });
    }
  }
  catBtns.forEach(function (btn, i) {
    btn.addEventListener('click', function () {
      if (!targets[i]) return;
      lockUntil = Date.now() + 900;
      setActive(i);
      targets[i].scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  // Highlight the tab for the section you've scrolled to
  window.addEventListener('scroll', function () {
    if (Date.now() < lockUntil) return;
    var i = 0, atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    targets.forEach(function (t, n) {
      if (!t || t.offsetParent === null) return;
      var m = parseFloat(getComputedStyle(t).scrollMarginTop) || 0;
      if (atBottom || t.getBoundingClientRect().top - m <= 12) i = n;
    });
    if (i !== current) setActive(i);
  }, { passive: true });

  /* ---------- Search (hides dishes that don't match, and empty sections) ---------- */
  $('menuSearch').addEventListener('input', function () {
    var q = this.value.trim().toLowerCase(), any = false;
    document.querySelectorAll('.js-item').forEach(function (card) {
      var show = !q || card.textContent.toLowerCase().indexOf(q) !== -1;
      card.style.display = show ? '' : 'none';
      if (show && card.closest('.osec')) any = true;
    });
    document.querySelectorAll('.osec').forEach(function (sec) {
      var visible = Array.prototype.some.call(sec.querySelectorAll('.js-item'), function (c) { return c.style.display !== 'none'; });
      sec.style.display = visible ? '' : 'none';
    });
    $('noMatch').hidden = any;
    fitPage();
  });

  /* ---------- Order pop-up ---------- */
  // Choices from the Anna's House online ordering site. Each dish gets the ones
  // that its description calls for; every dish gets Allergies.
  var CHOICES = {
    'ALLERGIES': ['No dietary needs', 'Gluten-Free', 'Vegetarian', 'Vegan'],
    'MEATS': ['Bacon', 'Billion Dollar Bacon', 'Turkey Bacon', 'Sausage Links', 'Sausage Patties', 'Ham', 'Chicken Sausage', 'Turkey Sausage', 'Corned Beef Hash', 'Vegan Sausage Patties'],
    'POTATOES': ['Hash Browns', 'American Fries', 'French Fries', 'Sweet Potato Fries', 'Tater Tots'],
    'TOAST': ['White', 'Wheat', 'Sourdough', 'English Muffin', 'Pumpernickel', 'Texas', 'Cinnamon', 'Biscuit', 'Multi Seed Keto', 'GF White', 'GF Whole Grain'],
    'EGG STYLE': ['Scrambled', 'Over Easy', 'Over Medium', 'Over Hard', 'Sunny Side Up', 'Basted', 'Vegan Egg'],
    'SIDE': ['Seasoned Kettle Chips', 'Fries', 'Sweet Potato Fries'],
    'STYLE': ['Omelet', 'Scramble'],
    'CHICKEN': ['Crispy', 'Grilled']
  };
  var OMELETS = (window.CATEGORY_ITEMS['Omelets & Scrambles'] || []).map(function (i) { return i.name; });
  var LUNCH = [].concat(window.CATEGORY_ITEMS['Sandwiches'] || [], window.CATEGORY_ITEMS['Salads & Wraps'] || []).map(function (i) { return i.name; });

  function choicesFor(name, desc) {
    var d = (name + ' ' + desc).toLowerCase(), list = [];
    if (OMELETS.indexOf(name) !== -1) list.push('STYLE');
    if (/crispy or grilled/.test(d)) list.push('CHICKEN');
    if (/choice of meat|choice of vegan meat/.test(d)) list.push('MEATS');
    if (/choice of potatoes|potatoes &|potatoes,/.test(d) && !/red skin potatoes/.test(d) || /choice of potatoes/.test(d)) list.push('POTATOES');
    if (/choice of toast|& toast|potatoes & toast|omelet/.test(d) || OMELETS.indexOf(name) !== -1) list.push('TOAST');
    if (/\b(two|three) eggs\b|basted eggs|\beggs\b/.test(d) && !/vegan eggs/.test(d)) list.push('EGG STYLE');
    if (/burger|sandwich|reuben|blt|wrap/.test(d) && LUNCH.indexOf(name) !== -1) list.push('SIDE');
    list.push('ALLERGIES');
    return list.filter(function (v, i) { return list.indexOf(v) === i; });
  }

  function buildChoices(name, desc) {
    $('oForm').innerHTML = choicesFor(name, desc).map(function (label, n) {
      var id = 'opt' + n;
      return '<div class="field"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + label + '">' +
        '<option value="" selected disabled>Choose an option</option>' +
        CHOICES[label].map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') +
        '</select></div>';
    }).join('');
  }

  var orderPopup = $('orderPopup'), current = null, qty = 1;
  function setQty(n) { qty = Math.max(1, n); $('qNum').textContent = qty; }

  document.addEventListener('click', function (e) {
    var card = e.target.closest('.js-item');
    if (!card) return;
    current = { name: card.dataset.name, price: card.dataset.price, img: card.dataset.img, desc: card.dataset.desc || '' };
    if (!current.desc) {
      var d = card.querySelector('.feat__desc, .pop__desc'); current.desc = d ? d.textContent : '';
    }
    $('oName').textContent = current.name;
    $('oPrice').textContent = current.price;
    $('oImg').src = current.name === 'Potatoes' ? 'images/popup-potatoes.jpg' : current.img;
    buildChoices(current.name, current.desc);
    setQty(1);
    Popup.open(orderPopup);
  });
  $('qPlus').addEventListener('click', function () { setQty(qty + 1); });
  $('qMinus').addEventListener('click', function () { setQty(qty - 1); });

  /* ---------- Cart ---------- */
  var cart = [];
  var money = function (s) { return parseFloat(String(s).replace(/[^0-9.]/g, '')) || 0; };

  function renderCart() {
    var count = cart.reduce(function (n, it) { return n + it.qty; }, 0);
    $('cartCount').textContent = count;
    $('cartCount').hidden = count === 0;
    var list = $('coItems');
    if (!cart.length) {
      list.innerHTML = '<li class="co-empty">Your cart is empty.</li>';
    } else {
      list.innerHTML = cart.map(function (it, i) {
        return '<li class="co-item">' +
          '<img src="' + (it.img || 'images/checkout-thumb.jpg') + '" alt="">' +
          '<span class="co-item__name">' + esc(it.name) + '</span>' +
          '<span class="qty"><button type="button" class="qty__btn" data-i="' + i + '" data-d="-1" aria-label="Remove one">−</button>' +
          '<span class="qty__num">' + it.qty + '</span>' +
          '<button type="button" class="qty__btn" data-i="' + i + '" data-d="1" aria-label="Add one">+</button></span></li>';
      }).join('');
    }
    var total = cart.reduce(function (t, it) { return t + money(it.price) * it.qty; }, 0);
    $('coTotal').textContent = '$' + total.toFixed(2);
  }

  $('addToCart').addEventListener('click', function () {
    var found = cart.filter(function (it) { return it.name === current.name; })[0];
    if (found) found.qty += qty;
    else cart.push({ name: current.name, price: current.price, img: current.img, qty: qty });
    renderCart();
    Popup.close(orderPopup);
  });

  $('coItems').addEventListener('click', function (e) {
    var b = e.target.closest('.qty__btn');
    if (!b) return;
    var it = cart[+b.dataset.i];
    it.qty += +b.dataset.d;
    if (it.qty < 1) { cart.splice(+b.dataset.i, 1); split.owner.splice(+b.dataset.i, 1); }
    renderCart();
  });

  $('openCart').addEventListener('click', function () { Popup.open($('cartPopup')); });
  $('coForm').addEventListener('submit', function (e) {
    e.preventDefault();
    cart = [];
    renderCart();
    this.reset();
    Popup.close($('cartPopup'));
  });

  /* ---------- Log in / sign up ---------- */
  var authTabs = $('authTabs');
  $('openAuth').addEventListener('click', function () { Popup.open($('authPopup')); });
  authTabs.querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () {
      var signup = b.dataset.mode === 'signup';
      authTabs.classList.toggle('is-signup', signup);
      authTabs.querySelectorAll('button').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      $('authTitle').textContent = signup ? 'WELCOME' : 'WELCOME BACK';
      $('authSubmit').textContent = signup ? 'sign up' : 'sign in';
      $('forgot').style.visibility = signup ? 'hidden' : '';
    });
  });
  $('authForm').addEventListener('submit', function (e) { e.preventDefault(); Popup.close($('authPopup')); });
  $('forgot').addEventListener('click', function (e) { e.preventDefault(); });


  /* ---------- Split check ---------- */
  var split = { guests: 2, mode: 'item', owner: [] };   // owner[i] = guest index for cart line i

  function renderSplit() {
    var total = cart.reduce(function (t, it) { return t + money(it.price) * it.qty; }, 0);
    $('spTotal').textContent = '$' + total.toFixed(2);
    $('spCount').textContent = split.guests;
    document.querySelectorAll('.split__mode').forEach(function (b) {
      var on = b.dataset.mode === split.mode;
      b.classList.toggle('btn--green', on); b.classList.toggle('btn--white', !on); b.classList.toggle('is-active', on);
    });
    while (split.owner.length < cart.length) split.owner.push(split.owner.length % split.guests);
    split.owner = split.owner.slice(0, cart.length).map(function (g) { return Math.min(g, split.guests - 1); });

    var cols = '';
    for (var g = 0; g < split.guests; g++) {
      var rows = '', sub = 0;
      if (split.mode === 'even') {
        var cents = Math.round(total * 100), share = Math.floor(cents / split.guests);
        sub = (share + (g < cents - share * split.guests ? 1 : 0)) / 100;   // spread leftover cents
        rows = '<p class="split__even">An even share of the order.</p>';
      } else {
        cart.forEach(function (it, i) {
          if (split.owner[i] !== g) return;
          sub += money(it.price) * it.qty;
          rows += '<li class="co-item" data-line="' + i + '" title="Move to the next guest">' +
            '<img src="' + (it.img || 'images/checkout-thumb.jpg') + '" alt="">' +
            '<span class="co-item__name">' + esc(it.name) + '</span>' +
            '<span class="qty"><span class="qty__btn">−</span><span class="qty__num">' + it.qty + '</span><span class="qty__btn">+</span></span></li>';
        });
        if (!rows) rows = '<p class="split__even">No dishes yet.</p>';
      }
      cols += '<div class="split__col"><h3>Guest ' + (g + 1) + '</h3><ul class="split__items">' + rows + '</ul>' +
        '<div class="split__sub"><span>Subtotal</span><span>$' + sub.toFixed(2) + '</span></div></div>';
    }
    $('spCols').innerHTML = cols;
    $('spNote').textContent = !cart.length ? 'Your cart is empty. Add a dish to split the check.' :
      split.mode === 'item' ? 'Click a dish to move it to the next guest. Each guest pays their own subtotal.' :
      'The total is split evenly between ' + split.guests + ' guests.';
  }

  $('openSplit').addEventListener('click', function () {
    Popup.close($('cartPopup'));
    renderSplit();
    Popup.open($('splitPopup'));
  });
  $('spPlus').addEventListener('click', function () { split.guests = Math.min(8, split.guests + 1); renderSplit(); });
  $('spMinus').addEventListener('click', function () { split.guests = Math.max(1, split.guests - 1); renderSplit(); });
  document.querySelectorAll('.split__mode').forEach(function (b) {
    b.addEventListener('click', function () { split.mode = b.dataset.mode; renderSplit(); });
  });
  $('spCols').addEventListener('click', function (e) {
    var row = e.target.closest('.co-item');
    if (!row) return;
    var i = +row.dataset.line;
    split.owner[i] = (split.owner[i] + 1) % split.guests;
    renderSplit();
  });
  $('spBack').addEventListener('click', function () { Popup.close($('splitPopup')); Popup.open($('cartPopup')); });
  $('spSubmit').addEventListener('click', function () {
    cart = []; split.owner = [];
    renderCart();
    Popup.close($('splitPopup'));
  });

  renderCart();
})();
