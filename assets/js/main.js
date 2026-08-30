/* =========================================================
   MSK Medical Laboratory — main.js
   ========================================================= */
(function () {
  'use strict';

  var WA = document.documentElement.getAttribute('data-wa') || '';

  /* ---------- Mobile drawer ---------- */
  var burger = document.querySelector('[data-burger]');
  var drawer = document.querySelector('[data-drawer]');

  function closeDrawer() {
    document.body.classList.remove('nav-open');
    document.body.style.overflow = '';
    if (burger) burger.setAttribute('aria-expanded', 'false');
  }

  function openDrawer() {
    document.body.classList.add('nav-open');
    document.body.style.overflow = 'hidden';
    if (burger) burger.setAttribute('aria-expanded', 'true');
  }

  if (burger && drawer) {
    burger.addEventListener('click', function () {
      document.body.classList.contains('nav-open') ? closeDrawer() : openDrawer();
    });

    drawer.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]') || e.target.classList.contains('drawer__scrim')) closeDrawer();
      if (e.target.closest('.drawer__link') || e.target.closest('.acc__panel a')) closeDrawer();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) closeDrawer();
    });
  }

  // Reset drawer state if resized to desktop
  var mq = window.matchMedia('(min-width: 1024px)');
  (mq.addEventListener ? mq.addEventListener.bind(mq, 'change') : mq.addListener.bind(mq))(function (e) {
    if ((e.matches !== undefined ? e.matches : mq.matches)) closeDrawer();
  });

  /* ---------- Accordions (drawer + FAQ) ---------- */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.acc__btn, .faq__q');
    if (!btn) return;
    var open = btn.getAttribute('aria-expanded') === 'true';

    if (btn.classList.contains('faq__q')) {
      // close siblings within the same group
      var group = btn.closest('.faq');
      if (group) {
        group.querySelectorAll('.faq__q[aria-expanded="true"]').forEach(function (b) {
          if (b !== btn) b.setAttribute('aria-expanded', 'false');
        });
      }
    }
    btn.setAttribute('aria-expanded', String(!open));
  });

  /* ---------- Header shadow on scroll ---------- */
  var header = document.querySelector('.header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) {
              en.target.classList.add('is-in');
              io.unobserve(en.target);
            }
          });
        },
        { rootMargin: '0px 0px -60px 0px', threshold: 0.05 }
      );
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('is-in'); });
    }
  }

  /* ---------- Price list search & filter ---------- */
  var search = document.querySelector('[data-search]');
  var catSel = document.querySelector('[data-cat]');
  var sortSel = document.querySelector('[data-sort]');
  var tbody = document.querySelector('[data-rows]');
  var counter = document.querySelector('[data-count]');
  var emptyBox = document.querySelector('[data-empty]');

  if (tbody) {
    var allRows = Array.prototype.slice.call(tbody.querySelectorAll('tr'));

    var norm = function (s) {
      return (s || '')
        .toString()
        .toLowerCase()
        .replace(/[ً-ٰٟ]/g, '')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه')
        .replace(/ؤ/g, 'و')
        .replace(/ئ/g, 'ي')
        .replace(/\s+/g, ' ')
        .trim();
    };

    var apply = function () {
      var q = norm(search ? search.value : '');
      var cat = catSel ? catSel.value : '';
      var shown = 0;

      allRows.forEach(function (row) {
        var hay = norm(row.getAttribute('data-k'));
        var okQ = !q || hay.indexOf(q) !== -1;
        var okC = !cat || row.getAttribute('data-c') === cat;
        var visible = okQ && okC;
        row.hidden = !visible;
        if (visible) shown++;
      });

      if (counter) counter.textContent = shown;
      if (emptyBox) emptyBox.hidden = shown !== 0;
    };

    var sortRows = function () {
      if (!sortSel) return;
      var mode = sortSel.value;
      var rows = allRows.slice();
      if (mode === 'price-asc') {
        rows.sort(function (a, b) { return (+a.dataset.p) - (+b.dataset.p); });
      } else if (mode === 'price-desc') {
        rows.sort(function (a, b) { return (+b.dataset.p) - (+a.dataset.p); });
      } else if (mode === 'name') {
        rows.sort(function (a, b) { return (a.dataset.n || '').localeCompare(b.dataset.n || '', 'ar'); });
      } else {
        rows.sort(function (a, b) { return (+a.dataset.i) - (+b.dataset.i); });
      }
      var frag = document.createDocumentFragment();
      rows.forEach(function (r) { frag.appendChild(r); });
      tbody.appendChild(frag);
    };

    var t;
    if (search) {
      search.addEventListener('input', function () {
        clearTimeout(t);
        t = setTimeout(apply, 120);
      });
    }
    if (catSel) catSel.addEventListener('change', apply);
    if (sortSel) sortSel.addEventListener('change', function () { sortRows(); apply(); });

    // preselect category from URL hash e.g. prices.html#cat=thyroid
    var m = location.hash.match(/cat=([\w-]+)/);
    if (m && catSel) catSel.value = m[1];

    apply();
  }

  /* ---------- Article list filter ---------- */
  var artSearch = document.querySelector('[data-art-search]');
  var artGrid = document.querySelector('[data-art-grid]');
  if (artSearch && artGrid) {
    var cards = Array.prototype.slice.call(artGrid.querySelectorAll('[data-k]'));
    var artEmpty = document.querySelector('[data-art-empty]');
    var chips = Array.prototype.slice.call(document.querySelectorAll('[data-chip]'));
    var activeCat = '';

    var normA = function (s) {
      return (s || '').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').trim();
    };

    var applyArt = function () {
      var q = normA(artSearch.value);
      var n = 0;
      cards.forEach(function (c) {
        var okQ = !q || normA(c.getAttribute('data-k')).indexOf(q) !== -1;
        var okC = !activeCat || c.getAttribute('data-c') === activeCat;
        var vis = okQ && okC;
        c.style.display = vis ? '' : 'none';
        if (vis) n++;
      });
      if (artEmpty) artEmpty.hidden = n !== 0;
    };

    artSearch.addEventListener('input', applyArt);
    chips.forEach(function (ch) {
      ch.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('is-active'); });
        ch.classList.add('is-active');
        activeCat = ch.getAttribute('data-chip');
        applyArt();
      });
    });
  }

  /* ---------- Forms → WhatsApp ---------- */
  document.querySelectorAll('form[data-wa-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;

      var title = form.getAttribute('data-wa-form') || 'رسالة من الموقع';
      var lines = ['*' + title + '*', ''];

      form.querySelectorAll('input, select, textarea').forEach(function (el) {
        if (!el.name || el.type === 'submit' || el.type === 'button') return;
        var val = (el.value || '').trim();
        if (!val) return;
        var lbl = form.querySelector('label[for="' + el.id + '"]');
        var label = lbl ? lbl.textContent.replace('*', '').trim() : el.name;
        lines.push(label + ': ' + val);
      });

      lines.push('', 'مُرسلة من موقع معمل MSK');

      var url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener');

      // رسالة التأكيد قد تكون خارج الفورم (أعلاها) — نبحث عنها في الحاوية المحيطة
      var ok =
        form.querySelector('[data-form-ok]') ||
        (form.closest('.card, section, aside') || document).querySelector('[data-form-ok]');
      if (ok) {
        ok.hidden = false;
        ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });

  /* ---------- Current year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
