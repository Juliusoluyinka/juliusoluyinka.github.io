(function () {
  var root = document.documentElement;

  function store(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function domain(url) { return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''); }

  /* ---------- Theme ---------- */
  function isDark() {
    var t = root.getAttribute('data-theme');
    if (t) return t === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  document.querySelectorAll('.theme-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      store('theme', next);
    });
  });

  /* ---------- Header + mobile menu ---------- */
  var header = document.querySelector('.site-header');
  var floatCta = document.querySelector('.float-cta');
  var contact = document.getElementById('contact');
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    // Floating Upwork button: show after the hero, hide once the contact section is on screen.
    var nearContact = contact && contact.getBoundingClientRect().top < window.innerHeight * 0.85;
    floatCta.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.6 && !nearContact);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var menuBtn = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('is-open') && !nav.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
  });

  /* ---------- Projects ---------- */
  var all = (window.PROJECTS || []).filter(function (p) { return !p.hidden; });
  var featured = all.filter(function (p) { return p.featured; });
  var more = all.filter(function (p) { return !p.featured; });

  function browser(p, extraClass) {
    return (
      '<a class="browser ' + (extraClass || '') + '" href="' + esc(p.url) + '" target="_blank" rel="noopener" aria-label="Visit ' + esc(p.name) + ' live site">' +
        '<span class="browser-bar"><span class="browser-dots"><i></i><i></i><i></i></span><span class="browser-url">' + esc(domain(p.url)) + '</span></span>' +
        '<span class="shot">' +
          '<span class="shot-ph" aria-hidden="true">' + esc(p.name) + '</span>' +
          '<img src="assets/images/projects/' + esc(p.slug) + '.jpg" alt="' + esc(p.name) + ' website homepage" loading="lazy" width="1200" height="900">' +
        '</span>' +
      '</a>'
    );
  }

  var featuredEl = document.getElementById('featured-list');
  featuredEl.innerHTML = featured.map(function (p, i) {
    var num = String(i + 1).padStart(2, '0');
    return (
      '<article class="feature">' +
        '<div class="reveal">' + browser(p) + '</div>' +
        '<div class="feature-info reveal">' +
          '<p class="feature-meta"><b>' + num + '</b>' + esc(p.category) + '</p>' +
          '<h3 class="feature-title">' + esc(p.name) + '</h3>' +
          '<p class="feature-desc">' + esc(p.desc) + '</p>' +
          (p.bullets ? '<ul class="bullets">' + p.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' : '') +
          (p.planned ? '<p class="planned">' + esc(p.planned) + '</p>' : '') +
          (p.chips ? '<ul class="chips">' + p.chips.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' : '') +
          '<div class="links-row"><a class="text-link" href="' + esc(p.url) + '" target="_blank" rel="noopener">Visit live site <span class="arr" aria-hidden="true">↗</span></a></div>' +
        '</div>' +
      '</article>'
    );
  }).join('');

  // The featured rows are wrapped so the browser frame can be reordered on desktop.
  featuredEl.querySelectorAll('.feature > div:first-child').forEach(function (d) { d.classList.add('browser-wrap'); });

  var moreEl = document.getElementById('more-grid');
  moreEl.innerHTML = more.map(function (p) {
    return (
      '<div class="mini reveal">' + browser(p) +
        '<div class="mini-info">' +
          '<div class="mini-top"><h4 class="mini-title">' + esc(p.name) + '</h4><span class="mini-cat">' + esc(p.category) + '</span></div>' +
          '<p class="mini-desc">' + esc(p.desc) + '</p>' +
        '</div>' +
      '</div>'
    );
  }).join('');

  var footFeat = document.getElementById('footer-featured');
  if (footFeat) {
    footFeat.innerHTML = featured.map(function (p) {
      return '<li><a href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(p.name) + '</a></li>';
    }).join('');
  }

  // Placeholder stays underneath; the screenshot fades in on top only if it exists.
  document.querySelectorAll('.shot img').forEach(function (img) {
    function ok() { img.classList.add('is-loaded'); }
    if (img.complete && img.naturalWidth > 0) ok();
    else {
      img.addEventListener('load', ok);
      img.addEventListener('error', function () { img.remove(); });
    }
  });

  /* ---------- Active nav link ---------- */
  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function setActive() {
    var pos = window.scrollY + window.innerHeight * 0.35;
    var current = 0;
    sections.forEach(function (s, i) { if (s && s.offsetTop <= pos) current = i; });
    links.forEach(function (a, i) { a.classList.toggle('is-active', i === current); });
  }
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  /* ---------- Reveal on scroll ---------- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 70 + 'ms';
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        requestAnimationFrame(function () { el.classList.add('is-in'); });
      } else {
        io.observe(el);
      }
    });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Year ---------- */
  document.querySelectorAll('.js-year').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
