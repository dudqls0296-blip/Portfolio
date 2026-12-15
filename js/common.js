/* =========================================================================
   COMMON — 메인/상세 페이지 공통 기능
   Navigation · Mobile menu · Scroll reveal · Back to top · Lightbox · helpers
   ========================================================================= */
(function () {
  'use strict';

  var UI = {};
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- helpers ---------- */
  UI.esc = function (str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };

  /** 이미지 또는 교체 가능한 플레이스홀더 */
  UI.media = function (src, alt, opts) {
    opts = opts || {};
    if (src) {
      return '<img src="' + UI.esc(src) + '" alt="' + UI.esc(alt || '') + '"' +
        (opts.eager ? ' fetchpriority="high"' : ' loading="lazy"') +
        ' decoding="async"' +
        (opts.w ? ' width="' + opts.w + '" height="' + opts.h + '"' : '') + '>';
    }
    return '<div class="placeholder"><span class="mono">' + UI.esc(opts.label || 'IMAGE PLACEHOLDER') + '</span>' +
      (opts.path ? '<small class="mono">' + UI.esc(opts.path) + '</small>' : '') + '</div>';
  };

  /** 이미지가 없을 때: 가짜 이미지 대신 제목을 크게 쓴 타이포 카드 */
  UI.typeCover = function (p) {
    return '<div class="type-cover"><span class="type-cover__kicker">' + UI.esc(p.category || '') + '</span>' +
      '<strong>' + UI.esc(p.title) + '</strong>' +
      (p.titleKr && p.titleKr !== p.title ? '<span class="type-cover__kr">' + UI.esc(p.titleKr) + '</span>' : '') + '</div>';
  };

  UI.data = window.PORTFOLIO || { projects: [], archive: [], experience: [], skills: [], contact: {} };
  // 준비 중(draft) 작품은 사이트 어디에도 표시하지 않음
  UI.data.projects = (UI.data.projects || []).filter(function (p) { return !p.draft; });

  UI.projectById = function (id) {
    for (var i = 0; i < UI.data.projects.length; i++) {
      if (UI.data.projects[i].id === id) return UI.data.projects[i];
    }
    return null;
  };

  /* ---------- navigation ---------- */
  function initNav() {
    var nav = document.getElementById('nav');
    var toggle = document.getElementById('navToggle');
    var menu = document.getElementById('navMenu');
    if (!nav) return;

    var onScroll = function () {
      nav.classList.toggle('is-scrolled', window.scrollY > 24);
      var top = document.getElementById('toTop');
      if (top) top.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.9);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toggle && menu) {
      var setOpen = function (open) {
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
        menu.classList.toggle('is-open', open);
        document.body.classList.toggle('is-locked', open);
      };
      toggle.addEventListener('click', function () {
        setOpen(toggle.getAttribute('aria-expanded') !== 'true');
      });
      menu.addEventListener('click', function (e) {
        if (e.target.closest('a')) setOpen(false);
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menu.classList.contains('is-open')) setOpen(false);
      });
      window.addEventListener('resize', function () {
        if (window.innerWidth > 900 && menu.classList.contains('is-open')) setOpen(false);
      });
    }
  }

  /* ---------- active navigation (main page) ---------- */
  function initActiveNav() {
    var links = document.querySelectorAll('[data-nav]');
    var sections = document.querySelectorAll('[data-section]');
    if (!links.length || !sections.length || !('IntersectionObserver' in window)) return;

    var setActive = function (id) {
      links.forEach(function (a) {
        var on = a.getAttribute('data-nav') === id;
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { io.observe(s); });
  }

  /* ---------- scroll reveal ---------- */
  UI.observeReveal = function (root) {
    var els = (root || document).querySelectorAll('.reveal:not(.is-in)');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    if (!UI._revealIO) {
      UI._revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            UI._revealIO.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    }
    els.forEach(function (el) { UI._revealIO.observe(el); });
  };

  /* ---------- back to top ---------- */
  function initToTop() {
    var btn = document.getElementById('toTop');
    if (!btn) return;
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- lightbox ---------- */
  UI.Lightbox = (function () {
    var el, img, title, desc, index, items = [], cur = 0, lastFocus = null;

    function render(swap) {
      var it = items[cur];
      if (!it) return;
      var apply = function () {
        img.src = it.src;
        img.alt = it.title || '';
        title.textContent = it.title || '';
        desc.textContent = it.desc || '';
        index.textContent = String(cur + 1).padStart(2, '0') + ' / ' + String(items.length).padStart(2, '0');
      };
      if (swap && !reduceMotion) {
        img.classList.add('is-swapping');
        setTimeout(function () {
          apply();
          var done = function () { img.classList.remove('is-swapping'); };
          if (img.complete) requestAnimationFrame(done); else img.onload = done;
        }, 220);
      } else apply();
    }
    function open(list, start) {
      items = list.filter(function (x) { return x.src; });
      if (!items.length) return;
      cur = Math.max(0, Math.min(start || 0, items.length - 1));
      lastFocus = document.activeElement;
      render(false);
      el.hidden = false;
      document.body.classList.add('is-locked');
      requestAnimationFrame(function () { el.classList.add('is-open'); });
      el.querySelector('[data-lb="close"]').focus();
    }
    function close() {
      el.classList.remove('is-open');
      document.body.classList.remove('is-locked');
      setTimeout(function () { el.hidden = true; }, 350);
      if (lastFocus) lastFocus.focus();
    }
    function step(d) {
      if (items.length < 2) return;
      cur = (cur + d + items.length) % items.length;
      render(true);
    }
    function init() {
      el = document.getElementById('lightbox');
      if (!el) return;
      img = document.getElementById('lbImg');
      title = document.getElementById('lbTitle');
      desc = document.getElementById('lbDesc');
      index = document.getElementById('lbIndex');
      el.addEventListener('click', function (e) {
        var a = e.target.closest('[data-lb]');
        if (a) {
          var act = a.getAttribute('data-lb');
          if (act === 'close') close();
          if (act === 'prev') step(-1);
          if (act === 'next') step(1);
        } else if (e.target === el || e.target.classList.contains('lightbox__media')) close();
      });
      document.addEventListener('keydown', function (e) {
        if (el.hidden) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'Tab') { // focus trap
          var f = el.querySelectorAll('button');
          var first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      });
      // touch swipe
      var sx = null;
      el.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
      el.addEventListener('touchend', function (e) {
        if (sx === null) return;
        var dx = e.changedTouches[0].clientX - sx;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        sx = null;
      });
    }
    return { init: init, open: open };
  })();

  /* ---------- fit display type ----------
     [data-fit] 요소 안의 긴 단어가 화면 폭을 넘지 않도록 글자 크기를 줄입니다.
     (웹폰트 폭이 환경마다 달라도 대형 타이포가 잘리지 않게 하는 안전장치) */
  UI.fitText = function () {
    document.querySelectorAll('[data-fit]').forEach(function (el) {
      el.style.fontSize = '';
      var parts = [el].concat(Array.prototype.slice.call(el.querySelectorAll('span')));
      var overflow = function () {
        for (var i = 0; i < parts.length; i++) {
          if (parts[i].scrollWidth > parts[i].clientWidth + 1 && parts[i].clientWidth > 0) return true;
        }
        return false;
      };
      var size = parseFloat(getComputedStyle(el).fontSize), n = 0;
      while (overflow() && n < 24) {
        size *= 0.96; el.style.fontSize = size + 'px'; n++;
      }
    });
  };
  function initFit() {
    UI.fitText();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(UI.fitText);
    var t;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(UI.fitText, 120); });
  }

  /* ---------- boot ---------- */
  document.documentElement.classList.remove('no-js');
  document.addEventListener('DOMContentLoaded', function () {
    initNav();
    initActiveNav();
    initToTop();
    UI.Lightbox.init();
    initFit();
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { document.body.classList.add('is-loaded'); });
    });
  });

  window.UI = UI;
})();
