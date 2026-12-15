(function (window) {
  'use strict';

  var RTD = window.RTD = window.RTD || {};

  function esc(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pad2(num) {
    var n = parseInt(num, 10);
    if (isNaN(n)) return '00';
    return n < 10 ? '0' + n : String(n);
  }

  function getImg(kind, key, idx) {
    if (typeof RTD.getImage === 'function') {
      return RTD.getImage(kind, key, idx) || '';
    }
    return '';
  }

  var state = {
    universe: 'ALL',
    query: ''
  };

  var UNIVERSES = [
    { id: 'ALL', label: 'ทั้งหมด', color: '#10b981' },
    { id: 'Earth-616', label: 'Earth-616', color: '#ef4444' },
    { id: 'Earth-828', label: 'Earth-828', color: '#38bdf8' },
    { id: 'Earth-10005', label: 'Earth-10005', color: '#facc15' },
    { id: 'TVA', label: 'TVA', color: '#10b981' }
  ];

  function matchesUniverse(story, filterId) {
    if (filterId === 'ALL') return true;
    var u = (story.universe || '').toLowerCase();
    if (filterId === 'TVA') {
      return u === 'tva' || u === 'multiverse' || story.id === 'multiverse-101' || story.id === 'avengers-doomsday-briefing';
    }
    return u === filterId.toLowerCase();
  }

  function matchesSearch(story, q) {
    if (!q) return true;
    var needle = q.toLowerCase().trim();
    if (!needle) return true;

    var hay = [
      story.titleTh,
      story.titleEn,
      story.oneLineHook,
      story.eraLabel,
      story.universe,
      story.universeBadge,
      story.releaseYear
    ].join(' ').toLowerCase();

    if (hay.indexOf(needle) !== -1) return true;

    var charMap = RTD.CHARACTER_MAP || {};
    var cids = story.characterIds || [];
    for (var i = 0; i < cids.length; i++) {
      var ch = charMap[cids[i]];
      if (ch) {
        var charHay = [ch.name, ch.alias, ch.actor].join(' ').toLowerCase();
        if (charHay.indexOf(needle) !== -1) return true;
      }
    }
    return false;
  }

  function renderHighlights(stories) {
    var highlights = stories.filter(function (s) {
      return (s.importance || 0) >= 4 || s.index === 0 || s.index === 17;
    });
    if (!highlights.length) highlights = stories.slice(0, 10);

    var itemsHtml = highlights.map(function (st) {
      var thumb = getImg('poster', st.id, 0) || getImg('scene', st.id, 0);
      return (
        '<a href="#/story/' + esc(st.id) + '" class="highlight-item" style="--hl-accent:' + esc(st.accent || '#10b981') + ';">' +
          '<span class="highlight-ring">' +
            (thumb
              ? '<img class="highlight-avatar" src="' + esc(thumb) + '" alt="' + esc(st.titleTh) + '" loading="lazy">'
              : '<span class="highlight-avatar"></span>') +
          '</span>' +
          '<span class="highlight-label">' + esc(pad2(st.index)) + ' ' + esc(st.titleTh) + '</span>' +
        '</a>'
      );
    }).join('');

    return '<div class="highlights-strip" aria-label="ไฮไลต์เรื่องสำคัญ">' + itemsHtml + '</div>';
  }

  function renderGridHtml(stories) {
    var progress = (typeof RTD.getProgress === 'function') ? RTD.getProgress() : { readStories: {} };
    var filtered = stories.filter(function (st) {
      return matchesUniverse(st, state.universe) && matchesSearch(st, state.query);
    });

    if (!filtered.length) {
      return '<div class="empty-state">ไม่พบเรื่องที่ตรงกับการค้นหา ลองเปลี่ยนตัวกรองหรือคำค้นดูนะครับ</div>';
    }

    var cards = filtered.map(function (st) {
      var poster = getImg('poster', st.id, 0) || getImg('scene', st.id, 0);
      var isRead = !!(progress.readStories && progress.readStories[st.id]);
      var accent = st.accent || '#10b981';

      return (
        '<article class="poster-card" style="--card-accent:' + esc(accent) + ';">' +
          '<a href="#/story/' + esc(st.id) + '" class="poster-media">' +
            (poster
              ? '<img class="poster-img" src="' + esc(poster) + '" alt="' + esc(st.titleTh) + '" loading="lazy">'
              : '') +
            '<div class="poster-top-badges">' +
              '<span class="poster-index">' + esc(pad2(st.index)) + '</span>' +
              '<span class="poster-status' + (isRead ? ' is-read' : '') + '">' + (isRead ? 'อ่านแล้ว ✓' : 'ยังไม่อ่าน') + '</span>' +
            '</div>' +
            '<span class="poster-universe-tag">' + esc(st.universeBadge || st.universe) + '</span>' +
          '</a>' +
          '<div class="poster-content">' +
            '<div class="poster-era">' + esc(st.eraLabel) + ' <span class="poster-year">(ฉายปี ' + esc(st.releaseYear) + ')</span></div>' +
            '<h2 class="poster-title-th">' + esc(st.titleTh) + '</h2>' +
            '<div class="poster-title-en">' + esc(st.titleEn) + '</div>' +
            '<p class="poster-hook">' + esc(st.oneLineHook) + '</p>' +
            '<div class="poster-actions">' +
              '<a href="#/story/' + esc(st.id) + '" class="btn-primary-sm">อ่านเลย</a>' +
              '<a href="index.html#/story/' + esc(st.id) + '" target="_blank" rel="noopener" class="btn-ghost-sm">เปิดแท็บใหม่ ↗</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    return '<div class="catalog-grid">' + cards + '</div>';
  }

  function render() {
    var container = document.getElementById('app-root');
    if (!container) return;

    var stories = RTD.STORIES || [];
    if (typeof RTD.resetTheme === 'function') {
      RTD.resetTheme();
    }

    var pillsHtml = UNIVERSES.map(function (u) {
      var active = state.universe === u.id ? ' is-active' : '';
      return (
        '<button type="button" class="filter-pill' + active + '" data-universe="' + esc(u.id) + '" style="--pill-color:' + esc(u.color) + ';">' +
          esc(u.label) +
        '</button>'
      );
    }).join('');

    container.innerHTML =
      '<div class="page-container">' +
        '<div class="section-header">' +
          '<h1 class="section-title">รายเรื่องเรียงตามไทม์ไลน์ (00–17)</h1>' +
          '<p class="section-subtitle">เลือกอ่านเฉพาะตอนที่สนใจ เรียงตามเหตุการณ์ในจักรวาลจริง หรือค้นหาจากชื่อเรื่องและตัวละคร</p>' +
        '</div>' +
        renderHighlights(stories) +
        '<div class="filter-toolbar">' +
          '<div class="pill-row" role="group" aria-label="กรองตามจักรวาล">' + pillsHtml + '</div>' +
          '<div class="search-box">' +
            '<span class="search-icon" aria-hidden="true">🔍</span>' +
            '<input type="search" id="catalog-search-input" class="search-input" placeholder="ค้นหาชื่อหนัง, คำสำคัญ หรือตัวละคร..." value="' + esc(state.query) + '" aria-label="ค้นหารายเรื่อง">' +
            (state.query ? '<button type="button" class="search-clear" id="catalog-search-clear" aria-label="ล้างคำค้น">✕</button>' : '') +
          '</div>' +
        '</div>' +
        '<div id="catalog-grid-mount">' + renderGridHtml(stories) + '</div>' +
      '</div>';

    bindEvents(container, stories);
  }

  function updateGridOnly(container, stories) {
    var gridMount = container.querySelector('#catalog-grid-mount');
    if (gridMount) {
      gridMount.innerHTML = renderGridHtml(stories);
    }
  }

  function bindEvents(container, stories) {
    var pageEl = container.querySelector('.page-container');
    if (!pageEl) return;

    pageEl.addEventListener('click', function (e) {
      var pill = e.target.closest('[data-universe]');
      if (pill) {
        state.universe = pill.getAttribute('data-universe') || 'ALL';
        var allPills = container.querySelectorAll('[data-universe]');
        for (var i = 0; i < allPills.length; i++) {
          allPills[i].classList.toggle('is-active', allPills[i] === pill);
        }
        updateGridOnly(container, stories);
        return;
      }

      if (e.target.closest('#catalog-search-clear')) {
        state.query = '';
        var inp = container.querySelector('#catalog-search-input');
        if (inp) {
          inp.value = '';
          inp.focus();
        }
        e.target.closest('#catalog-search-clear').style.display = 'none';
        updateGridOnly(container, stories);
      }
    });

    var searchInput = container.querySelector('#catalog-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        state.query = e.target.value || '';
        updateGridOnly(container, stories);
      });
    }
  }

  function mount() {
    render();
  }

  function unmount() {}

  RTD.CatalogView = {
    mount: mount,
    unmount: unmount
  };
})(window);
