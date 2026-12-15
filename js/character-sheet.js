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

  function getFaction(factionId) {
    var factions = RTD.FACTIONS || [];
    for (var i = 0; i < factions.length; i++) {
      if (factions[i].id === factionId) return factions[i];
    }
    return { id: factionId || 'other', name: factionId || 'Marvel', color: '#10b981', badge: factionId || 'Marvel' };
  }

  var activeKeyHandler = null;

  function close() {
    var root = document.getElementById('character-sheet-root');
    if (root) root.innerHTML = '';
    if (activeKeyHandler) {
      document.removeEventListener('keydown', activeKeyHandler);
      activeKeyHandler = null;
    }
  }

  function open(charId) {
    var charMap = RTD.CHARACTER_MAP || {};
    var ch = charMap[charId];
    if (!ch && Array.isArray(RTD.CHARACTERS)) {
      for (var i = 0; i < RTD.CHARACTERS.length; i++) {
        if (RTD.CHARACTERS[i].id === charId) {
          ch = RTD.CHARACTERS[i];
          break;
        }
      }
    }
    if (!ch) return;

    var root = document.getElementById('character-sheet-root');
    if (!root) return;

    var faction = getFaction(ch.faction);
    var imgSrc = getImg('character', ch.id, 0);
    var storyMap = RTD.STORY_MAP || {};
    var initials = (ch.name || ch.alias || '?').slice(0, 2);

    var powersHtml = (ch.powers || []).map(function (p) {
      return '<span class="power-chip">' + esc(p) + '</span>';
    }).join('');

    var appearancesHtml = (ch.appearances || []).map(function (ap) {
      var st = storyMap[ap.storyId];
      var idxLabel = st ? pad2(st.index) : '••';
      var titleLabel = st ? st.titleTh : ap.storyId;
      return (
        '<button type="button" class="appearance-btn" data-jump-story="' + esc(ap.storyId) + '">' +
          '<span class="appearance-idx">' + esc(idxLabel) + '</span>' +
          '<span class="appearance-text">' +
            '<div class="appearance-story">' + esc(titleLabel) + '</div>' +
            '<div class="appearance-role">' + esc(ap.role) + '</div>' +
          '</span>' +
          '<span class="appearance-go">อ่าน ›</span>' +
        '</button>'
      );
    }).join('');

    var confirmedPill = ch.confirmedInDoomsday
      ? '<span class="sheet-badge is-confirmed">✓ ยืนยันร่วมศึก Avengers: Doomsday</span>'
      : '<span class="sheet-badge">บทบาทสำคัญปูทาง Doomsday</span>';

    var avatarHtml = imgSrc
      ? '<img class="sheet-portrait" src="' + esc(imgSrc) + '" alt="' + esc(ch.name) + '" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';">' +
        '<div class="sheet-portrait-fallback" style="display:none;">' + esc(initials) + '</div>'
      : '<div class="sheet-portrait-fallback">' + esc(initials) + '</div>';

    root.innerHTML =
      '<div class="sheet-backdrop" data-sheet-close="backdrop" role="dialog" aria-modal="true" aria-label="ประวัติตัวละคร ' + esc(ch.name) + '">' +
        '<div class="sheet-panel" style="--char-accent:' + esc(faction.color) + ';">' +
          '<div class="sheet-handle-bar">' +
            '<span class="sheet-grabber" aria-hidden="true"></span>' +
            '<button type="button" class="sheet-close-btn" data-sheet-close="button" aria-label="ปิดหน้าต่าง">✕</button>' +
          '</div>' +
          '<div class="sheet-scroll">' +
            '<div class="sheet-hero">' +
              avatarHtml +
              '<div>' +
                '<h2 class="sheet-name">' + esc(ch.name) + '</h2>' +
                (ch.alias ? '<div class="sheet-alias">' + esc(ch.alias) + '</div>' : '') +
                (ch.actor ? '<div class="sheet-actor">แสดงโดย ' + esc(ch.actor) + '</div>' : '') +
              '</div>' +
            '</div>' +
            '<div class="sheet-badges">' +
              '<span class="sheet-badge" style="border-color:' + esc(faction.color) + ';color:' + esc(faction.color) + ';">' + esc(faction.name) + '</span>' +
              (ch.universe ? '<span class="sheet-badge">' + esc(ch.universe) + '</span>' : '') +
              confirmedPill +
            '</div>' +
            '<p class="sheet-intro">' + esc(ch.oneLiner) + '</p>' +
            (powersHtml ? '<div><div class="sheet-section-label">จุดเด่น &amp; พลัง</div><div class="sheet-powers">' + powersHtml + '</div></div>' : '') +
            (appearancesHtml ? '<div><div class="sheet-section-label">ไทม์ไลน์ข้ามเรื่อง (แตะเพื่อข้ามไปอ่าน)</div><div class="appearance-list">' + appearancesHtml + '</div></div>' : '') +
            (ch.doomsdayImportance
              ? '<div class="doomsday-box">' +
                  '<div class="doomsday-box-title">⚡ ความสำคัญใน Avengers: Doomsday</div>' +
                  '<p class="doomsday-box-body">' + esc(ch.doomsdayImportance) + '</p>' +
                '</div>'
              : '') +
          '</div>' +
        '</div>' +
      '</div>';

    var backdrop = root.querySelector('.sheet-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop || e.target.closest('[data-sheet-close="button"]')) {
          close();
          return;
        }
        var jumpBtn = e.target.closest('[data-jump-story]');
        if (jumpBtn) {
          var storyId = jumpBtn.getAttribute('data-jump-story');
          close();
          if (storyId) {
            window.location.hash = '#/story/' + encodeURIComponent(storyId);
          }
        }
      });
    }

    if (activeKeyHandler) {
      document.removeEventListener('keydown', activeKeyHandler);
    }
    activeKeyHandler = function (e) {
      if (e.key === 'Escape') {
        close();
      }
    };
    document.addEventListener('keydown', activeKeyHandler);
  }

  RTD.CharacterSheet = {
    open: open,
    close: close
  };
})(window);
