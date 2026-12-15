/* =========================================================================
   MAIN PAGE — data.js 를 읽어 각 섹션을 렌더링합니다.
   ========================================================================= */
(function () {
  'use strict';
  var UI = window.UI, D = UI.data, esc = UI.esc;

  /* 이미지가 없을 때: 가짜 이미지 대신 제목을 크게 쓴 타이포 카드 */
  function cardMedia(p, src, alt) {
    if (src) {
      // 이미지를 불러오지 못하면(외부 링크 변경 등) 아래의 타이포 카드가 대신 보임
      return UI.typeCover(p) +
        '<img src="' + esc(src) + '" alt="' + esc(alt || '') + '" loading="lazy" decoding="async" onerror="this.remove()"' +
        (p.thumbPosition ? ' style="object-position:' + esc(p.thumbPosition) + '"' : '') + '>';
    }
    return UI.typeCover(p);
  }
  UI.cardMedia = cardMedia;

  /* ---------- HERO STATS ---------- */
  function renderStats() {
    var el = document.getElementById('heroStats');
    if (!el) return;
    var games = D.projects.filter(function (p) { return p.type === 'GAME'; }).length;
    var shipped = D.projects.filter(function (p) { return (p.badges || []).join(' ').indexOf('Steam') > -1; }).length;
    var stats = [
      { n: String(D.projects.length).padStart(2, '0'), t: 'Projects' },
      { n: String(games).padStart(2, '0'), t: 'Games' }
    ];
    if (shipped) stats.push({ n: String(shipped).padStart(2, '0'), t: 'Steam 출시' });
    stats.push({ n: 'Unity · Web', t: 'Main Tools', wide: true });
    el.innerHTML = stats.map(function (s) {
      return '<li' + (s.wide ? ' class="is-wide"' : '') + '><strong>' + esc(s.n) + '</strong><span>' + esc(s.t) + '</span></li>';
    }).join('');
  }

  /* ---------- WORKS — 카드 그리드 + 필터 ---------- */
  function renderWorks() {
    var list = document.getElementById('worksList');
    if (!list) return;

    list.innerHTML = D.projects.map(function (p, i) {
      var badges = (p.badges || []).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('');
      return '<article class="card reveal" style="--d:' + (i % 2 * 0.08) + 's" data-type="' + esc(p.type || '') + '">' +
        '<button class="card__hit" data-work="' + esc(p.id) + '" aria-haspopup="dialog" aria-label="' + esc(p.title) + ' 요약 보기">' +
          '<div class="card__media">' +
            cardMedia(p, p.thumb || p.cover, p.coverAlt) +
            (badges ? '<ul class="card__badges">' + badges + '</ul>' : '') +
            '<span class="card__more">자세히 보기 +</span>' +
          '</div>' +
          '<div class="card__body">' +
            '<div class="card__row">' +
              '<h3 class="card__title">' + esc(p.title) + '</h3>' +
              '<span class="card__year">' + esc(p.year || '') + '</span>' +
            '</div>' +
            '<p class="card__summary">' + esc(p.summary) + '</p>' +
            '<p class="card__meta">' + esc(p.category) + (p.stack ? '<i></i>' + esc(p.stack) : '') + '</p>' +
          '</div>' +
        '</button>' +
      '</article>';
    }).join('');

    /* filters (type 값에서 자동 생성) */
    var fwrap = document.getElementById('workFilters');
    var types = [];
    D.projects.forEach(function (p) { if (p.type && types.indexOf(p.type) < 0) types.push(p.type); });
    if (fwrap) {
      if (types.length < 2) { fwrap.remove(); }
      else {
        fwrap.innerHTML = ['ALL'].concat(types).map(function (t, i) {
          var n = t === 'ALL' ? D.projects.length : D.projects.filter(function (p) { return p.type === t; }).length;
          return '<button class="filter' + (i === 0 ? ' is-active' : '') + '" data-wf="' + esc(t) + '" role="tab" aria-selected="' + (i === 0) + '">' +
            (t === 'ALL' ? '전체' : esc(t)) + ' <sup>' + n + '</sup></button>';
        }).join('');
        fwrap.addEventListener('click', function (e) {
          var btn = e.target.closest('.filter');
          if (!btn) return;
          var t = btn.getAttribute('data-wf');
          fwrap.querySelectorAll('.filter').forEach(function (b) {
            b.classList.toggle('is-active', b === btn); b.setAttribute('aria-selected', String(b === btn));
          });
          list.querySelectorAll('.card').forEach(function (c) {
            c.classList.toggle('is-hidden', t !== 'ALL' && c.getAttribute('data-type') !== t);
          });
        });
      }
    }

    list.addEventListener('click', function (e) {
      var hit = e.target.closest('[data-work]');
      if (hit) QuickView.open(hit.getAttribute('data-work'), hit);
    });
  }

  /* ---------- QUICK VIEW 패널 ---------- */
  var QuickView = (function () {
    var root, body, panel, last = null;

    function html(p) {
      var links = (p.links || []).filter(function (l) { return l.url; });
      var facts = (p.facts || []).filter(function (f) { return f.value; });
      var hl = (p.highlights || []).filter(Boolean);
      var btns = links.map(function (l, i) {
        return '<a class="btn' + ((l.primary || i === 0) ? ' btn--primary' : '') + '" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + ' <span aria-hidden="true">↗</span></a>';
      }).join('');
      return '<figure class="qv__cover">' + cardMedia(p, p.cover || p.thumb, p.coverAlt) + '</figure>' +
        '<div class="qv__content">' +
          '<ul class="qv__badges">' + (p.badges || []).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' +
          '<h2 class="qv__title" id="qvTitle">' + esc(p.title) + '</h2>' +
          '<p class="qv__kr">' + (p.titleKr && p.titleKr !== p.title ? esc(p.titleKr) + ' · ' : '') + esc(p.category) + (p.year ? ' · ' + esc(p.year) : '') + '</p>' +
          '<div class="qv__actions">' + btns +
            '<a class="btn' + (btns ? '' : ' btn--primary') + '" href="project.html?id=' + esc(p.id) + '">상세 페이지 <span aria-hidden="true">→</span></a>' +
          '</div>' +
          '<p class="qv__summary">' + esc(p.overview || p.summary) + '</p>' +
          (facts.length ? '<dl class="qv__facts">' + facts.map(function (f) {
            return '<div><dt>' + esc(f.label) + '</dt><dd>' + esc(f.value) + '</dd></div>';
          }).join('') + '</dl>' : '') +
          (hl.length ? '<h3 class="label">핵심 포인트</h3><ul class="qv__hl">' + hl.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>' : '') +
        '</div>';
    }
    function open(id, from) {
      var p = UI.projectById(id);
      if (!p || !root) return;
      last = from || document.activeElement;
      body.innerHTML = html(p);
      panel.scrollTop = 0;
      root.hidden = false;
      document.body.classList.add('is-locked');
      requestAnimationFrame(function () { root.classList.add('is-open'); panel.focus(); });
      history.replaceState(null, '', '#work=' + id);
    }
    function close() {
      if (!root || root.hidden) return;
      root.classList.remove('is-open');
      document.body.classList.remove('is-locked');
      setTimeout(function () { root.hidden = true; }, 400);
      history.replaceState(null, '', location.pathname + location.search + '#works');
      if (last) last.focus({ preventScroll: true });
    }
    function init() {
      root = document.getElementById('quickView');
      if (!root) return;
      body = document.getElementById('qvBody');
      panel = root.querySelector('.qv__panel');
      root.addEventListener('click', function (e) { if (e.target.closest('[data-qv="close"]')) close(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
      var m = location.hash.match(/^#work=([\w-]+)/);
      if (m) setTimeout(function () {
        document.getElementById('works').scrollIntoView();
        open(m[1]);
      }, 300);
    }
    return { init: init, open: open };
  })();

  /* ---------- EXPERIENCE ---------- */
  function renderTimeline() {
    var el = document.getElementById('timeline');
    if (!el) return;
    var anyYear = D.experience.some(function (x) { return x.year; });
    el.classList.toggle('no-years', !anyYear);
    el.innerHTML = D.experience.map(function (x, i) {
      var ach = (x.achievements || []).filter(Boolean);
      return '<li class="timeline__item reveal" style="--d:' + (i * 0.05) + 's">' +
        '<span class="timeline__year">' + esc(x.year || '') + '</span>' +
        '<div class="timeline__main">' +
          '<h3 class="timeline__title">' + esc(x.title) + '</h3>' +
          (x.org ? '<p class="timeline__org">' + esc(x.org) + '</p>' : '') +
        '</div>' +
        '<div class="timeline__body"><p>' + esc(x.desc) + '</p>' +
          (ach.length ? '<ul>' + ach.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul>' : '') +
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
        return p ? '<a href="#work=' + esc(id) + '" data-open="' + esc(id) + '">' + esc(p.title) + '</a>' : '';
      }).join('');
      return '<article class="skill reveal" style="--d:' + (i * 0.06) + 's">' +
        '<h3 class="skill__group">' + esc(s.group) + '</h3>' +
        '<ul class="chips skill__tools">' + s.tools.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
        '<ul class="skill__uses">' + s.uses.map(function (u) { return '<li>' + esc(u) + '</li>'; }).join('') + '</ul>' +
        (projects ? '<p class="skill__projects"><span>활용 작품</span>' + projects + '</p>' : '') +
      '</article>';
    }).join('');
    el.addEventListener('click', function (e) {
      var a = e.target.closest('[data-open]');
      if (!a) return;
      e.preventDefault();
      QuickView.open(a.getAttribute('data-open'), a);
    });
  }

  /* ---------- CONTACT ---------- */
  function renderContact() {
    var el = document.getElementById('contactGrid');
    if (!el) return;
    var c = D.contact || {};
    var socials = (c.socials || []).filter(function (s) { return s.url; });
    var html = '';
    html += '<div class="contact__card">' +
      '<span class="label">이메일</span>' +
      (c.email
        ? '<a class="contact__email" href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>'
        : '<span class="contact__email is-todo">이메일 준비 중</span>') +
    '</div>';
    if (socials.length) {
      html += '<div class="contact__card"><span class="label">채널</span><ul class="contact__links">' +
        socials.map(function (s) {
          return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) + ' <span aria-hidden="true">↗</span></a></li>';
        }).join('') + '</ul></div>';
    }
    var live = D.projects.filter(function (p) { return p.links && p.links[0] && p.links[0].url; });
    if (live.length) {
      html += '<div class="contact__card"><span class="label">바로 보기</span><ul class="contact__links">' +
        live.map(function (p) {
          return '<li><a href="' + esc(p.links[0].url) + '" target="_blank" rel="noopener noreferrer">' + esc(p.title) + ' <span aria-hidden="true">↗</span></a></li>';
        }).join('') + '</ul></div>';
    }
    el.innerHTML = html;
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderStats();
    renderWorks();
    QuickView.init();
    renderTimeline();
    renderSkills();
    renderContact();
    UI.fitText();
    UI.observeReveal();
  });
})();
