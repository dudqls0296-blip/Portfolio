/* =========================================================================
   MAIN PAGE — data.js 를 읽어 각 섹션을 렌더링합니다.
   ========================================================================= */
(function () {
  'use strict';
  var UI = window.UI, D = UI.data, esc = UI.esc;

  var CAT_LABEL = { '3d': '3D', uiux: 'UI / UX', graphic: 'GRAPHIC', web: 'WEB' };

  /* ---------- SELECTED WORKS ---------- */
  function renderWorks() {
    var list = document.getElementById('worksList');
    if (!list) return;
    var featured = D.projects.filter(function (p) { return p.featured; });
    var rest = D.projects.filter(function (p) { return !p.featured; });
    var html = '';

    featured.forEach(function (p) {
      html +=
        '<article class="work work--featured reveal">' +
          '<a href="project.html?id=' + esc(p.id) + '" aria-label="' + esc(p.title) + ' 프로젝트 자세히 보기">' +
            '<div class="work__media">' +
              UI.media(p.cover, p.coverAlt, { w: 1920, h: 1080, path: 'assets/images/projects/' + p.id + '/' }) +
              '<div class="work__overlay">' +
                '<h3 class="work__bigtitle" data-fit><small>PROJECT ' + esc(p.number) + ' — ' + esc(p.category) + '</small>' + esc(p.title) + '</h3>' +
                '<span class="mono" style="color:var(--accent)">VIEW CASE <span class="work__arrow">→</span></span>' +
              '</div>' +
              '<span class="work__cursor mono">VIEW</span>' +
            '</div>' +
          '</a>' +
          '<dl class="work__info">' +
            '<div class="work__spec work__spec--wide"><dt class="mono">OVERVIEW</dt><dd>' + esc(p.summary) + (p.titleKr ? ' — ' + esc(p.titleKr) : '') + '</dd></div>' +
            '<div class="work__spec"><dt class="mono">ROLE</dt><dd>' + esc(p.role || '—') + '</dd></div>' +
            '<div class="work__spec"><dt class="mono">YEAR</dt><dd>' + esc(p.year || '—') + '</dd></div>' +
            '<div class="work__spec work__spec--wide" style="grid-column:1/-1"><dt class="mono">SCOPE</dt><dd><ul class="work__tags">' +
              (p.tags || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') +
            '</ul></dd></div>' +
          '</dl>' +
          '<div class="work__actions">' +
            '<a class="btn btn--primary" href="project.html?id=' + esc(p.id) + '">프로젝트 설명 보기 <span aria-hidden="true">→</span></a>' +
            (p.links || []).filter(function (l) { return l.url; }).slice(0, 1).map(function (l) {
              return '<a class="btn" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + ' <span aria-hidden="true">↗</span></a>';
            }).join('') +
          '</div>' +
        '</article>';
    });

    rest.forEach(function (p, i) {
      var variant = i % 2 === 0 ? 'work--a' : 'work--b';
      html +=
        '<article class="work ' + variant + ' reveal">' +
          '<a href="project.html?id=' + esc(p.id) + '">' +
            '<div class="work__media">' +
              UI.media(p.cover, p.coverAlt, { w: 1440, h: 900, label: p.title + ' — COVER', path: 'assets/images/projects/' + p.id + '/cover.jpg' }) +
              '<span class="work__cursor mono">VIEW</span>' +
            '</div>' +
            '<div class="work__info">' +
              '<span class="work__no mono">' + esc(p.number) + '</span>' +
              '<h3 class="work__title">' + esc(p.title) + ' <span class="work__arrow">→</span></h3>' +
              '<span class="work__cat mono">' + esc(p.category) + (p.year ? ' · ' + esc(p.year) : '') + '</span>' +
              '<p class="work__summary">' + esc(p.summary) + '</p>' +
            '</div>' +
          '</a>' +
        '</article>';
    });

    list.innerHTML = html;
    var count = document.getElementById('worksCount');
    if (count) count.textContent = String(D.projects.length).padStart(2, '0');
  }

  /* ---------- CREATIVE ARCHIVE ---------- */
  function renderArchive() {
    var grid = document.getElementById('archiveGrid');
    if (!grid) return;

    grid.innerHTML = D.archive.map(function (a, i) {
      var size = a.size === 'wide' ? ' tile--wide' : a.size === 'tall' ? ' tile--tall' : '';
      return '<button class="tile' + size + '" data-cat="' + esc(a.category) + '" data-index="' + i + '"' +
        (a.image ? '' : ' disabled') + ' aria-label="' + esc(a.title) + (a.image ? ' 크게 보기' : ' (이미지 준비 중)') + '">' +
          UI.media(a.image, a.title, { label: 'PLACEHOLDER — ' + (CAT_LABEL[a.category] || ''), path: 'assets/images/archive/' }) +
          '<span class="tile__cap"><strong>' + esc(a.title) + '</strong><span class="mono">' + esc(CAT_LABEL[a.category] || '') + '</span></span>' +
        '</button>';
    }).join('');

    // counts
    document.querySelectorAll('.filter').forEach(function (b) {
      var f = b.getAttribute('data-filter');
      var n = f === 'all' ? D.archive.length : D.archive.filter(function (a) { return a.category === f; }).length;
      b.querySelector('sup').textContent = String(n).padStart(2, '0');
    });

    var current = 'all';
    var visible = function () {
      return D.archive
        .map(function (a, i) { return { src: a.image, title: a.title, desc: a.desc, i: i, cat: a.category }; })
        .filter(function (x) { return current === 'all' || x.cat === current; });
    };

    document.querySelector('.filters').addEventListener('click', function (e) {
      var btn = e.target.closest('.filter');
      if (!btn || btn.classList.contains('is-active')) return;
      current = btn.getAttribute('data-filter');
      document.querySelectorAll('.filter').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      var tiles = grid.querySelectorAll('.tile');
      tiles.forEach(function (t) {
        var show = current === 'all' || t.getAttribute('data-cat') === current;
        t.classList.toggle('is-hidden', !show);
        if (show) t.classList.add('is-entering');
      });
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          var k = 0;
          tiles.forEach(function (t) {
            if (!t.classList.contains('is-hidden')) {
              t.style.transitionDelay = (k++ * 0.05) + 's';
              t.classList.remove('is-entering');
            }
          });
          setTimeout(function () { tiles.forEach(function (t) { t.style.transitionDelay = ''; }); }, 900);
        });
      });
    });

    grid.addEventListener('click', function (e) {
      var tile = e.target.closest('.tile');
      if (!tile || tile.disabled) return;
      var idx = Number(tile.getAttribute('data-index'));
      var list = visible().filter(function (x) { return x.src; });
      var start = 0;
      list.forEach(function (x, k) { if (x.i === idx) start = k; });
      UI.Lightbox.open(list, start);
    });
  }

  /* ---------- EXPERIENCE ---------- */
  function renderTimeline() {
    var el = document.getElementById('timeline');
    if (!el) return;
    el.innerHTML = D.experience.map(function (x, i) {
      var ach = (x.achievements || []).filter(Boolean);
      return '<li class="timeline__item reveal" style="--d:' + (i * 0.06) + 's">' +
        '<span class="timeline__year mono' + (x.year ? '' : ' is-empty') + '">' + esc(x.year || 'YYYY — YYYY') + '</span>' +
        '<h3 class="timeline__title">' + esc(x.title) + (x.org ? '<span class="timeline__org">' + esc(x.org) + '</span>' : '') + '</h3>' +
        '<div class="timeline__body"><p>' + esc(x.desc) + '</p>' +
          (ach.length
            ? '<ul>' + ach.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul>'
            : '<p class="timeline__todo mono">ACHIEVEMENTS — TO BE ADDED</p>') +
        '</div>' +
      '</li>';
    }).join('');
  }

  /* ---------- SKILLS ---------- */
  function renderSkills() {
    var el = document.getElementById('skillsGrid');
    if (!el) return;
    el.innerHTML = D.skills.map(function (s, i) {
      var projects = (s.projects || []).map(function (id) {
        var p = UI.projectById(id);
        return p ? '<a class="mono" href="project.html?id=' + esc(id) + '">' + esc(p.title) + '</a>' : '';
      }).join('');
      return '<article class="skill reveal" style="--d:' + (i * 0.08) + 's">' +
        '<span class="skill__no mono">0' + (i + 1) + '</span>' +
        '<h3 class="skill__group">' + esc(s.group) + '</h3>' +
        '<ul class="skill__tools">' + s.tools.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
        '<ul class="skill__uses">' + s.uses.map(function (u) { return '<li>' + esc(u) + '</li>'; }).join('') + '</ul>' +
        (projects ? '<div class="skill__projects"><span class="mono" style="color:var(--text-2)">USED IN</span>' + projects + '</div>' : '') +
      '</article>';
    }).join('');
  }

  /* ---------- CONTACT ---------- */
  function renderContact() {
    var el = document.getElementById('contactGrid');
    if (!el) return;
    var c = D.contact || {};
    var link = function (label, url) {
      return url
        ? '<li><a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + '<span>↗</span></a></li>'
        : '<li><span>' + esc(label) + '<span class="mono">TBA</span></span></li>';
    };
    el.innerHTML =
      '<div class="contact__block contact__block--email reveal">' +
        '<span class="mono">EMAIL</span>' +
        (c.email
          ? '<a class="contact__email" href="mailto:' + esc(c.email) + '">' + esc(c.email) + ' <span>↗</span></a>'
          : '<span class="contact__email is-todo">your.email@example.com</span>') +
      '</div>' +
      '<div class="contact__block reveal" style="--d:.08s"><span class="mono">SOCIAL</span><ul class="contact__links">' +
        (c.socials || []).map(function (s) { return link(s.label, s.url); }).join('') +
      '</ul></div>' +
      '<div class="contact__block reveal" style="--d:.16s"><span class="mono">' + esc(c.name || 'KIM YOUNGBIN') + '</span><ul class="contact__links">' +
        link(c.portfolio ? c.portfolio.label : 'PORTFOLIO PDF', c.portfolio ? c.portfolio.url : '') +
        D.projects.filter(function (p) { return p.links && p.links[0]; }).map(function (p) { return link(p.title, p.links[0].url); }).join('') +
      '</ul></div>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderWorks();
    renderArchive();
    renderTimeline();
    renderSkills();
    renderContact();
    UI.fitText();
    UI.observeReveal();
  });
})();
