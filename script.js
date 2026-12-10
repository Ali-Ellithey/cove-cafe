(function () {
  function swipe(el, onNext, onPrev) {
    var x = null;
    el.addEventListener('pointerdown', function (e) { x = e.clientX; });
    el.addEventListener('pointerup', function (e) {
      if (x === null) return;
      var d = e.clientX - x; x = null;
      if (Math.abs(d) > 40) (d > 0 ? onNext : onPrev)();
    });
  }

  /* المنيو */
  var pages = document.querySelectorAll('.page');
  var tabs = document.querySelectorAll('.tabs button');
  var page = 0;
  function show(n, forward) {
    n = (n + pages.length) % pages.length;
    if (n === page) return;
    /* عربي: الصفحة التالية تدخل من الشمال */
    pages[n].style.transition = 'none';
    pages[n].style.setProperty('--shift', forward ? '-40px' : '40px');
    void pages[n].offsetWidth;
    pages[n].style.transition = '';
    pages[page].style.setProperty('--shift', forward ? '40px' : '-40px');
    pages[page].classList.remove('active');
    pages[n].classList.add('active');
    page = n;
    document.getElementById('zoom').href = pages[n].getAttribute('src');
    tabs.forEach(function (t, i) { t.setAttribute('aria-pressed', i === n); });
    document.getElementById('count').textContent = (n + 1) + ' / ' + pages.length;
  }
  function next() { show(page + 1, true); }
  function prev() { show(page - 1, false); }
  document.getElementById('next').addEventListener('click', next);
  document.getElementById('prev').addEventListener('click', prev);
  document.querySelectorAll('[data-page]').forEach(function (b) {
    b.addEventListener('click', function () {
      var n = Number(b.dataset.page);
      show(n, n > page);
    });
  });
  swipe(document.querySelector('.book'), next, prev);

  /* السلايدر العلوي */
  var row = document.querySelector('#offers .slides-row');
  var dotsBox = document.querySelector('#offers .dots');
  var slides = row.children, i = 0, pausedUntil = 0;
  function go(n, auto) {
    i = (n + slides.length) % slides.length;
    if (!auto) pausedUntil = Date.now() + 6000;
    row.style.transform = 'translateX(' + (i * 100) + '%)';
    Array.prototype.forEach.call(slides, function (s, k) { s.inert = k !== i; });
    Array.prototype.forEach.call(dotsBox.children, function (d, k) {
      if (k === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    });
  }
  Array.prototype.forEach.call(slides, function (_, k) {
    var d = document.createElement('button');
    d.type = 'button';
    d.setAttribute('aria-label', 'الشريحة ' + (k + 1));
    d.addEventListener('click', function () { go(k); });
    dotsBox.appendChild(d);
  });
  document.querySelector('#offers .nav.l').addEventListener('click', function () { go(i + 1); });
  document.querySelector('#offers .nav.r').addEventListener('click', function () { go(i - 1); });
  swipe(document.querySelector('#offers .track'), function () { go(i + 1); }, function () { go(i - 1); });
  go(0, true);
  setInterval(function () {
    if (!document.hidden && Date.now() >= pausedUntil) go(i + 1, true);
  }, 5500);
})();

/* لينكات السوشيال والتقييم والخريطة من ملف links.js */
(function () {
  document.querySelectorAll('[data-link]').forEach(function (a) {
    var url = (LINKS[a.dataset.link] || '').trim();
    if (!url) { a.classList.add('soon'); a.setAttribute('aria-disabled', 'true'); return; }
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
  });
  var address = (LINKS.address || '').trim();
  if (address) {
    var p = document.getElementById('address');
    var f = document.getElementById('mapframe');
    p.textContent = address;
    f.src = 'https://maps.google.com/maps?output=embed&q=' + encodeURIComponent(address);
    p.hidden = f.hidden = false;
  }
})();


(function () {
  var SITE_LINKS = {
    facebook: 'https://www.facebook.com/covecafe.demo',
    instagram: 'https://www.instagram.com/covecafe.demo',
    tiktok: 'https://www.tiktok.com/@covecafe.demo',
    whatsapp: 'https://wa.me/201000000000?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%20Cove%20Cafe',
    googleReview: 'https://share.google/OBOHfOfqFSYpWpm0z',
    map: 'https://maps.google.com/?q=Cove+Cafe'
  };

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-link]').forEach(function (el) {
      var key = el.getAttribute('data-link');
      var url = SITE_LINKS[key];
      if (url) {
        el.setAttribute('href', url);
        if (!el.getAttribute('target')) {
          el.setAttribute('target', '_blank');
        }
        if (!el.getAttribute('rel')) {
          el.setAttribute('rel', 'noopener noreferrer');
        }
      }
    });
  });
})();