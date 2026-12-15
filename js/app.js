(function (window) {
  'use strict';

  var RTD = window.RTD = window.RTD || {};
  var STORAGE_KEY = 'rtd_progress_v1';

  var memoryProgress = {
    lastStoryId: '',
    lastSlideIndex: 0,
    readStories: {}
  };

  function hexToRgba(hex, alpha) {
    if (!hex || typeof hex !== 'string') return 'rgba(16, 185, 129, ' + alpha + ')';
    var clean = hex.replace('#', '').trim();
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    if (clean.length !== 6) return 'rgba(16, 185, 129, ' + alpha + ')';
    var r = parseInt(clean.slice(0, 2), 16);
    var g = parseInt(clean.slice(2, 4), 16);
    var b = parseInt(clean.slice(4, 6), 16);
    if (isNaN(r) || isNaN(g) || isNaN(b)) return 'rgba(16, 185, 129, ' + alpha + ')';
    return 'rgba(' + r + ', ' + g + ', ' + b + ', ' + alpha + ')';
  }

  function initData() {
    var early = Array.isArray(RTD.STORIES_EARLY) ? RTD.STORIES_EARLY : [];
    var multi = Array.isArray(RTD.STORIES_MULTIVERSE) ? RTD.STORIES_MULTIVERSE : [];
    var combined = early.concat(multi).slice().sort(function (a, b) {
      return (a.index || 0) - (b.index || 0);
    });
    RTD.STORIES = combined;

    var sMap = {};
    combined.forEach(function (st) {
      if (st && st.id) sMap[st.id] = st;
    });
    RTD.STORY_MAP = sMap;

    if (!RTD.CHARACTER_MAP && Array.isArray(RTD.CHARACTERS)) {
      var cMap = {};
      RTD.CHARACTERS.forEach(function (ch) {
        if (ch && ch.id) cMap[ch.id] = ch;
      });
      RTD.CHARACTER_MAP = cMap;
    }
  }

  function getProgress() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          memoryProgress = {
            lastStoryId: parsed.lastStoryId || '',
            lastSlideIndex: typeof parsed.lastSlideIndex === 'number' ? parsed.lastSlideIndex : 0,
            readStories: parsed.readStories && typeof parsed.readStories === 'object' ? parsed.readStories : {}
          };
        }
      }
    } catch (err) {
      // Fallback to memoryProgress if localStorage is unavailable
    }
    return memoryProgress;
  }

  function writeProgress(prog) {
    memoryProgress = prog;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prog));
    } catch (err) {
      // Ignore storage quota/security errors
    }
    updateHeaderProgress();
  }

  function saveStoryProgress(storyId, slideIndex, persistCursor) {
    var prog = getProgress();
    if (!prog.readStories) prog.readStories = {};
    if (storyId) {
      prog.readStories[storyId] = true;
      if (persistCursor) {
        prog.lastStoryId = storyId;
        prog.lastSlideIndex = typeof slideIndex === 'number' ? slideIndex : 0;
      }
    }
    writeProgress(prog);
  }

  function updateHeaderProgress() {
    var pill = document.getElementById('header-progress-pill');
    if (!pill) return;
    var stories = RTD.STORIES || [];
    var prog = getProgress();
    var readCount = 0;
    stories.forEach(function (st) {
      if (prog.readStories && prog.readStories[st.id]) readCount += 1;
    });
    pill.textContent = readCount + ' / ' + stories.length + ' ตอน';
  }

  function applyStoryTheme(story) {
    var accent = (story && story.accent) ? story.accent : '#10b981';
    var glow = (story && story.accentGlow) ? story.accentGlow : hexToRgba(accent, 0.36);
    var rootStyle = document.documentElement.style;
    rootStyle.setProperty('--story-accent', accent);
    rootStyle.setProperty('--story-glow', glow);
  }

  function resetTheme() {
    var rootStyle = document.documentElement.style;
    rootStyle.setProperty('--story-accent', '#10b981');
    rootStyle.setProperty('--story-glow', 'rgba(16, 185, 129, 0.35)');
  }

  function setActiveNav(routeKey) {
    var tabs = document.querySelectorAll('[data-route]');
    for (var i = 0; i < tabs.length; i++) {
      var el = tabs[i];
      el.classList.toggle('is-active', el.getAttribute('data-route') === routeKey);
    }
  }

  var activeView = null;

  function parseHash() {
    var raw = window.location.hash || '#/';
    var clean = raw.replace(/^#/, '');
    if (!clean || clean === '/') return { view: 'timeline' };
    if (clean === '/catalog') return { view: 'catalog' };
    if (clean === '/map') return { view: 'map' };
    var storyMatch = clean.match(/^\/story\/([^/?#]+)/);
    if (storyMatch) {
      return { view: 'standalone', slug: decodeURIComponent(storyMatch[1]) };
    }
    return { view: 'timeline' };
  }

  function handleRoute() {
    if (RTD.CharacterSheet && typeof RTD.CharacterSheet.close === 'function') {
      RTD.CharacterSheet.close();
    }

    if (activeView && typeof activeView.unmount === 'function') {
      activeView.unmount();
    }

    var route = parseHash();
    if (route.view === 'catalog') {
      setActiveNav('catalog');
      activeView = RTD.CatalogView;
      if (activeView) activeView.mount();
    } else if (route.view === 'map') {
      setActiveNav('map');
      activeView = RTD.GraphView;
      if (activeView) activeView.mount();
    } else if (route.view === 'standalone') {
      setActiveNav('catalog');
      activeView = RTD.StoryPlayer;
      if (activeView) activeView.mount({ mode: 'standalone', slug: route.slug });
    } else {
      setActiveNav('timeline');
      activeView = RTD.StoryPlayer;
      if (activeView) activeView.mount({ mode: 'timeline' });
    }

    window.scrollTo(0, 0);
  }

  RTD.getProgress = getProgress;
  RTD.saveStoryProgress = saveStoryProgress;
  RTD.applyStoryTheme = applyStoryTheme;
  RTD.resetTheme = resetTheme;

  function boot() {
    initData();
    updateHeaderProgress();
    window.addEventListener('hashchange', handleRoute);
    handleRoute();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
