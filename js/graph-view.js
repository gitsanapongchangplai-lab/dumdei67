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

  function truncate(str, maxLen) {
    if (!str) return '';
    return str.length > maxLen ? str.slice(0, maxLen - 1) + '…' : str;
  }

  var state = {
    mode: 'm1', // 'm1' | 'm2'
    selectedStoryId: 'avengers-doomsday-briefing',
    selectedM2: { kind: 'story', id: 'avengers-doomsday-briefing' }, // { kind: 'char'|'story', id }
    factionFilter: 'ALL',
    searchQuery: '',
    m2Zoom: 1
  };

  function getFactionColor(factionId) {
    var factions = RTD.FACTIONS || [];
    for (var i = 0; i < factions.length; i++) {
      if (factions[i].id === factionId) return factions[i].color;
    }
    return '#10b981';
  }

  function getFactionName(factionId) {
    var factions = RTD.FACTIONS || [];
    for (var i = 0; i < factions.length; i++) {
      if (factions[i].id === factionId) return factions[i].name;
    }
    return factionId || '';
  }

  /* ------------------------------------------------------------------------
     MODE 1: Multiverse Convergence
     ------------------------------------------------------------------------ */
  function buildMode1Layout() {
    var graph = RTD.GRAPH || {};
    var lanes = graph.lanes || [];
    var storyMap = RTD.STORY_MAP || {};
    var hubId = 'avengers-doomsday-briefing';

    var stageW = 1180;
    var stageH = 540;
    var laneCount = Math.max(1, lanes.length);
    var topMargin = 22;
    var laneGap = 12;
    var laneH = Math.floor((stageH - topMargin * 2 - laneGap * (laneCount - 1)) / laneCount);

    var nodePos = {};
    var laneMetas = [];

    lanes.forEach(function (lane, lIdx) {
      var yTop = topMargin + lIdx * (laneH + laneGap);
      var yCenter = yTop + Math.floor(laneH / 2);
      var laneStoryIds = (lane.storyIds || []).filter(function (id) {
        return id !== hubId && !!storyMap[id];
      });

      var startX = 235;
      var endX = 915;
      var count = laneStoryIds.length;
      var nodes = [];

      laneStoryIds.forEach(function (sid, sIdx) {
        var x = count <= 1
          ? Math.round((startX + endX) / 2)
          : Math.round(startX + (sIdx * (endX - startX)) / (count - 1));
        // Slight vertical stagger for crowded Earth-616 lane so labels stay airy
        var yOffset = (count >= 8) ? ((sIdx % 2 === 0) ? -10 : 10) : 0;
        var pos = { x: x, y: yCenter + yOffset, storyId: sid, color: lane.color };
        nodePos[sid] = pos;
        nodes.push(pos);
      });

      laneMetas.push({
        lane: lane,
        yTop: yTop,
        yCenter: yCenter,
        laneH: laneH,
        nodes: nodes
      });
    });

    // Hub position on right
    nodePos[hubId] = { x: 1072, y: Math.round(stageH / 2), storyId: hubId, color: '#10b981' };

    var normalizedCross = (graph.crossLinks || []).map(function (lk) {
      return {
        from: lk.source || lk.from,
        to: lk.target || lk.to,
        label: lk.label || ''
      };
    }).filter(function (lk) {
      return !!nodePos[lk.from] && !!nodePos[lk.to];
    });

    return {
      stageW: stageW,
      stageH: stageH,
      hubId: hubId,
      laneMetas: laneMetas,
      nodePos: nodePos,
      crossLinks: normalizedCross
    };
  }

  function renderMode1() {
    var layout = buildMode1Layout();
    var storyMap = RTD.STORY_MAP || {};
    var selectedId = state.selectedStoryId;

    // Collect connected neighbors & links for selectedId
    var connectedLinkIdx = {};
    var neighborIds = {};
    if (selectedId) neighborIds[selectedId] = true;

    layout.crossLinks.forEach(function (lk, idx) {
      if (lk.from === selectedId || lk.to === selectedId) {
        connectedLinkIdx[idx] = true;
        neighborIds[lk.from] = true;
        neighborIds[lk.to] = true;
      }
    });

    var hasSelection = !!selectedId && !!nodePosOrHub(layout, selectedId);

    // SVG paths: intra-lane lines + cross-universe Bezier curves
    var laneLinesSvg = layout.laneMetas.map(function (lm) {
      if (!lm.nodes.length) return '';
      var pts = lm.nodes.map(function (n) { return n.x + ',' + n.y; });
      // Connect last node softly to hub
      var hub = layout.nodePos[layout.hubId];
      var last = lm.nodes[lm.nodes.length - 1];
      var pathD = 'M ' + pts.join(' L ');
      var hubCurve = 'M ' + last.x + ' ' + last.y + ' C ' + (last.x + 70) + ' ' + last.y + ', ' + (hub.x - 95) + ' ' + hub.y + ', ' + (hub.x - 68) + ' ' + hub.y;
      return (
        '<path d="' + pathD + '" fill="none" stroke="' + esc(lm.lane.color) + '" stroke-width="2" stroke-opacity="0.35" />' +
        '<path d="' + hubCurve + '" fill="none" stroke="' + esc(lm.lane.color) + '" stroke-width="1.8" stroke-opacity="0.28" stroke-dasharray="4 4" />'
      );
    }).join('');

    var crossSvg = layout.crossLinks.map(function (lk, idx) {
      var p1 = layout.nodePos[lk.from];
      var p2 = layout.nodePos[lk.to];
      var midX = (p1.x + p2.x) / 2;
      var dy = p2.y - p1.y;
      var curveBend = Math.abs(dy) < 20 ? -55 : 0;
      var cx1 = p1.x + (p2.x - p1.x) * 0.35;
      var cy1 = p1.y + curveBend;
      var cx2 = p1.x + (p2.x - p1.x) * 0.65;
      var cy2 = p2.y + curveBend;
      var d = 'M ' + p1.x + ' ' + p1.y + ' C ' + cx1 + ' ' + cy1 + ', ' + cx2 + ' ' + cy2 + ', ' + p2.x + ' ' + p2.y;

      var isHl = !!connectedLinkIdx[idx];
      var cls = 'm1-link-path' + (isHl ? ' is-highlighted' : (hasSelection ? ' is-dimmed' : ''));
      var stroke = isHl ? '#10b981' : (p1.color || '#38bdf8');
      var marker = isHl ? 'url(#m1-arrow-active)' : 'url(#m1-arrow)';

      var labelHtml = '';
      if (isHl && lk.label) {
        var lx = Math.round(midX);
        var ly = Math.round((p1.y + p2.y) / 2 + curveBend * 0.65 - 6);
        labelHtml =
          '<g>' +
            '<rect x="' + (lx - 76) + '" y="' + (ly - 11) + '" width="152" height="19" rx="9" fill="#070a0f" fill-opacity="0.92" stroke="#10b981" stroke-width="1" />' +
            '<text x="' + lx + '" y="' + (ly + 2) + '" text-anchor="middle" fill="#ecfdf5" font-size="10" font-weight="600">' + esc(truncate(lk.label, 24)) + '</text>' +
          '</g>';
      }

      return '<path class="' + cls + '" d="' + d + '" stroke="' + esc(stroke) + '" marker-end="' + marker + '" />' + labelHtml;
    }).join('');

    var lanesHtml = layout.laneMetas.map(function (lm) {
      return (
        '<div class="m1-lane-bg" style="top:' + lm.yTop + 'px;height:' + lm.laneH + 'px;"></div>' +
        '<div class="m1-lane-label" style="top:' + lm.yCenter + 'px;">' +
          '<div class="m1-lane-title" style="color:' + esc(lm.lane.color) + ';">' + esc(lm.lane.label) + '</div>' +
          '<div class="m1-lane-sub">' + esc(lm.lane.sublabel || '') + '</div>' +
        '</div>'
      );
    }).join('');

    var nodesHtml = '';
    layout.laneMetas.forEach(function (lm) {
      lm.nodes.forEach(function (pos) {
        var st = storyMap[pos.storyId];
        if (!st) return;
        var poster = getImg('poster', st.id, 0);
        var isSel = selectedId === st.id;
        var isNbr = !isSel && !!neighborIds[st.id];
        var isDim = hasSelection && !neighborIds[st.id];
        var cls = 'm1-node' + (isSel ? ' is-selected' : '') + (isNbr ? ' is-neighbor' : '') + (isDim ? ' is-dimmed' : '');

        nodesHtml +=
          '<button type="button" class="' + cls + '" data-m1-story="' + esc(st.id) + '" style="left:' + pos.x + 'px;top:' + pos.y + 'px;--node-color:' + esc(lm.lane.color) + ';">' +
            (poster ? '<img class="m1-node-thumb" src="' + esc(poster) + '" alt="" loading="lazy">' : '<div class="m1-node-thumb"></div>') +
            '<span class="m1-node-label">' + esc(pad2(st.index)) + ' ' + esc(st.titleTh) + '</span>' +
          '</button>';
      });
    });

    var hubStory = storyMap[layout.hubId] || {};
    var hubPoster = getImg('poster', layout.hubId, 0);
    var hubSelected = selectedId === layout.hubId;

    var stageHtml =
      '<div class="graph-scroll-hint">' +
        '<span>แตะที่หนังแต่ละเรื่องเพื่อไฮไลต์เส้นทางข้ามจักรวาล</span>' +
        '<span>เลื่อนซ้าย–ขวาได้บนมือถือ ↔</span>' +
      '</div>' +
      '<div class="graph-viewport">' +
        '<div class="m1-stage">' +
          lanesHtml +
          '<svg class="m1-svg" viewBox="0 0 ' + layout.stageW + ' ' + layout.stageH + '" aria-hidden="true">' +
            '<defs>' +
              '<marker id="m1-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
                '<path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8" />' +
              '</marker>' +
              '<marker id="m1-arrow-active" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">' +
                '<path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />' +
              '</marker>' +
            '</defs>' +
            laneLinesSvg +
            crossSvg +
          '</svg>' +
          nodesHtml +
          '<button type="button" class="m1-doomsday-hub' + (hubSelected ? ' is-selected' : '') + '" data-m1-story="' + esc(layout.hubId) + '">' +
            (hubPoster ? '<img class="m1-hub-img" src="' + esc(hubPoster) + '" alt="Avengers: Doomsday">' : '') +
            '<div class="m1-hub-title">' + esc(hubStory.titleTh || 'Avengers: Doomsday') + '</div>' +
            '<div class="m1-hub-sub">จุดรวมพลพหุจักรวาล</div>' +
          '</button>' +
        '</div>' +
      '</div>';

    // Inspector Drawer/Bar
    var selStory = storyMap[selectedId];
    var inspectorHtml = '';
    if (selStory) {
      var selPoster = getImg('poster', selStory.id, 0);
      var relatedCross = layout.crossLinks.filter(function (lk) {
        return lk.from === selStory.id || lk.to === selStory.id;
      });
      var chipsHtml = relatedCross.map(function (lk) {
        var otherId = lk.from === selStory.id ? lk.to : lk.from;
        var other = storyMap[otherId];
        var dir = lk.from === selStory.id ? '→' : '←';
        return (
          '<button type="button" class="inspector-link-chip" data-m1-story="' + esc(otherId) + '">' +
            dir + ' ' + esc(other ? other.titleTh : otherId) + ': ' + esc(lk.label) +
          '</button>'
        );
      }).join('');

      inspectorHtml =
        '<div class="inspector-card" style="--inspector-color:' + esc(selStory.accent || '#10b981') + ';">' +
          '<div class="inspector-main">' +
            (selPoster ? '<img class="inspector-img" src="' + esc(selPoster) + '" alt="' + esc(selStory.titleTh) + '">' : '') +
            '<div>' +
              '<div class="inspector-meta">' + esc(pad2(selStory.index)) + ' • ' + esc(selStory.eraLabel) + ' • ' + esc(selStory.universeBadge || selStory.universe) + '</div>' +
              '<h3 class="inspector-title">' + esc(selStory.titleTh) + '</h3>' +
              '<p class="inspector-desc">' + esc(selStory.oneLineHook) + '</p>' +
              (chipsHtml ? '<div class="inspector-links">' + chipsHtml + '</div>' : '') +
            '</div>' +
          '</div>' +
          '<div class="inspector-actions">' +
            '<a href="#/story/' + esc(selStory.id) + '" class="btn-primary-sm">อ่านสตอรี่</a>' +
            '<a href="index.html#/story/' + esc(selStory.id) + '" target="_blank" rel="noopener" class="btn-ghost-sm">เปิดแท็บใหม่ ↗</a>' +
          '</div>' +
        '</div>';
    }

    return stageHtml + inspectorHtml;
  }

  function nodePosOrHub(layout, id) {
    return layout.nodePos && layout.nodePos[id];
  }

  /* ------------------------------------------------------------------------
     MODE 2: Interactive Character-Movie Web (SVG)
     ------------------------------------------------------------------------ */
  function buildMode2Layout() {
    var stories = RTD.STORIES || [];
    var characters = RTD.CHARACTERS || [];
    var graph = RTD.GRAPH || {};
    var links = graph.characterLinks || [];

    var leftFactions = { 'avengers': true, 'f4': true, 'wakanda-tva': true };
    var leftChars = [];
    var rightChars = [];

    characters.forEach(function (ch) {
      if (leftFactions[ch.faction]) leftChars.push(ch);
      else rightChars.push(ch);
    });

    var rowCount = Math.max(leftChars.length, rightChars.length, stories.length, 18);
    var svgW = 1120;
    var topPad = 48;
    var bottomPad = 36;
    var rowStep = 38;
    var svgH = Math.max(740, topPad + bottomPad + rowCount * rowStep);

    var storyPos = {};
    var storyStep = (svgH - topPad - bottomPad) / Math.max(1, stories.length - 1);
    stories.forEach(function (st, idx) {
      storyPos[st.id] = {
        x: 560,
        y: Math.round(topPad + idx * storyStep),
        story: st
      };
    });

    var charPos = {};
    var leftStep = (svgH - topPad - bottomPad) / Math.max(1, leftChars.length - 1);
    leftChars.forEach(function (ch, idx) {
      charPos[ch.id] = {
        x: 205,
        y: Math.round(topPad + idx * leftStep),
        side: 'left',
        char: ch,
        color: getFactionColor(ch.faction)
      };
    });

    var rightStep = (svgH - topPad - bottomPad) / Math.max(1, rightChars.length - 1);
    rightChars.forEach(function (ch, idx) {
      charPos[ch.id] = {
        x: 915,
        y: Math.round(topPad + idx * rightStep),
        side: 'right',
        char: ch,
        color: getFactionColor(ch.faction)
      };
    });

    var validLinks = links.filter(function (lk) {
      return !!charPos[lk.source] && !!storyPos[lk.target];
    });

    return {
      svgW: svgW,
      svgH: svgH,
      stories: stories,
      leftChars: leftChars,
      rightChars: rightChars,
      storyPos: storyPos,
      charPos: charPos,
      links: validLinks
    };
  }

  function renderMode2() {
    var layout = buildMode2Layout();
    var factions = RTD.FACTIONS || [];
    var charMap = RTD.CHARACTER_MAP || {};
    var storyMap = RTD.STORY_MAP || {};
    var q = (state.searchQuery || '').toLowerCase().trim();
    var fFilter = state.factionFilter;

    // Determine visible/highlighted sets
    var sel = state.selectedM2;
    var selKey = sel ? (sel.kind + ':' + sel.id) : '';

    var connectedNodes = {};
    var connectedEdges = {};
    if (sel && sel.id) {
      connectedNodes[selKey] = true;
      layout.links.forEach(function (lk, idx) {
        if ((sel.kind === 'char' && lk.source === sel.id) || (sel.kind === 'story' && lk.target === sel.id)) {
          connectedEdges[idx] = true;
          connectedNodes['char:' + lk.source] = true;
          connectedNodes['story:' + lk.target] = true;
        }
      });
    }

    function isCharMatchedFilter(ch) {
      if (fFilter !== 'ALL' && ch.faction !== fFilter) return false;
      if (q) {
        var hay = [ch.name, ch.alias, ch.actor].join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    }

    function isStoryMatchedSearch(st) {
      if (!q) return true;
      var hay = [st.titleTh, st.titleEn, st.eraLabel].join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    }

    // Faction filter pills
    var pillsHtml =
      '<button type="button" class="filter-pill' + (fFilter === 'ALL' ? ' is-active' : '') + '" data-m2-faction="ALL" style="--pill-color:#10b981;">ทุกฝ่าย (37)</button>' +
      factions.map(function (f) {
        var active = fFilter === f.id ? ' is-active' : '';
        return '<button type="button" class="filter-pill' + active + '" data-m2-faction="' + esc(f.id) + '" style="--pill-color:' + esc(f.color) + ';">' + esc(f.badge || f.name) + '</button>';
      }).join('');

    // Build SVG edges
    var edgesSvg = layout.links.map(function (lk, idx) {
      var cp = layout.charPos[lk.source];
      var sp = layout.storyPos[lk.target];
      var sx = cp.x + (cp.side === 'left' ? 14 : -14);
      var tx = sp.x + (cp.side === 'left' ? -92 : 92);
      var mx = Math.round((sx + tx) / 2);
      var d = 'M ' + sx + ' ' + cp.y + ' C ' + mx + ' ' + cp.y + ', ' + mx + ' ' + sp.y + ', ' + tx + ' ' + sp.y;

      var isSelEdge = !!connectedEdges[idx];
      var passesFilter = (fFilter === 'ALL' || cp.char.faction === fFilter) && (!q || isCharMatchedFilter(cp.char) || isStoryMatchedSearch(sp.story));

      var cls = 'm2-edge';
      if (sel && sel.id) {
        cls += isSelEdge ? ' is-highlighted' : ' is-dimmed';
      } else if (!passesFilter) {
        cls += ' is-dimmed';
      } else if (fFilter !== 'ALL' || q) {
        cls += ' is-highlighted';
      }

      return '<path class="' + cls + '" d="' + d + '" stroke="' + esc(cp.color) + '" />';
    }).join('');

    // Build Character SVG Nodes
    var charNodesSvg = '';
    Object.keys(layout.charPos).forEach(function (cid) {
      var cp = layout.charPos[cid];
      var ch = cp.char;
      var isSelected = sel && sel.kind === 'char' && sel.id === cid;
      var isNeighbor = sel && !!connectedNodes['char:' + cid];
      var matchesFilter = isCharMatchedFilter(ch);

      var dimmed = false;
      if (sel && sel.id) {
        dimmed = !isNeighbor;
      } else if (!matchesFilter) {
        dimmed = true;
      }

      var labelX = cp.side === 'left' ? (cp.x - 18) : (cp.x + 18);
      var anchor = cp.side === 'left' ? 'end' : 'start';
      var r = isSelected ? 13 : 10;

      charNodesSvg +=
        '<g class="m2-node' + (dimmed ? ' is-dimmed' : '') + '" data-m2-node="char" data-m2-id="' + esc(cid) + '">' +
          (isSelected ? '<circle cx="' + cp.x + '" cy="' + cp.y + '" r="18" fill="none" stroke="#ffffff" stroke-width="2" />' : '') +
          '<circle cx="' + cp.x + '" cy="' + cp.y + '" r="' + r + '" fill="#0f1520" stroke="' + esc(cp.color) + '" stroke-width="' + (isSelected || isNeighbor ? 3 : 2) + '" />' +
          '<circle cx="' + cp.x + '" cy="' + cp.y + '" r="4.5" fill="' + esc(cp.color) + '" />' +
          '<text x="' + labelX + '" y="' + (cp.y + 4) + '" text-anchor="' + anchor + '" fill="' + (isSelected ? '#ffffff' : '#e2e8f0') + '" font-size="11.5" font-weight="' + (isSelected ? '700' : '600') + '">' +
            esc(ch.name) +
          '</text>' +
        '</g>';
    });

    // Build Movie SVG Nodes (Center Spine)
    var storyNodesSvg = layout.stories.map(function (st) {
      var sp = layout.storyPos[st.id];
      var isSelected = sel && sel.kind === 'story' && sel.id === st.id;
      var isNeighbor = sel && !!connectedNodes['story:' + st.id];

      // Also keep story highlighted if any matching character links to it during filter/search
      var linkedToFilteredChar = false;
      if (!sel || !sel.id) {
        if (fFilter === 'ALL' && !q) {
          linkedToFilteredChar = true;
        } else if (q && isStoryMatchedSearch(st)) {
          linkedToFilteredChar = true;
        } else {
          for (var i = 0; i < layout.links.length; i++) {
            var lk = layout.links[i];
            if (lk.target === st.id && layout.charPos[lk.source] && isCharMatchedFilter(layout.charPos[lk.source].char)) {
              linkedToFilteredChar = true;
              break;
            }
          }
        }
      }

      var dimmed = (sel && sel.id) ? !isNeighbor : !linkedToFilteredChar;
      var accent = st.accent || '#10b981';

      return (
        '<g class="m2-node' + (dimmed ? ' is-dimmed' : '') + '" data-m2-node="story" data-m2-id="' + esc(st.id) + '">' +
          '<rect x="' + (sp.x - 92) + '" y="' + (sp.y - 14) + '" width="184" height="28" rx="14" fill="#0d131d" stroke="' + esc(isSelected ? '#ffffff' : accent) + '" stroke-width="' + (isSelected ? 2.5 : 1.5) + '" />' +
          '<circle cx="' + (sp.x - 76) + '" cy="' + sp.y + '" r="4.5" fill="' + esc(accent) + '" />' +
          '<text x="' + (sp.x - 65) + '" y="' + (sp.y + 4) + '" fill="#f8fafc" font-size="11.5" font-weight="700">' +
            esc(pad2(st.index)) + ' ' + esc(truncate(st.titleTh, 21)) +
          '</text>' +
        '</g>'
      );
    }).join('');

    var zoomPct = Math.round(state.m2Zoom * 100);
    var stageWidthPx = Math.round(1080 * state.m2Zoom);

    var controlsHtml =
      '<div class="m2-controls">' +
        '<div class="pill-row">' + pillsHtml + '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
          '<div class="search-box" style="width:220px;">' +
            '<span class="search-icon" aria-hidden="true">🔍</span>' +
            '<input type="search" id="m2-search-input" class="search-input" placeholder="ค้นหาตัวละคร หรือหนัง..." value="' + esc(state.searchQuery) + '" aria-label="ค้นหาในใยแมงมุม">' +
          '</div>' +
          '<div class="m2-zoom-bar">' +
            '<button type="button" class="filter-pill" data-m2-zoom="out" aria-label="ซูมออก">−</button>' +
            '<span class="story-year-tag">' + zoomPct + '%</span>' +
            '<button type="button" class="filter-pill" data-m2-zoom="in" aria-label="ซูมเข้า">+</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    var svgHtml =
      '<div class="graph-scroll-hint">' +
        '<span>แตะตัวละครหรือหนังเพื่อดูเส้นเชื่อมโยง</span>' +
        '<span>เลื่อนดูแผนผังซ้าย–ขวาได้ ↔</span>' +
      '</div>' +
      '<div class="graph-viewport">' +
        '<div class="m2-svg-stage" style="width:' + stageWidthPx + 'px;">' +
          '<svg class="m2-svg" viewBox="0 0 ' + layout.svgW + ' ' + layout.svgH + '" role="img" aria-label="ใยแมงมุมความสัมพันธ์ตัวละครและหนัง">' +
            '<text x="205" y="24" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">ตัวละคร (Avengers • F4 • Wakanda/TVA)</text>' +
            '<text x="560" y="24" text-anchor="middle" fill="#10b981" font-size="11.5" font-weight="700">ไทม์ไลน์ภาพยนตร์ (00–17)</text>' +
            '<text x="915" y="24" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">ตัวละคร (Doom • New Avengers • X-Men)</text>' +
            edgesSvg +
            storyNodesSvg +
            charNodesSvg +
          '</svg>' +
        '</div>' +
      '</div>';

    // Mode 2 Inspector Card
    var inspectorHtml = '';
    if (sel && sel.kind === 'char' && charMap[sel.id]) {
      var ch = charMap[sel.id];
      var fColor = getFactionColor(ch.faction);
      var portrait = getImg('character', ch.id, 0);
      var charLinks = layout.links.filter(function (lk) { return lk.source === ch.id; });
      var connChips = charLinks.map(function (lk) {
        var st = storyMap[lk.target];
        return (
          '<button type="button" class="inspector-link-chip" data-m2-select-story="' + esc(lk.target) + '">' +
            esc(st ? pad2(st.index) + ' ' + st.titleTh : lk.target) + ' (' + esc(lk.label) + ')' +
          '</button>'
        );
      }).join('');

      inspectorHtml =
        '<div class="inspector-card" style="--inspector-color:' + esc(fColor) + ';">' +
          '<div class="inspector-main">' +
            (portrait ? '<img class="inspector-img is-circle" src="' + esc(portrait) + '" alt="' + esc(ch.name) + '">' : '') +
            '<div>' +
              '<div class="inspector-meta">' + esc(getFactionName(ch.faction)) + (ch.universe ? ' • ' + esc(ch.universe) : '') + '</div>' +
              '<h3 class="inspector-title">' + esc(ch.name) + (ch.actor ? ' (' + esc(ch.actor) + ')' : '') + '</h3>' +
              '<p class="inspector-desc">' + esc(ch.oneLiner) + '</p>' +
              (connChips ? '<div class="inspector-links">' + connChips + '</div>' : '') +
            '</div>' +
          '</div>' +
          '<div class="inspector-actions">' +
            '<button type="button" class="btn-primary-sm" data-open-dossier="' + esc(ch.id) + '">ดูประวัติตัวละคร</button>' +
          '</div>' +
        '</div>';
    } else if (sel && sel.kind === 'story' && storyMap[sel.id]) {
      var st = storyMap[sel.id];
      var poster = getImg('poster', st.id, 0);
      var stLinks = layout.links.filter(function (lk) { return lk.target === st.id; });
      var stChips = stLinks.slice(0, 8).map(function (lk) {
        var c = charMap[lk.source];
        return (
          '<button type="button" class="inspector-link-chip" data-m2-select-char="' + esc(lk.source) + '">' +
            esc(c ? c.name : lk.source) +
          '</button>'
        );
      }).join('');

      inspectorHtml =
        '<div class="inspector-card" style="--inspector-color:' + esc(st.accent || '#10b981') + ';">' +
          '<div class="inspector-main">' +
            (poster ? '<img class="inspector-img" src="' + esc(poster) + '" alt="' + esc(st.titleTh) + '">' : '') +
            '<div>' +
              '<div class="inspector-meta">' + esc(pad2(st.index)) + ' • ' + esc(st.eraLabel) + ' • ' + esc(st.universeBadge || st.universe) + '</div>' +
              '<h3 class="inspector-title">' + esc(st.titleTh) + '</h3>' +
              '<p class="inspector-desc">' + esc(st.oneLineHook) + '</p>' +
              (stChips ? '<div class="inspector-links">' + stChips + '</div>' : '') +
            '</div>' +
          '</div>' +
          '<div class="inspector-actions">' +
            '<a href="#/story/' + esc(st.id) + '" class="btn-primary-sm">อ่านสตอรี่นี้</a>' +
            '<a href="index.html#/story/' + esc(st.id) + '" target="_blank" rel="noopener" class="btn-ghost-sm">เปิดแท็บใหม่ ↗</a>' +
          '</div>' +
        '</div>';
    }

    return controlsHtml + svgHtml + inspectorHtml;
  }

  function render() {
    var container = document.getElementById('app-root');
    if (!container) return;

    var prevViewport = container.querySelector('.graph-viewport');
    var prevScrollLeft = prevViewport ? prevViewport.scrollLeft : 0;

    if (typeof RTD.resetTheme === 'function') {
      RTD.resetTheme();
    }

    var bodyHtml = state.mode === 'm1' ? renderMode1() : renderMode2();

    container.innerHTML =
      '<div class="page-container">' +
        '<div class="map-header-row">' +
          '<div class="section-header" style="margin-bottom:0;">' +
            '<h1 class="section-title">แผนผังเชื่อมโยงสู่ Avengers: Doomsday</h1>' +
            '<p class="section-subtitle">สำรวจเส้นทางพหุจักรวาลและใยแมงมุมตัวละครที่เชื่อมหนังทุกเรื่องเข้าด้วยกัน</p>' +
          '</div>' +
          '<div class="mode-switcher" role="tablist" aria-label="สลับโหมดแผนผัง">' +
            '<button type="button" class="mode-btn' + (state.mode === 'm1' ? ' is-active' : '') + '" data-map-mode="m1" role="tab" aria-selected="' + (state.mode === 'm1') + '">โหมด 1: เส้นทางพหุจักรวาล</button>' +
            '<button type="button" class="mode-btn' + (state.mode === 'm2' ? ' is-active' : '') + '" data-map-mode="m2" role="tab" aria-selected="' + (state.mode === 'm2') + '">โหมด 2: ใยแมงมุมตัวละคร–หนัง</button>' +
          '</div>' +
        '</div>' +
        '<div id="map-body-mount">' + bodyHtml + '</div>' +
      '</div>';

    var nextViewport = container.querySelector('.graph-viewport');
    if (nextViewport && prevScrollLeft > 0) {
      nextViewport.scrollLeft = prevScrollLeft;
    }

    bindEvents(container);
  }

  function bindEvents(container) {
    var pageEl = container.querySelector('.page-container');
    if (!pageEl) return;

    pageEl.addEventListener('click', function (e) {
      var modeBtn = e.target.closest('[data-map-mode]');
      if (modeBtn) {
        var nextMode = modeBtn.getAttribute('data-map-mode');
        if (nextMode && nextMode !== state.mode) {
          state.mode = nextMode;
          render();
        }
        return;
      }

      var m1Node = e.target.closest('[data-m1-story]');
      if (m1Node) {
        state.selectedStoryId = m1Node.getAttribute('data-m1-story');
        render();
        return;
      }

      var factionBtn = e.target.closest('[data-m2-faction]');
      if (factionBtn) {
        state.factionFilter = factionBtn.getAttribute('data-m2-faction') || 'ALL';
        state.selectedM2 = null;
        render();
        return;
      }

      var zoomBtn = e.target.closest('[data-m2-zoom]');
      if (zoomBtn) {
        var dir = zoomBtn.getAttribute('data-m2-zoom');
        if (dir === 'in') state.m2Zoom = Math.min(1.6, Math.round((state.m2Zoom + 0.15) * 100) / 100);
        else state.m2Zoom = Math.max(0.85, Math.round((state.m2Zoom - 0.15) * 100) / 100);
        render();
        return;
      }

      var m2Node = e.target.closest('[data-m2-node]');
      if (m2Node) {
        state.selectedM2 = {
          kind: m2Node.getAttribute('data-m2-node'),
          id: m2Node.getAttribute('data-m2-id')
        };
        render();
        return;
      }

      var selStoryBtn = e.target.closest('[data-m2-select-story]');
      if (selStoryBtn) {
        state.selectedM2 = { kind: 'story', id: selStoryBtn.getAttribute('data-m2-select-story') };
        render();
        return;
      }

      var selCharBtn = e.target.closest('[data-m2-select-char]');
      if (selCharBtn) {
        state.selectedM2 = { kind: 'char', id: selCharBtn.getAttribute('data-m2-select-char') };
        render();
        return;
      }

      var dossierBtn = e.target.closest('[data-open-dossier]');
      if (dossierBtn && RTD.CharacterSheet) {
        RTD.CharacterSheet.open(dossierBtn.getAttribute('data-open-dossier'));
      }
    });

    var m2Search = container.querySelector('#m2-search-input');
    if (m2Search) {
      m2Search.addEventListener('input', function (e) {
        state.searchQuery = e.target.value || '';
        state.selectedM2 = null;
        render();
        var nextInput = document.getElementById('m2-search-input');
        if (nextInput) {
          nextInput.focus();
          var len = nextInput.value.length;
          nextInput.setSelectionRange(len, len);
        }
      });
    }
  }

  function mount() {
    render();
  }

  function unmount() {}

  RTD.GraphView = {
    mount: mount,
    unmount: unmount
  };
})(window);
