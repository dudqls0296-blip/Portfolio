/* =========================================================================
   PROJECT DETAIL — project.html?id=<project id>
   1. 대표 이미지  2. OVERVIEW  3. BACKGROUND  4. MY ROLE
   5. TOOLS & TECHNOLOGY  6. DESIGN PROCESS  7. FINAL RESULT  8. PROJECT LINK
   ========================================================================= */
(function () {
  'use strict';
  var UI = window.UI, D = UI.data, esc = UI.esc;
  var TODO = '<p class="pd-empty mono">TO BE ADDED — js/data.js 에서 입력하세요</p>';

  function block(no, label, body) {
    return '<section class="pd-block reveal">' +
      '<h2 class="pd-block__label mono"><b>' + no + '</b>' + label + '</h2>' +
      '<div class="pd-block__body">' + body + '</div>' +
    '</section>';
  }

  function render(p) {
    var idx = D.projects.indexOf(p);
    var next = D.projects[(idx + 1) % D.projects.length];

    document.title = p.title + ' — KIM YOUNGBIN';
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', p.title + ' — ' + p.summary);
    var og = document.querySelector('meta[property="og:title"]');
    if (og) og.setAttribute('content', p.title + ' — KIM YOUNGBIN');
    if (p.cover) {
      var ogi = document.querySelector('meta[property="og:image"]');
      if (ogi) ogi.setAttribute('content', new URL(p.cover, location.href).href);
    }

    var html = '';

    /* 1. HERO — 제목 · 바로가기 버튼 · 한눈에 보기 · 대표 이미지 */
    var links = (p.links || []).filter(function (l) { return l.url; });
    var actions = links.map(function (l, i) {
      var primary = l.primary || i === 0;
      return '<a class="btn' + (primary ? ' btn--primary' : '') + '" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' +
        esc(l.label) + ' <span aria-hidden="true">↗</span></a>';
    }).join('');
    if (p.video) actions += '<a class="btn" href="#trailer">트레일러 보기 <span aria-hidden="true">↓</span></a>';

    var facts = (p.facts || []).filter(function (f) { return f.value; });
    var hl = (p.highlights || []).filter(Boolean);
    var glance = (facts.length || hl.length)
      ? '<div class="pd-glance">' +
          (facts.length ? '<dl class="pd-facts">' + facts.map(function (f) {
            return '<div><dt class="mono">' + esc(f.label) + '</dt><dd>' + esc(f.value) + '</dd></div>';
          }).join('') + '</dl>' : '') +
          (hl.length ? '<div class="pd-highlights"><p class="mono">KEY POINTS · 핵심</p><ol>' + hl.map(function (h, i) {
            return '<li><span class="mono">0' + (i + 1) + '</span>' + esc(h) + '</li>';
          }).join('') + '</ol></div>' : '') +
        '</div>'
      : '';

    html +=
      '<section class="pd-hero">' +
        '<a class="pd-back mono" href="index.html#works">← BACK TO WORKS</a>' +
        '<div class="pd-meta mono"><span>PROJECT ' + esc(p.number) + '</span><span>' + esc(p.category) + '</span>' +
          (p.year ? '<span>' + esc(p.year) + '</span>' : '') + '</div>' +
        '<h1 class="pd-title" data-fit>' + esc(p.title) + '</h1>' +
        '<p class="pd-summary">' + (p.titleKr && p.titleKr !== p.title ? '<b>' + esc(p.titleKr) + '</b> — ' : '') + esc(p.summary) + '</p>' +
        (actions ? '<div class="pd-actions">' + actions + '</div>' : '') +
        glance +
        '<figure class="pd-cover">' + UI.media(p.cover, p.coverAlt, { eager: true, w: 1920, h: 1080, label: 'PROJECT COVER IMAGE', path: 'assets/images/projects/' + p.id + '/cover.jpg' }) + '</figure>' +
      '</section>';

    /* 2. OVERVIEW */
    html += block('01', 'OVERVIEW · 개요', p.overview ? '<p class="pd-lead">' + esc(p.overview) + '</p>' : TODO);

    /* 3. BACKGROUND */
    html += block('02', 'BACKGROUND · 기획 배경', p.background ? '<p class="pd-text">' + esc(p.background) + '</p>' : TODO);

    /* 4. MY ROLE */
    html += block('03', 'MY ROLE · 담당 역할', (p.myRole && p.myRole.length)
      ? '<ul class="pd-roles">' + p.myRole.map(function (r) {
          return '<li><strong>' + esc(r.title) + '</strong><p>' + esc(r.text) + '</p></li>';
        }).join('') + '</ul>'
      : TODO);

    /* 5. TOOLS */
    html += block('04', 'TOOLS · 사용 도구', (p.tools && p.tools.length)
      ? '<ul class="pd-tools">' + p.tools.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'
      : TODO);

    /* 6. PROCESS */
    html += block('05', 'PROCESS · 제작 과정', (p.process && p.process.length)
      ? '<ol class="pd-process">' + p.process.map(function (s) {
          return '<li><span class="mono">' + esc(s.step) + '</span><strong>' + esc(s.title) + '</strong><p>' + esc(s.text) + '</p></li>';
        }).join('') + '</ol>'
      : TODO);

    /* gallery */
    if (p.gallery && p.gallery.length) {
      html += '<section class="pd-gallery" aria-label="프로젝트 이미지">' +
        p.gallery.map(function (g, i) {
          return '<button class="tile reveal" data-g="' + i + '" aria-label="' + esc(g.caption) + ' 크게 보기">' +
            UI.media(g.src, g.caption) +
            '<span class="tile__cap"><strong>' + esc(g.caption) + '</strong><span class="mono">' + String(i + 1).padStart(2, '0') + '</span></span>' +
          '</button>';
        }).join('') +
      '</section>';
    }

    /* video */
    if (p.video) {
      html += '<section class="pd-video reveal" id="trailer" aria-label="영상">' +
        '<p class="mono" style="color:var(--text-2);margin-bottom:18px">TRAILER</p>' +
        '<video controls preload="none" playsinline' + (p.videoPoster ? ' poster="' + esc(p.videoPoster) + '"' : '') + '>' +
          '<source src="' + esc(p.video) + '" type="video/mp4">' +
        '</video>' +
      '</section>';
    }

    /* 7. RESULT */
    html += block('06', 'RESULT · 결과', p.result ? '<p class="pd-lead">' + esc(p.result) + '</p>' : TODO);

    /* 8. LINKS */
    html += block('07', 'LINK · 바로가기', (p.links && p.links.length)
      ? '<div class="pd-links">' + p.links.map(function (l) {
          return l.url
            ? '<a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + '<span>↗</span></a>'
            : '<span>' + esc(l.label) + '<span class="mono">TBA</span></span>';
        }).join('') + '</div>'
      : TODO);

    /* next */
    if (next && next !== p) {
      html += '<a class="pd-next reveal" href="project.html?id=' + esc(next.id) + '">' +
        '<span class="mono">NEXT PROJECT — ' + esc(next.number) + '</span><strong>' + esc(next.title) + ' →</strong></a>';
    }

    document.getElementById('main').innerHTML = html;
    UI.fitText();

    var gal = document.querySelector('.pd-gallery');
    if (gal) {
      var items = p.gallery.map(function (g) { return { src: g.src, title: p.title, desc: g.caption }; });
      gal.addEventListener('click', function (e) {
        var t = e.target.closest('[data-g]');
        if (t) UI.Lightbox.open(items, Number(t.getAttribute('data-g')));
      });
    }
  }

  function renderNotFound() {
    document.getElementById('main').innerHTML =
      '<section class="pd-hero" style="min-height:70vh">' +
        '<a class="pd-back mono" href="index.html#works">← BACK TO WORKS</a>' +
        '<h1 class="pd-title">NOT FOUND.<small>요청한 프로젝트를 찾을 수 없습니다.</small></h1>' +
      '</section>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var id = new URLSearchParams(location.search).get('id');
    var p = id ? UI.projectById(id) : D.projects[0];
    if (p) render(p); else renderNotFound();
    UI.observeReveal();
  });
})();
