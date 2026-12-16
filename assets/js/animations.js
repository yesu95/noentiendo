/* ==================== MOVIMIENTO GLOBAL ==================== */
/* Todo se hace con APIs nativas y respeta prefers-reduced-motion. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  root.classList.add('is-motion-ready');

  function isOverlayOpen() {
    return document.body.style.overflow === 'hidden' ||
      !!document.querySelector('.drawer.is-open');
  }

  /* ==================== SCROLL INERCIAL ==================== */
  /* Solo en desktop: en táctil manda el scroll nativo y no se secuestra nada. */
  function initSmoothScroll() {
    if (reduceMotion || !finePointer) return;

    var target = window.scrollY;
    var current = target;
    var frame = null;
    var animating = false;

    function maxScroll() {
      return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    }

    function clamp(value) {
      return Math.max(0, Math.min(value, maxScroll()));
    }

    function stop() {
      if (frame) cancelAnimationFrame(frame);
      frame = null;
      animating = false;
    }

    function tick() {
      var distance = target - current;

      if (Math.abs(distance) < 0.5) {
        current = target;
        window.scrollTo(0, current);
        stop();
        return;
      }

      current += distance * 0.14;
      window.scrollTo(0, current);
      frame = requestAnimationFrame(tick);
    }

    function start() {
      if (animating) return;
      animating = true;
      frame = requestAnimationFrame(tick);
    }

    function scrollTo(value) {
      target = clamp(value);
      start();
    }

    root.classList.add('is-smooth');

    window.addEventListener('wheel', function (event) {
      if (event.ctrlKey || event.defaultPrevented) return;
      if (event.target.closest && event.target.closest('.drawer, .overlay, [data-native-scroll]')) return;
      if (isOverlayOpen()) return;

      event.preventDefault();

      var delta = event.deltaY;
      if (event.deltaMode === 1) delta *= 16;
      if (event.deltaMode === 2) delta *= window.innerHeight;

      target = clamp(target + delta);
      start();
    }, { passive: false });

    window.addEventListener('keydown', function (event) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.target.closest && event.target.closest('button, a, summary, input, textarea, select, [contenteditable]')) return;
      if (isOverlayOpen()) return;

      var step = window.innerHeight * 0.85;
      var next = null;

      switch (event.key) {
        case 'PageDown': next = target + step; break;
        case 'PageUp': next = target - step; break;
        case 'Home': next = 0; break;
        case 'End': next = maxScroll(); break;
        case 'ArrowDown': next = target + 90; break;
        case 'ArrowUp': next = target - 90; break;
        case ' ': next = target + (event.shiftKey ? -step : step); break;
        default: return;
      }

      event.preventDefault();
      scrollTo(next);
    });

    window.addEventListener('scroll', function () {
      if (animating) return;
      current = window.scrollY;
      target = current;
    }, { passive: true });

    window.addEventListener('resize', function () {
      target = clamp(target);
      current = clamp(current);
      if (!animating) {
        current = target = window.scrollY;
      }
    });

    document.addEventListener('click', function (event) {
      var link = event.target.closest('a[href^="#"]');
      if (!link) return;

      var hash = link.getAttribute('href');
      if (!hash || hash === '#') return;

      var element = hash === '#top' ? null : document.getElementById(hash.slice(1));
      var top = element ? element.getBoundingClientRect().top + window.scrollY : 0;

      event.preventDefault();
      scrollTo(top);

      if (history.pushState) history.pushState(null, '', hash);
    });

    current = target = window.scrollY;
  }

  /* ==================== REVEALS AL HACER SCROLL ==================== */
  function initReveals() {
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
    if (!items.length) return;

    Array.prototype.forEach.call(document.querySelectorAll('[data-stagger]'), function (group) {
      var children = group.querySelectorAll('[data-reveal]');
      Array.prototype.forEach.call(children, function (child, index) {
        child.style.setProperty('--reveal-delay', (index * 70) + 'ms');
      });
    });

    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (item) { item.classList.add('is-inview'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-inview');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    items.forEach(function (item) { observer.observe(item); });
  }

  /* ==================== PARALLAX ==================== */
  function initParallax() {
    var elements = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
    if (!elements.length || reduceMotion) return;

    var ticking = false;

    function update() {
      ticking = false;
      var viewport = window.innerHeight;

      elements.forEach(function (element) {
        var speed = parseFloat(element.getAttribute('data-parallax')) || 0;
        var rect = element.getBoundingClientRect();
        var center = rect.top + rect.height / 2;
        var offset = (center - viewport / 2) * speed;
        element.style.setProperty('--parallax-y', offset.toFixed(2) + 'px');
      });
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    update();
  }

  /* ==================== TEXTO PARTIDO ==================== */
  function initSplitText() {
    var elements = Array.prototype.slice.call(document.querySelectorAll('[data-split]'));
    if (!elements.length) return;

    elements.forEach(function (element) {
      if (element.getAttribute('data-split-ready')) return;

      var text = element.textContent.replace(/\s+/g, ' ').trim();
      if (!text) return;

      element.setAttribute('aria-label', text);
      element.setAttribute('data-split-ready', '');
      element.textContent = '';

      text.split(' ').forEach(function (word, index, words) {
        var outer = document.createElement('span');
        outer.className = 'split-word';
        outer.setAttribute('aria-hidden', 'true');

        var inner = document.createElement('span');
        inner.className = 'split-word__inner';
        inner.textContent = word;
        inner.style.setProperty('--word-i', index);

        outer.appendChild(inner);
        element.appendChild(outer);

        if (index < words.length - 1) {
          element.appendChild(document.createTextNode(' '));
        }
      });
    });

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach(function (element) { element.classList.add('is-inview'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-inview');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.2 });

    elements.forEach(function (element) { observer.observe(element); });
  }

  /* ==================== HERO ==================== */
  function initHero() {
    var hero = document.querySelector('[data-hero]');
    if (!hero) return;

    if (reduceMotion) {
      hero.classList.add('is-ready');
      return;
    }

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        hero.classList.add('is-ready');
      });
    });
  }

  /* ==================== FAQ ==================== */
  function initFaq() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.faq__item'));
    if (!items.length || reduceMotion) return;

    items.forEach(function (item) {
      var summary = item.querySelector('.faq__question');
      var answer = item.querySelector('.faq__answer');
      if (!summary || !answer) return;

      var closing = false;

      summary.addEventListener('click', function (event) {
        event.preventDefault();
        if (closing) return;

        if (!item.open) {
          item.classList.add('is-preparing');
          item.open = true;
          void answer.offsetHeight;
          item.classList.remove('is-preparing');
          item.classList.add('is-open');
          return;
        }

        closing = true;
        item.classList.remove('is-open');
        item.classList.add('is-closing');

        var done = false;

        function finishClose() {
          if (done) return;
          done = true;
          closing = false;
          item.open = false;
          item.classList.remove('is-closing');
          answer.removeEventListener('transitionend', onEnd);
        }

        function onEnd(event) {
          if (event.target === answer && event.propertyName === 'grid-template-rows') {
            finishClose();
          }
        }

        answer.addEventListener('transitionend', onEnd);
        window.setTimeout(finishClose, 650);
      });
    });
  }

  /* ==================== PRELOADER Y TRANSICIONES ==================== */
  function initPreloader() {
    var preloader = document.querySelector('[data-preloader]');
    if (!preloader) return;

    if (reduceMotion) {
      preloader.remove();
      return;
    }

    var storageKey = 'noentiendo:visited';
    var skipKey = 'noentiendo:skip-preloader';
    var skipping = root.classList.contains('skip-preloader');
    var firstVisit = !root.classList.contains('is-visited') && !skipping;

    if (skipping) {
      preloader.classList.add('is-done');
      preloader.setAttribute('aria-hidden', 'true');
      root.classList.remove('skip-preloader');
      root.classList.add('is-visited');
    }

    try {
      sessionStorage.setItem(storageKey, '1');
    } catch (error) {}

    var count = preloader.querySelector('[data-preloader-count]');
    var bar = preloader.querySelector('[data-preloader-bar]');
    var finished = skipping;

    function finish(delay) {
      if (finished) return;
      finished = true;
      window.setTimeout(function () {
        preloader.classList.add('is-done');
        window.setTimeout(function () {
          preloader.setAttribute('aria-hidden', 'true');
        }, 700);
      }, delay || 0);
    }

    if (!skipping) {
      if (!firstVisit) {
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            finish(60);
          });
        });
      } else {
        var duration = 1600;
        var start = null;

        function frame(now) {
          if (start === null) start = now;
          var progress = Math.max(0, Math.min(1, (now - start) / duration));
          if (count) count.textContent = String(Math.round(progress * 100)).padStart(2, '0');
          if (bar) bar.style.transform = 'scaleX(' + progress + ')';
          if (progress < 1) {
            requestAnimationFrame(frame);
          } else {
            finish(180);
          }
        }

        requestAnimationFrame(frame);
      }
    }

    preloader.addEventListener('wheel', function (event) {
      event.preventDefault();
    }, { passive: false });

    preloader.addEventListener('touchmove', function (event) {
      event.preventDefault();
    }, { passive: false });

    window.addEventListener('pageshow', function (event) {
      if (event.persisted) preloader.remove();
    });

    var leaving = false;

    document.addEventListener('click', function (event) {
      if (leaving || event.defaultPrevented) return;
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      var link = event.target.closest('a[href]');
      if (!link) return;
      if (link.target && link.target !== '_self') return;
      if (link.hasAttribute('download')) return;

      var url;
      try {
        url = new URL(link.href, window.location.href);
      } catch (error) {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.protocol !== 'http:' && url.protocol !== 'https:' && url.protocol !== 'file:') return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;

      if (link.hasAttribute('data-no-preloader')) {
        try {
          sessionStorage.setItem(skipKey, '1');
        } catch (error) {}
        return;
      }

      event.preventDefault();
      leaving = true;
      try {
        sessionStorage.setItem(storageKey, '1');
      } catch (error) {}
      preloader.classList.remove('is-done');
      preloader.classList.add('is-covering');
      preloader.removeAttribute('aria-hidden');

      window.setTimeout(function () {
        window.location.href = url.href;
      }, 360);

      window.setTimeout(function () {
        if (!leaving) return;
        leaving = false;
        preloader.classList.remove('is-covering');
        preloader.classList.add('is-done');
        preloader.setAttribute('aria-hidden', 'true');
      }, 2500);
    });
  }

  initSmoothScroll();
  initParallax();
  initSplitText();
  initHero();
  initReveals();
  initFaq();
  initPreloader();

  window.NoentiendoMotion = { reveal: initReveals };
})();
