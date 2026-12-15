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

  function resolveSlideImage(story, slide) {
    var kind = (slide && slide.imageKind) || (slide && slide.type === 'cover' ? 'poster' : 'scene');
    var idx = (slide && typeof slide.imageIndex === 'number') ? slide.imageIndex : 0;
    var path = getImg(kind, story.id, idx);
    if (!path) {
      path = getImg('poster', story.id, 0) || getImg('scene', story.id, 0);
    }
    return {
      path: path,
      isPoster: kind === 'poster'
    };
  }

  var state = {
    mode: 'timeline', // 'timeline' | 'standalone'
    storyIndex: 0,
    slideIndex: 0,
    autoPlay: false, // OFF by default
    railOpen: true,
    timerId: null,
    keyHandler: null,
    mounted: false
  };

  function clearAutoTimer() {
    if (state.timerId) {
      clearTimeout(state.timerId);
      state.timerId = null;
    }
  }

  function scheduleAutoTimer() {
    clearAutoTimer();
    if (!state.autoPlay || !state.mounted) return;
    state.timerId = setTimeout(function () {
      goNext(true);
    }, 8000);
  }

  function getStories() {
    return RTD.STORIES || [];
  }

  function getCurrentStory() {
    var stories = getStories();
    if (!stories.length) return null;
    if (state.storyIndex < 0) state.storyIndex = 0;
    if (state.storyIndex >= stories.length) state.storyIndex = stories.length - 1;
    return stories[state.storyIndex];
  }

  function renderCharacterChips(charIds) {
    if (!Array.isArray(charIds) || !charIds.length) return '';
    var charMap = RTD.CHARACTER_MAP || {};
    var html = charIds.map(function (cid) {
      var ch = charMap[cid];
      if (!ch) return '';
      var img = getImg('character', cid, 0);
      var initials = (ch.name || cid).slice(0, 2);
      var avatar = img
        ? '<img class="char-chip-img" src="' + esc(img) + '" alt="' + esc(ch.name) + '" onerror="this.style.display=\'none\';">'
        : '<span class="char-chip-fallback">' + esc(initials) + '</span>';
      return (
        '<button type="button" class="char-chip" data-char-id="' + esc(cid) + '">' +
          avatar +
          '<span>' + esc(ch.name) + '</span>' +
        '</button>'
      );
    }).join('');
    return html ? '<div class="char-chip-row">' + html + '</div>' : '';
  }

  function renderRelatedStories(relatedIds) {
    if (!Array.isArray(relatedIds) || !relatedIds.length) return '';
    var storyMap = RTD.STORY_MAP || {};
    var html = relatedIds.map(function (sid) {
      var st = storyMap[sid];
      if (!st) return '';
      return '<a href="#/story/' + esc(st.id) + '" class="related-pill">🔗 ' + esc(pad2(st.index)) + ' ' + esc(st.titleTh) + '</a>';
    }).join('');
    return html ? '<div class="related-row">' + html + '</div>' : '';
  }

  function renderSlideBody(story, slide, slideIdx, totalSlides) {
    var stories = getStories();
    var nextStory = stories[state.storyIndex + 1] || null;
    var isLastSlide = slideIdx === totalSlides - 1;
    var type = (slide && slide.type) || 'event';

    var bodyHtml = '';

    if (type === 'cover') {
      var hlBullets = (slide.highlights || []).map(function (h) {
        return '<li>' + esc(h) + '</li>';
      }).join('');
      bodyHtml =
        '<div class="story-slide-tag-row">' +
          '<span class="slide-badge">' + esc(slide.badge || 'บทนำ') + '</span>' +
          (slide.subBadge ? '<span class="slide-subbadge">' + esc(slide.subBadge) + '</span>' : '') +
        '</div>' +
        '<h1 class="story-title">' + esc(slide.title || story.titleTh) + '</h1>' +
        (slide.subtitle ? '<p class="story-subtitle">' + esc(slide.subtitle) + '</p>' : '') +
        (hlBullets ? '<div class="story-card"><ul class="story-bullets">' + hlBullets + '</ul></div>' : '') +
        renderCharacterChips(slide.characterIds || (story.characterIds || []).slice(0, 5));
    } else if (type === 'glossary') {
      var termsHtml = (slide.terms || []).map(function (t) {
        return (
          '<div class="glossary-item">' +
            '<div class="glossary-head">' +
              '<span class="glossary-term">' + esc(t.term) + '</span>' +
              (t.badge ? '<span class="glossary-badge">' + esc(t.badge) + '</span>' : '') +
            '</div>' +
            '<p class="glossary-summary">' + esc(t.summary) + '</p>' +
            (t.example ? '<p class="glossary-example">ตัวอย่าง: ' + esc(t.example) + '</p>' : '') +
          '</div>'
        );
      }).join('');
      bodyHtml =
        '<div class="story-slide-tag-row">' +
          '<span class="slide-badge">' + esc(slide.badge || 'คำศัพท์สำคัญ') + '</span>' +
        '</div>' +
        '<h2 class="story-title">' + esc(slide.title || '') + '</h2>' +
        '<div class="story-card story-scrollable"><div class="glossary-list">' + termsHtml + '</div></div>' +
        renderCharacterChips(slide.characterIds);
    } else if (type === 'characters') {
      var charMap = RTD.CHARACTER_MAP || {};
      var spotHtml = (slide.spotlightCharacters || []).map(function (item) {
        var cid = item.id;
        var ch = charMap[cid];
        var name = ch ? ch.name : cid;
        var img = getImg('character', cid, 0);
        return (
          '<button type="button" class="spotlight-row" data-char-id="' + esc(cid) + '">' +
            (img ? '<img class="spotlight-avatar" src="' + esc(img) + '" alt="' + esc(name) + '" onerror="this.style.visibility=\'hidden\';">' : '') +
            '<span class="spotlight-info">' +
              '<div class="spotlight-name">' + esc(name) + '</div>' +
              '<div class="spotlight-role">' + esc(item.roleInFilm || (ch ? ch.oneLiner : '')) + '</div>' +
            '</span>' +
            '<span class="spotlight-arrow">ประวัติ ›</span>' +
          '</button>'
        );
      }).join('');
      bodyHtml =
        '<div class="story-slide-tag-row">' +
          '<span class="slide-badge">' + esc(slide.badge || 'ตัวละครเด่น') + '</span>' +
        '</div>' +
        '<h2 class="story-title">' + esc(slide.title || 'ตัวละครสำคัญในเรื่องนี้') + '</h2>' +
        (slide.subtitle ? '<p class="story-subtitle">' + esc(slide.subtitle) + '</p>' : '') +
        '<div class="story-card story-scrollable"><div class="spotlight-list">' + spotHtml + '</div></div>';
    } else if (type === 'turning-point') {
      var tpBullets = (slide.bullets || []).map(function (b) {
        return '<li>' + esc(b) + '</li>';
      }).join('');
      bodyHtml =
        '<div class="story-slide-tag-row">' +
          '<span class="slide-badge">' + esc(slide.badge || 'จุดเปลี่ยนสำคัญ') + '</span>' +
        '</div>' +
        '<h2 class="story-title">' + esc(slide.title || '') + '</h2>' +
        '<div class="story-card story-scrollable">' +
          (slide.imageCaption ? '<div class="story-caption">' + esc(slide.imageCaption) + '</div>' : '') +
          (tpBullets ? '<ul class="story-bullets">' + tpBullets + '</ul>' : '') +
          (slide.takeaway ? '<div class="story-takeaway">💡 ' + esc(slide.takeaway) + '</div>' : '') +
        '</div>' +
        renderRelatedStories(slide.relatedStoryIds) +
        renderCharacterChips(slide.characterIds);
    } else if (type === 'doomsday-bridge') {
      var dbBullets = (slide.bullets || []).map(function (b) {
        return '<li>' + esc(b) + '</li>';
      }).join('');
      bodyHtml =
        '<div class="story-slide-tag-row">' +
          '<span class="slide-badge">' + esc(slide.badge || 'เชื่อมสู่ Doomsday') + '</span>' +
        '</div>' +
        '<h2 class="story-title">' + esc(slide.title || '') + '</h2>' +
        '<div class="story-card story-scrollable">' +
          (slide.imageCaption ? '<div class="story-caption">' + esc(slide.imageCaption) + '</div>' : '') +
          (dbBullets ? '<ul class="story-bullets">' + dbBullets + '</ul>' : '') +
          (slide.postCreditsNote ? '<div class="story-postcredits">🎬 ' + esc(slide.postCreditsNote) + '</div>' : '') +
        '</div>' +
        renderRelatedStories(slide.relatedStoryIds) +
        renderCharacterChips(slide.characterIds);
    } else {
      // 'event' default
      var evBullets = (slide.bullets || []).map(function (b) {
        return '<li>' + esc(b) + '</li>';
      }).join('');
      bodyHtml =
        '<div class="story-slide-tag-row">' +
          '<span class="slide-badge">' + esc(slide.badge || 'เหตุการณ์สำคัญ') + '</span>' +
        '</div>' +
        '<h2 class="story-title">' + esc(slide.title || '') + '</h2>' +
        '<div class="story-card story-scrollable">' +
          (slide.imageCaption ? '<div class="story-caption">' + esc(slide.imageCaption) + '</div>' : '') +
          (evBullets ? '<ul class="story-bullets">' + evBullets + '</ul>' : '') +
        '</div>' +
        renderCharacterChips(slide.characterIds);
    }

    // Footer CTA
    var ctaHtml = '';
    if (isLastSlide && nextStory) {
      var ctaText = state.mode === 'standalone'
        ? 'อ่านเรื่องถัดไป: ' + nextStory.titleTh + ' →'
        : 'ต่อเรื่องถัดไป: ' + pad2(nextStory.index) + ' ' + nextStory.titleTh + ' →';
      ctaHtml =
        '<div class="story-footer-cta">' +
          '<span class="story-tap-hint">ปัดซ้าย/ขวาเพื่อเปลี่ยนหน้า</span>' +
          '<button type="button" class="story-next-btn" data-action="next-story">' + esc(ctaText) + '</button>' +
        '</div>';
    } else if (isLastSlide && !nextStory) {
      ctaHtml =
        '<div class="story-footer-cta">' +
          '<span class="story-tap-hint">ครบทั้ง 18 ตอนแล้ว!</span>' +
          '<a href="#/map" class="story-next-btn">ดูแผนผังพหุจักรวาล →</a>' +
        '</div>';
    } else {
      ctaHtml =
        '<div class="story-footer-cta">' +
          '<span class="story-tap-hint">แตะซ้ายย้อน • แตะขวาไปต่อ</span>' +
          '<span class="story-tap-hint">' + (slideIdx + 1) + ' / ' + totalSlides + '</span>' +
        '</div>';
    }

    return bodyHtml + ctaHtml;
  }

  function renderRailHtml(stories, activeIndex) {
    var progress = (typeof RTD.getProgress === 'function') ? RTD.getProgress() : { readStories: {} };
    var itemsHtml = stories.map(function (st, idx) {
      var isActive = idx === activeIndex;
      var isRead = !!(progress.readStories && progress.readStories[st.id]);
      var poster = getImg('poster', st.id, 0);
      return (
        '<button type="button" class="rail-item' + (isActive ? ' is-active' : '') + '" data-rail-story="' + idx + '">' +
          (poster ? '<img class="rail-thumb" src="' + esc(poster) + '" alt="" loading="lazy">' : '<div class="rail-thumb"></div>') +
          '<span class="rail-info">' +
            '<div class="rail-num">' + esc(pad2(st.index)) + ' • ' + esc(st.universeBadge || st.universe) + '</div>' +
            '<div class="rail-name">' + esc(st.titleTh) + '</div>' +
            '<div class="rail-era">' + esc(st.eraLabel) + '</div>' +
          '</span>' +
          (isRead ? '<span class="rail-check" title="อ่านแล้ว">✓</span>' : '') +
        '</button>'
      );
    }).join('');

    return (
      '<aside class="story-rail' + (state.railOpen ? '' : ' is-collapsed') + '" aria-label="สารบัญไทม์ไลน์">' +
        '<div class="story-rail-head">' +
          '<span class="story-rail-title">ไทม์ไลน์ 18 ตอน (00–17)</span>' +
          '<button type="button" class="story-icon-btn" data-action="toggle-rail">ซ่อน</button>' +
        '</div>' +
        '<div class="story-rail-list">' + itemsHtml + '</div>' +
      '</aside>'
    );
  }

  function render() {
    var container = document.getElementById('app-root');
    if (!container) return;

    var stories = getStories();
    var story = getCurrentStory();
    if (!story) {
      container.innerHTML = '<div class="page-container"><div class="empty-state">ไม่พบข้อมูลเรื่องราว</div></div>';
      return;
    }

    var slides = story.slides || [];
    if (state.slideIndex < 0) state.slideIndex = 0;
    if (state.slideIndex >= slides.length) state.slideIndex = Math.max(0, slides.length - 1);
    var slide = slides[state.slideIndex] || {};

    if (typeof RTD.applyStoryTheme === 'function') {
      RTD.applyStoryTheme(story);
    }
    if (typeof RTD.saveStoryProgress === 'function') {
      RTD.saveStoryProgress(story.id, state.slideIndex, state.mode === 'timeline');
    }

    var imgInfo = resolveSlideImage(story, slide);
    var counterText = pad2(story.index) + '/' + pad2(Math.max(0, stories.length - 1));

    var segsHtml = slides.map(function (_, i) {
      var cls = 'story-seg';
      if (i < state.slideIndex) cls += ' is-done';
      else if (i === state.slideIndex) {
        cls += ' is-active';
        if (state.autoPlay) cls += ' is-playing';
      }
      return (
        '<div class="' + cls + '" data-slide-jump="' + i + '" role="button" tabindex="0" aria-label="สไลด์ที่ ' + (i + 1) + '">' +
          '<div class="story-seg-track"><div class="story-seg-fill"></div></div>' +
        '</div>'
      );
    }).join('');

    var standaloneBar = state.mode === 'standalone'
      ? '<div class="story-standalone-bar">' +
          '<a href="#/" class="story-back-link">← กลับไทม์ไลน์รวม</a>' +
          '<span class="story-year-tag">' + esc(story.titleEn) + '</span>' +
        '</div>'
      : '';

    var canGoPrev = !(state.storyIndex === 0 && state.slideIndex === 0);
    var canGoNext = !(state.storyIndex === stories.length - 1 && state.slideIndex === slides.length - 1);

    var backdropStyle = imgInfo.path ? 'background-image:url(\'' + esc(imgInfo.path) + '\');' : '';

    container.innerHTML =
      '<section class="story-stage">' +
        '<div class="story-backdrop" style="' + backdropStyle + '"></div>' +
        '<div class="story-backdrop-glow"></div>' +
        '<div class="story-workspace">' +
          '<button type="button" class="story-nav-arrow" data-action="prev" aria-label="สไลด์ก่อนหน้า"' + (canGoPrev ? '' : ' disabled') + '>‹</button>' +
          '<div class="story-frame" id="story-frame">' +
            '<div class="story-media-layer">' +
              (imgInfo.path
                ? '<img class="story-bg-img' + (imgInfo.isPoster ? ' is-poster' : '') + '" src="' + esc(imgInfo.path) + '" alt="' + esc(story.titleTh) + '" onerror="this.style.display=\'none\';">'
                : '') +
            '</div>' +
            '<div class="story-scrim"></div>' +
            '<div class="story-chrome">' +
              '<div class="story-progress-row">' + segsHtml + '</div>' +
              standaloneBar +
              '<div class="story-meta-bar">' +
                '<div class="story-meta-left">' +
                  '<span class="story-counter">' + esc(counterText) + '</span>' +
                  '<span class="story-era-badge">' + esc(story.eraLabel) + '</span>' +
                  '<span class="story-year-tag">ฉายปี ' + esc(story.releaseYear) + '</span>' +
                '</div>' +
                '<div class="story-meta-actions">' +
                  '<button type="button" class="story-icon-btn' + (state.autoPlay ? ' is-on' : '') + '" data-action="toggle-play" aria-pressed="' + (state.autoPlay ? 'true' : 'false') + '">' +
                    (state.autoPlay ? '⏸ พัก' : '▶ เล่นอัตโนมัติ') +
                  '</button>' +
                  '<button type="button" class="story-icon-btn story-rail-toggle" data-action="toggle-rail">' +
                    (state.railOpen ? 'ซ่อนสารบัญ' : 'สารบัญ') +
                  '</button>' +
                  '<a href="index.html#/story/' + esc(story.id) + '" target="_blank" rel="noopener" class="story-newtab-btn">เปิดแท็บใหม่ ↗</a>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="story-body">' +
              renderSlideBody(story, slide, state.slideIndex, slides.length) +
            '</div>' +
          '</div>' +
          '<button type="button" class="story-nav-arrow" data-action="next" aria-label="สไลด์ถัดไป"' + (canGoNext ? '' : ' disabled') + '>›</button>' +
          renderRailHtml(stories, state.storyIndex) +
        '</div>' +
      '</section>';

    bindStageEvents(container);
    scheduleAutoTimer();
  }

  function goPrev() {
    var stories = getStories();
    if (!stories.length) return;
    if (state.slideIndex > 0) {
      state.slideIndex -= 1;
      render();
      return;
    }
    if (state.mode === 'timeline' && state.storyIndex > 0) {
      state.storyIndex -= 1;
      var prevSlides = (stories[state.storyIndex].slides || []).length;
      state.slideIndex = Math.max(0, prevSlides - 1);
      render();
    } else if (state.mode === 'standalone' && state.storyIndex > 0) {
      var prevStory = stories[state.storyIndex - 1];
      window.location.hash = '#/story/' + encodeURIComponent(prevStory.id);
    }
  }

  function goNext(fromAutoPlay) {
    var stories = getStories();
    var story = getCurrentStory();
    if (!story) return;
    var totalSlides = (story.slides || []).length;

    if (state.slideIndex < totalSlides - 1) {
      state.slideIndex += 1;
      render();
      return;
    }

    if (state.storyIndex < stories.length - 1) {
      var nextStory = stories[state.storyIndex + 1];
      if (state.mode === 'standalone') {
        if (!fromAutoPlay) {
          window.location.hash = '#/story/' + encodeURIComponent(nextStory.id);
        } else {
          state.autoPlay = false;
          render();
        }
      } else {
        state.storyIndex += 1;
        state.slideIndex = 0;
        render();
      }
    } else {
      state.autoPlay = false;
      render();
    }
  }

  function bindStageEvents(container) {
    var frame = container.querySelector('#story-frame');
    var stage = container.querySelector('.story-stage');
    if (!stage || !frame) return;

    stage.addEventListener('click', function (e) {
      var charEl = e.target.closest('[data-char-id]');
      if (charEl) {
        e.stopPropagation();
        if (RTD.CharacterSheet) {
          RTD.CharacterSheet.open(charEl.getAttribute('data-char-id'));
        }
        return;
      }

      var segEl = e.target.closest('[data-slide-jump]');
      if (segEl) {
        e.stopPropagation();
        var idx = parseInt(segEl.getAttribute('data-slide-jump'), 10);
        if (!isNaN(idx)) {
          state.slideIndex = idx;
          render();
        }
        return;
      }

      var railEl = e.target.closest('[data-rail-story]');
      if (railEl) {
        var sIdx = parseInt(railEl.getAttribute('data-rail-story'), 10);
        if (!isNaN(sIdx)) {
          if (state.mode === 'standalone') {
            var target = getStories()[sIdx];
            if (target) window.location.hash = '#/story/' + encodeURIComponent(target.id);
          } else {
            state.storyIndex = sIdx;
            state.slideIndex = 0;
            render();
          }
        }
        return;
      }

      var actionEl = e.target.closest('[data-action]');
      if (actionEl) {
        var act = actionEl.getAttribute('data-action');
        if (act === 'prev') goPrev();
        else if (act === 'next') goNext(false);
        else if (act === 'next-story') {
          var stories = getStories();
          if (state.storyIndex < stories.length - 1) {
            var nextSt = stories[state.storyIndex + 1];
            if (state.mode === 'standalone') {
              window.location.hash = '#/story/' + encodeURIComponent(nextSt.id);
            } else {
              state.storyIndex += 1;
              state.slideIndex = 0;
              render();
            }
          }
        } else if (act === 'toggle-play') {
          state.autoPlay = !state.autoPlay;
          render();
        } else if (act === 'toggle-rail') {
          state.railOpen = !state.railOpen;
          render();
        }
        return;
      }

      // Tap left 28% / right 72% inside frame, explicitly ignoring interactive elements and scrollable cards
      if (e.target.closest('#story-frame')) {
        if (e.target.closest('button, a, input, select, textarea, [data-interactive], .char-chip, .related-pill, .story-seg, .story-scrollable')) {
          return;
        }
        var rect = frame.getBoundingClientRect();
        var ratio = (e.clientX - rect.left) / rect.width;
        if (ratio <= 0.28) {
          goPrev();
        } else {
          goNext(false);
        }
      }
    });

    // Touch swipe left/right
    var touchStartX = 0;
    var touchStartY = 0;
    frame.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    }, { passive: true });

    frame.addEventListener('touchend', function (e) {
      if (!e.changedTouches || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - touchStartX;
      var dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
        if (dx < 0) goNext(false);
        else goPrev();
      }
    }, { passive: true });
  }

  function attachKeyboard() {
    detachKeyboard();
    state.keyHandler = function (e) {
      var sheetOpen = document.getElementById('character-sheet-root') &&
        document.getElementById('character-sheet-root').innerHTML.trim() !== '';
      if (sheetOpen) return;

      var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext(false);
      } else if (e.key === ' ' || e.code === 'Space') {
        if (tag === 'button' || tag === 'a') return;
        e.preventDefault();
        goNext(false);
      }
    };
    document.addEventListener('keydown', state.keyHandler);
  }

  function detachKeyboard() {
    if (state.keyHandler) {
      document.removeEventListener('keydown', state.keyHandler);
      state.keyHandler = null;
    }
  }

  function mount(options) {
    options = options || {};
    state.mounted = true;
    state.mode = options.mode === 'standalone' ? 'standalone' : 'timeline';
    state.autoPlay = false; // Always OFF by default on route entry

    var stories = getStories();
    if (state.mode === 'standalone' && options.slug) {
      var foundIdx = -1;
      for (var i = 0; i < stories.length; i++) {
        if (stories[i].id === options.slug) {
          foundIdx = i;
          break;
        }
      }
      state.storyIndex = foundIdx >= 0 ? foundIdx : 0;
      state.slideIndex = 0;
    } else {
      var progress = (typeof RTD.getProgress === 'function') ? RTD.getProgress() : {};
      var savedIdx = 0;
      if (progress.lastStoryId) {
        for (var j = 0; j < stories.length; j++) {
          if (stories[j].id === progress.lastStoryId) {
            savedIdx = j;
            break;
          }
        }
      }
      state.storyIndex = savedIdx;
      state.slideIndex = typeof progress.lastSlideIndex === 'number' ? progress.lastSlideIndex : 0;
    }

    attachKeyboard();
    render();
  }

  function unmount() {
    state.mounted = false;
    state.autoPlay = false;
    clearAutoTimer();
    detachKeyboard();
  }

  RTD.StoryPlayer = {
    mount: mount,
    unmount: unmount
  };
})(window);
