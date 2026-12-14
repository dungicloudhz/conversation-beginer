/* Màn hình một bài: video + thanh điều khiển + phụ đề dưới video (cột trái),
   các tab luyện tập (cột phải). Tab nằm trong js/tabs/*.js, dùng chung đối tượng ctx:
     ctx.lesson · ctx.cues · ctx.analysis · ctx.prog · ctx.cur · ctx.sub ('both'|'en'|'vi'|'off')
     ctx.goto(i, {play}) · ctx.playCue(i, opt) · ctx.saveProg() · ctx.player · ctx.settings
   Mỗi tab là hàm (ctx, el) → { onCue?, onWord?, onSelect?, onSub?, onKey?, destroy?, hideCaption? } */
(function (Y) {
  'use strict';
  var U = Y.util, esc = U.esc;
  Y.tabs = Y.tabs || {};

  var TABS = [
    ['transcript', '📜', 'Phụ đề'],
    ['shadow', '🗣️', 'Shadowing'],
    ['cloze', '🧩', 'Điền từ'],
    ['dictation', '⌨️', 'Chính tả'],
    ['vocab', '📚', 'Từ vựng'],
    ['grammar', '📐', 'Ngữ pháp']
  ];
  var SUBS = [['both', 'Song ngữ'], ['en', 'EN'], ['vi', 'VI'], ['off', 'Ẩn']];
  var RATES = [0.5, 0.75, 1, 1.25];

  Y.openLesson = function (app, lesson) {
    var settings = U.load('settings', {});
    /* Nút nổi "Bài tiếp theo" + trang chuyển bài (panel trượt): tiến độ nhóm, bài đang học,
       thẻ lớn bài tiếp theo và danh sách mọi bài trong nhóm */
    function thumbOf(l, size) {
      var t = Y.TOPICS[l.topic] || Y.TOPICS.general;
      return l.videoId ? '<img src="https://i.ytimg.com/vi/' + esc(l.videoId) + '/' + (size || 'mqdefault') + '.jpg" alt="" loading="lazy" onerror="this.remove()">'
        : '<span>' + esc(l.icon || t.icon) + '</span>';
    }
    function metaOf(l) { return l.cues.length + ' câu' + (l.level ? ' · ' + esc(l.level) : ''); }
    function groupSheet() {
      if (mates.length < 2) return '';
      var name = grp || 'Chưa xếp nhóm';
      var sums = mates.map(function (l) { return Y.store.summary(l); });
      var pcts = sums.map(function (sm) { return Math.round(sm.avg * 100); });
      var doneCount = pcts.filter(function (p) { return p >= 90; }).length;
      var groupPct = Math.round(pcts.reduce(function (x, y) { return x + y; }, 0) / mates.length);
      /* bài tiếp theo: bài kế sau; nếu là bài cuối thì bài đầu tiên chưa xong */
      var nextIdx = at + 1 < mates.length ? at + 1 : pcts.findIndex(function (p, n) { return p < 90 && n !== at; });
      var next = nextIdx >= 0 ? mates[nextIdx] : null, isWrap = next && nextIdx < at;
      var curPct = pcts[at];

      var items = mates.map(function (l, n) {
        var pct = pcts[n], cur = n === at;
        return '<li class="gl-item' + (cur ? ' cur' : '') + (n === nextIdx ? ' nx' : '') + '" data-id="' + esc(l.id) + '" title="' + esc(l.title) + '">' +
          '<span class="gl-n">' + (cur ? '<i class="eq"><b></b><b></b><b></b></i>' : n + 1) + '</span>' +
          '<span class="gl-th">' + thumbOf(l) + (pct >= 90 ? '<em class="gl-ok">✓</em>' : '') + '</span>' +
          '<span class="gl-tx"><b>' + esc(l.title) + '</b><small>' + metaOf(l) +
          (cur ? ' · <em>đang học</em>' : n === nextIdx ? ' · <em class="nx">tiếp theo</em>' : '') + '</small>' +
          '<span class="bar"><i style="width:' + pct + '%"></i></span></span>' +
          '<span class="gl-p' + (pct >= 90 ? ' ok' : '') + '">' + (pct >= 90 ? 'Xong' : sums[n].started ? pct + '%' : '') + '</span></li>';
      }).join('');

      var fab = '<button class="fab" id="gFab" title="Bài tiếp theo & danh sách nhóm (N)">' +
        '<span class="fab-ring" style="--p:' + groupPct + '"><span class="fab-th">' + (next ? thumbOf(next, 'default') : '<span>🎉</span>') + '</span></span>' +
        '<span class="fab-tx"><small>' + (next ? (isWrap ? 'Còn bài chưa xong' : 'Bài tiếp theo') : 'Đã xong cả nhóm') + ' · ' + (at + 1) + '/' + mates.length + '</small>' +
        '<b>' + (next ? esc(next.title) : esc(name)) + '</b></span>' +
        '<span class="fab-go" style="--p:' + groupPct + '"><span>' + (next ? '▶' : '🎉') + '</span></span>' +
        '<span class="fab-badge">' + (at + 1) + '/' + mates.length + '</span></button>';

      var hero = next
        ? '<div class="gs-next" data-id="' + esc(next.id) + '">' +
            '<div class="gs-label">' + (isWrap ? '↺ Quay lại bài chưa xong' : '⏭ Bài tiếp theo') + '</div>' +
            '<div class="gs-cover">' + thumbOf(next, 'hqdefault') + '<span class="gs-play">▶</span>' +
              '<span class="gs-badge">' + (nextIdx + 1) + '/' + mates.length + '</span></div>' +
            '<h4>' + esc(next.title) + '</h4>' +
            '<p class="muted">' + metaOf(next) + (sums[nextIdx].started ? ' · đã học ' + pcts[nextIdx] + '%' : ' · bài mới') + '</p>' +
            '<button class="btn pri gs-go" data-id="' + esc(next.id) + '">▶ Học bài tiếp theo</button></div>'
        : '<div class="gs-next done"><div class="gs-confetti">🎉</div><h4>Bạn đã hoàn thành cả nhóm!</h4>' +
            '<p class="muted">Tất cả ' + mates.length + ' bài trong “' + esc(name) + '” đã đạt từ 90% trở lên.</p>' +
            '<a class="btn" href="#/">← Về Thư viện chọn nhóm khác</a></div>';

      return fab +
        '<div class="gsheet" id="gSheet" hidden>' +
        '<div class="gs-back" data-close></div>' +
        '<aside class="gs-panel" role="dialog" aria-modal="true" aria-label="Các bài trong nhóm ' + esc(name) + '">' +
          '<header class="gs-head"><div><small>📁 Nhóm bài học</small><h3>' + esc(name) + '</h3>' +
            '<p>' + mates.length + ' bài · xong ' + doneCount + ' · trung bình ' + groupPct + '%</p></div>' +
            '<button class="ib gs-x" data-close title="Đóng (Esc)">✕</button></header>' +
          '<div class="gs-steps">' + mates.map(function (l, n) {
            return '<i class="' + (pcts[n] >= 90 ? 'ok' : '') + (n === at ? ' cur' : '') + '" title="' + esc(l.title) + '"></i>';
          }).join('') + '</div>' +
          '<div class="gs-now"><span class="gs-now-l">Đang học</span><b>' + esc(lesson.title) + '</b>' +
            '<span class="bar"><i style="width:' + curPct + '%"></i></span><span class="gs-now-p">' + curPct + '%</span></div>' +
          hero +
          '<h5 class="gs-h">Tất cả bài trong nhóm</h5>' +
          '<ol class="gl" id="gList">' + items + '</ol>' +
        '</aside></div>';
    }

    var ctx = {
      lesson: lesson,
      cues: lesson.cues,
      analysis: Y.analyzer.analyze(lesson),
      prog: Y.store.prog(lesson.id),
      settings: settings,
      sub: settings.sub || 'both',
      rate: RATES.indexOf(settings.rate) >= 0 ? settings.rate : 1,
      loop: false,
      karaoke: settings.karaoke !== false,
      word: null,
      showCaption: false
    };
    ctx.cur = Math.min(ctx.prog.last || 0, ctx.cues.length - 1);
    var tabName = TABS.some(function (t) { return t[0] === settings.tab; }) ? settings.tab : 'transcript';
    var topic = Y.TOPICS[lesson.topic] || Y.TOPICS.general;
    /* Các bài cùng nhóm: chuyển nhanh bằng ◀ ▶ hoặc danh sách */
    var grp = Y.store.groupOf(lesson);
    /* Bài chưa xếp nhóm: danh sách là các bài chưa xếp nhóm khác */
    var mates = Y.store.all().filter(function (l) { return Y.store.groupOf(l) === grp; });
    var at = mates.findIndex(function (l) { return l.id === lesson.id; });
    var gnav = '<div class="gnav">' +
      (lesson.builtin ? '<span class="gn-name">📁 ' + esc(grp) + '</span>'
        : '<button class="gn-name" id="gMove" title="Chuyển bài này sang nhóm khác">📁 ' + (grp ? esc(grp) : '<i>Chưa xếp nhóm</i>') + ' ▾</button>') +
      (mates.length > 1
        ? '<button class="ib" id="gPrev" title="Bài trước trong nhóm"' + (at <= 0 ? ' disabled' : '') + '>◀</button>' +
          '<span class="gpos">' + (at + 1) + '/' + mates.length + '</span>' +
          '<button class="ib" id="gNext" title="Bài sau trong nhóm"' + (at >= mates.length - 1 ? ' disabled' : '') + '>▶</button>'
        : '') + '</div>';

    app.innerHTML =
      '<div class="lesson">' +
      '<section class="stage">' +
      '  <div class="lhead"><a class="back" href="#/">← Thư viện</a><div class="lt">' +
      '    <h1>' + esc(lesson.title) + '</h1>' +
      '    <p>' + topic.icon + ' ' + esc(topic.name) + (lesson.level ? ' · ' + esc(lesson.level) : '') + ' · ' + ctx.cues.length + ' câu' +
      (lesson.vi ? ' · <i>' + esc(lesson.vi) + '</i>' : '') + '</p>' + gnav + '</div>' +
      '    <button class="btn sm ghost" id="lExport" title="Tải bài học (.json) để sao lưu hoặc chia sẻ">⬇︎ JSON</button></div>' +
      '  <div class="video" id="video"></div>' +
      '  <div class="warn-line" id="pErr" hidden></div>' +
      '  <div class="ctrl">' +
      '    <div class="seg">' +
      '      <button id="cPrev" title="Câu trước (←)">⏮</button>' +
      '      <button id="cPlay" class="main" title="Phát / dừng (Space)">▶</button>' +
      '      <button id="cNext" title="Câu sau (→)">⏭</button>' +
      '      <button id="cRep" title="Nghe lại câu (R)">↺ Câu</button>' +
      '      <button id="cLoop" title="Lặp câu hiện tại (L)">🔁</button>' +
      '      <button id="cKara" title="Karaoke: sáng từ đang được nói (K)"' + (ctx.karaoke ? ' class="on"' : '') + '>🎤</button>' +
      '    </div>' +
      '    <div class="seg" id="cRate">' + RATES.map(function (r) {
        return '<button data-r="' + r + '"' + (r === ctx.rate ? ' class="on"' : '') + '>' + r + '×</button>';
      }).join('') + '</div>' +
      '    <div class="seg" id="cSub" title="Phụ đề (S)">' + SUBS.map(function (s) {
        return '<button data-s="' + s[0] + '"' + (s[0] === ctx.sub ? ' class="on"' : '') + '>' + s[1] + '</button>';
      }).join('') + '</div>' +
      '  </div>' +
      '  <div class="caption" id="caption"></div>' +
      '  <p class="keys"><kbd>Space</kbd> phát/dừng · <kbd>←</kbd><kbd>→</kbd> đổi câu · <kbd>R</kbd> nghe lại · <kbd>L</kbd> lặp · <kbd>K</kbd> karaoke · <kbd>S</kbd> phụ đề · <kbd>N</kbd> bài tiếp · <kbd>1</kbd>–<kbd>6</kbd> chuyển tab · bấm vào từ để xem nghĩa</p>' +
      '</section>' +
      '<section class="work">' +
      '  <nav class="tabs" id="tabs">' + TABS.map(function (t, n) {
        return '<button data-t="' + t[0] + '" title="Phím ' + (n + 1) + '"><span>' + t[1] + '</span> ' + t[2] + '</button>';
      }).join('') + '</nav>' +
      '  <div id="panel"></div>' +
      '</section></div>' + groupSheet();

    var $ = function (s) { return U.$(s, app); };
    var caption = $('#caption'), playBtn = $('#cPlay');
    var tab = null;

    if (location.protocol === 'file:' && lesson.videoId) {
      showErr('Đang mở trang trực tiếp từ file: video YouTube có thể không phát. Chạy <code>python3 tools/server.py</code> rồi mở <code>http://localhost:8000</code>.');
    }
    function showErr(html) { var e = $('#pErr'); e.innerHTML = '⚠️ ' + html; e.hidden = false; }

    ctx.player = Y.createPlayer($('#video'), lesson, {
      onCue: function (i) {
        if (i === ctx.cur) return;
        ctx.cur = i;
        ctx.prog.last = i;
        renderCaption();
        if (tab && tab.onCue) tab.onCue(i);
      },
      /* Karaoke: từ thứ k của câu i đang được nói */
      onWord: function (i, k) {
        ctx.word = { i: i, k: k };
        if (!ctx.karaoke) return;
        if (i === ctx.cur) U.karaoke(caption, k);
        if (tab && tab.onWord) tab.onWord(i, k);
      },
      onState: function (on) { playBtn.textContent = on ? '⏸' : '▶'; playBtn.classList.toggle('on', on); },
      onError: function (msg) { showErr(esc(msg)); }
    });
    ctx.player.setRate(ctx.rate);
    ctx.player.seekCue(ctx.cur);

    var saveTimer;
    ctx.saveProg = function () {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(function () { Y.store.saveProg(lesson.id, ctx.prog); }, 300);
    };
    ctx.goto = function (i, opt) {
      opt = opt || {};
      i = Math.max(0, Math.min(ctx.cues.length - 1, i));
      ctx.cur = i;
      ctx.prog.last = i;
      ctx.saveProg();
      ctx.showCaption = false;
      if (!opt.play) { ctx.player.pause(); ctx.player.seekCue(i); }
      renderCaption();
      if (tab && tab.onSelect) tab.onSelect(i);
      if (opt.play) return ctx.playCue(i);
      return Promise.resolve();
    };
    ctx.playCue = function (i, opt) {
      opt = opt || {};
      if (i == null) i = ctx.cur;
      return ctx.player.playCue(i, { loop: opt.loop != null ? opt.loop : ctx.loop });
    };
    ctx.cueDuration = function (i) { return ctx.player.cueDuration(i == null ? ctx.cur : i); };
    ctx.setSettings = function (patch) { Object.assign(settings, patch); U.save('settings', settings); };

    function renderCaption() {
      var c = ctx.cues[ctx.cur];
      if (!c) { caption.innerHTML = ''; return; }
      var who = c.s && lesson.speakers && lesson.speakers[c.s] ? '<span class="spk">' + esc(lesson.speakers[c.s]) + '</span>' : '';
      var num = '<span class="cnum">' + (ctx.cur + 1) + '/' + ctx.cues.length + '</span>';
      if (tab && tab.hideCaption && !ctx.showCaption) {
        caption.innerHTML = num + '<div class="cap-hide">🙈 Phụ đề đang ẩn để bạn luyện nghe. <button class="lnk" id="capShow">Hiện</button></div>';
        return;
      }
      if (ctx.sub === 'off' && !ctx.showCaption) {
        caption.innerHTML = num + '<div class="cap-hide">Phụ đề đang tắt. <button class="lnk" id="capShow">Hiện câu này</button></div>';
        return;
      }
      var en = ctx.sub !== 'vi' || ctx.showCaption ? '<div class="cap-en">' + who + U.wordsHtml(c.en) + '</div>' : '';
      var vi = (ctx.sub === 'vi' || ctx.sub === 'both' || ctx.showCaption) && c.vi ? '<div class="cap-vi">' + esc(c.vi) + '</div>' : '';
      if (ctx.sub === 'vi' && !c.vi) vi = '<div class="cap-vi muted">(chưa có bản dịch câu này)</div>';
      caption.innerHTML = num + en + vi;
      if (ctx.karaoke && ctx.word && ctx.word.i === ctx.cur) U.karaoke(caption, ctx.word.k);
    }
    ctx.renderCaption = renderCaption;

    caption.addEventListener('click', function (e) {
      if (e.target.id === 'capShow') { ctx.showCaption = true; renderCaption(); return; }
      var w = e.target.closest('.wd');
      if (w) Y.wordPop.show(w.dataset.w, w, { ctx: ctx, cue: ctx.cur });
    });

    function setSub(s) {
      ctx.sub = s;
      ctx.setSettings({ sub: s });
      U.$$('#cSub button', app).forEach(function (b) { b.classList.toggle('on', b.dataset.s === s); });
      renderCaption();
      if (tab && tab.onSub) tab.onSub(s);
    }
    function setLoop(on) {
      ctx.loop = on;
      $('#cLoop').classList.toggle('on', on);
      if (on) ctx.playCue(ctx.cur, { loop: true });
      else if (ctx.player.isPlaying()) ctx.player.pause();
    }
    function setKaraoke(on) {
      ctx.karaoke = on;
      ctx.setSettings({ karaoke: on });
      $('#cKara').classList.toggle('on', on);
      var w = ctx.word || { i: ctx.cur, k: -1 };
      U.karaoke(caption, on && w.i === ctx.cur ? w.k : -1);
      if (tab && tab.onWord) tab.onWord(w.i, on ? w.k : -1);
      U.toast(on ? '🎤 Karaoke: bật (từ đang nói sẽ sáng lên)' : '🎤 Karaoke: tắt');
    }
    function toggle() {
      if (ctx.player.isPlaying()) ctx.player.pause();
      else ctx.player.play();
    }

    $('#cPlay').onclick = toggle;
    $('#cPrev').onclick = function () { ctx.goto(ctx.cur - 1, { play: true }); };
    $('#cNext').onclick = function () { ctx.goto(ctx.cur + 1, { play: true }); };
    $('#cRep').onclick = function () { ctx.playCue(ctx.cur); };
    $('#cLoop').onclick = function () { setLoop(!ctx.loop); };
    $('#cKara').onclick = function () { setKaraoke(!ctx.karaoke); };
    $('#cRate').onclick = function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      ctx.rate = +b.dataset.r;
      ctx.player.setRate(ctx.rate);
      ctx.setSettings({ rate: ctx.rate });
      U.$$('#cRate button', app).forEach(function (x) { x.classList.toggle('on', x === b); });
    };
    $('#cSub').onclick = function (e) { var b = e.target.closest('button'); if (b) setSub(b.dataset.s); };
    /* Trang chuyển bài */
    var sheet = $('#gSheet');
    function sheetOpen() { return sheet && !sheet.hidden; }
    function openSheet() {
      if (!sheet) return;
      Y.wordPop.hide();
      sheet.hidden = false;
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(function () { sheet.classList.add('open'); });
      var curLi = U.$('.gl-item.cur', sheet), gl = $('#gList');
      if (curLi && gl) gl.scrollTop = curLi.offsetTop - gl.clientHeight / 2;
      var go = U.$('.gs-go', sheet) || U.$('.gs-x', sheet);
      setTimeout(function () { go && go.focus(); }, 60);
    }
    function closeSheet() {
      if (!sheetOpen()) return;
      sheet.classList.remove('open');
      document.body.style.overflow = '';
      setTimeout(function () { if (!sheet.classList.contains('open')) sheet.hidden = true; }, 260);
      $('#gFab') && $('#gFab').focus();
    }
    if (sheet) {
      /* Nút thu gọn: rê chuột (hoặc chạm lần đầu trên màn hình cảm ứng) để mở to, bấm để mở trang chuyển bài */
      var fab = $('#gFab'), fabT;
      var touchOnly = window.matchMedia && matchMedia('(hover: none)').matches;
      fab.onclick = function () {
        if (touchOnly && !fab.classList.contains('exp')) {
          fab.classList.add('exp');
          clearTimeout(fabT);
          fabT = setTimeout(function () { fab.classList.remove('exp'); }, 4000);
          return;
        }
        clearTimeout(fabT);
        fab.classList.remove('exp');
        openSheet();
      };
      sheet.addEventListener('click', function (e) {
        if (e.target.closest('[data-close]')) return closeSheet();
        var a = e.target.closest('[data-id]');
        if (a && a.dataset.id === lesson.id) return closeSheet();
        if (a) { sheet.classList.add('leaving'); setTimeout(function () { goLesson(a.dataset.id); }, 180); }
      });
    }
    function goLesson(id) { if (id && id !== lesson.id) location.hash = '#/lesson/' + encodeURIComponent(id); }
    if ($('#gPrev')) {
      $('#gPrev').onclick = function () { if (mates[at - 1]) goLesson(mates[at - 1].id); };
      $('#gNext').onclick = function () { if (mates[at + 1]) goLesson(mates[at + 1].id); };
    }
    if ($('#gMove')) $('#gMove').onclick = function (e) {
      Y.groupMenu(e.currentTarget, lesson.group || '', function (g) {
        Y.store.setGroup([lesson.id], g);
        U.toast(g ? 'Đã chuyển bài vào nhóm “' + g + '”' : 'Đã bỏ bài khỏi nhóm');
        window.dispatchEvent(new HashChangeEvent('hashchange')); // vẽ lại thanh nhóm
      });
    };
    $('#lExport').onclick = function () {
      var copy = Object.assign({}, lesson);
      delete copy.builtin;
      U.download((lesson.id || 'lesson') + '.json', JSON.stringify(copy, null, 2));
    };

    function openTab(name) {
      if (tab && tab.destroy) tab.destroy();
      ctx.player.pause();
      Y.wordPop.hide();
      tabName = name;
      ctx.setSettings({ tab: name });
      ctx.showCaption = false;
      U.$$('#tabs button', app).forEach(function (b) { b.classList.toggle('on', b.dataset.t === name); });
      var panel = $('#panel');
      panel.innerHTML = '';
      tab = Y.tabs[name](ctx, panel) || {};
      renderCaption();
    }
    $('#tabs').onclick = function (e) { var b = e.target.closest('button'); if (b) openTab(b.dataset.t); };

    function onKey(e) {
      if (sheetOpen() && e.key === 'Escape') { e.preventDefault(); closeSheet(); return; }
      if (sheetOpen()) return;
      if ((e.key === 'n' || e.key === 'N') && sheet && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && !e.metaKey && !e.ctrlKey) { openSheet(); return; }
      var t = e.target, typing = /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable;
      if (tab && tab.onKey && tab.onKey(e, typing)) return;
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      var k = e.key;
      if (k === ' ') { e.preventDefault(); toggle(); }
      else if (k === 'ArrowLeft') { e.preventDefault(); ctx.goto(ctx.cur - 1, { play: true }); }
      else if (k === 'ArrowRight') { e.preventDefault(); ctx.goto(ctx.cur + 1, { play: true }); }
      else if (k === 'r' || k === 'R') ctx.playCue(ctx.cur);
      else if (k === 'l' || k === 'L') setLoop(!ctx.loop);
      else if (k === 'k' || k === 'K') setKaraoke(!ctx.karaoke);
      else if (k === 's' || k === 'S') {
        var n = SUBS.findIndex(function (s) { return s[0] === ctx.sub; });
        setSub(SUBS[(n + 1) % SUBS.length][0]);
      } else if (/^[1-6]$/.test(k)) openTab(TABS[+k - 1][0]);
    }
    document.addEventListener('keydown', onKey);

    openTab(tabName);

    return {
      destroy: function () {
        document.removeEventListener('keydown', onKey);
        document.body.style.overflow = '';
        if (tab && tab.destroy) tab.destroy();
        ctx.player.destroy();
        Y.store.saveProg(lesson.id, ctx.prog);
        Y.wordPop.hide();
      }
    };
  };

  /* Dải ô số câu dùng chung cho các tab luyện tập.
     status(i) trả về '' | 'seen' | 'done' */
  Y.dots = function (el, ctx, status, onPick) {
    function render() {
      el.innerHTML = ctx.cues.map(function (c, i) {
        var s = status(i);
        return '<button data-i="' + i + '" class="' + s + (i === ctx.cur ? ' cur' : '') + '" title="Câu ' + (i + 1) + '">' + (i + 1) + '</button>';
      }).join('');
    }
    el.classList.add('dots');
    el.onclick = function (e) { var b = e.target.closest('button'); if (b) onPick(+b.dataset.i); };
    render();
    return { render: render };
  };
})(window.YTL);
