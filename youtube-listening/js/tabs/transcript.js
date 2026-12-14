/* Tab Phụ đề: toàn bộ lời thoại song ngữ, tự cuộn theo video, bấm câu để nghe,
   bấm từ để tra nghĩa, tìm kiếm, sửa câu (bài tự nhập), dịch câu còn thiếu, xuất SRT. */
(function (Y) {
  'use strict';
  var U = Y.util, esc = U.esc;

  Y.tabs.transcript = function (ctx, el) {
    var cues = ctx.cues, lesson = ctx.lesson, editable = !lesson.builtin;
    var auto = ctx.settings.autoScroll !== false;
    var missing = function () { return cues.filter(function (c) { return !c.vi; }).length; };

    el.innerHTML =
      '<div class="tbar">' +
      '<input type="search" id="tq" placeholder="Tìm trong phụ đề…">' +
      '<label class="chk"><input type="checkbox" id="tauto"' + (auto ? ' checked' : '') + '> Tự cuộn</label>' +
      (editable ? '<button class="btn sm" id="ttr"' + (missing() ? '' : ' hidden') + '>🌐 Dịch câu còn thiếu (<span>' + missing() + '</span>)</button>' +
        '<button class="btn sm" id="tall" title="Dịch lại toàn bộ, mỗi câu tiếng Anh dịch trọn vẹn thành một câu tiếng Việt">🔁 Dịch lại theo câu</button>' +
        (cues.length && cues[0].start != null ? '<button class="btn sm ghost" id="tseg" title="Chia lại phụ đề thành câu hoàn chỉnh: theo dấu câu, chỗ ngừng, chỗ đổi người nói">✂️ Chia lại câu</button>' : '') : '') +
      '<button class="btn sm ghost" id="tsrt" title="Tải phụ đề song ngữ dạng .srt">⬇︎ SRT</button>' +
      '</div>' +
      '<p class="hint">Bấm vào câu để nghe đoạn đó · bấm vào từ để xem nghĩa và lưu sổ từ · chế độ <b>Ẩn</b>: chữ bị làm mờ, bấm <b>👁</b> để xem từng câu.</p>' +
      '<ol class="tlist sub-' + ctx.sub + '" id="tlist"></ol>';

    var list = U.$('#tlist', el);
    function line(c, i) {
      var who = c.s && lesson.speakers && lesson.speakers[c.s] ? '<span class="spk">' + esc(lesson.speakers[c.s]) + '</span>' : '';
      if (!who && c.turn) who = '<span class="turn-mark" title="Người khác bắt đầu nói">🗣</span>';
      return '<li class="tl' + (i === ctx.cur ? ' cur' : '') + (c.turn ? ' turn' : '') + '" data-i="' + i + '">' +
        '<button class="tt" data-a="play" title="Nghe câu này">' + (c.start != null ? U.fmtTime(c.start) : i + 1) + '</button>' +
        '<div class="tx"><div class="en">' + who + U.wordsHtml(c.en) + '</div>' +
        '<div class="vi">' + (c.vi ? esc(c.vi) : '<span class="muted">—</span>') + '</div></div>' +
        '<div class="ta">' +
        '<button data-a="reveal" title="Hiện câu này">👁</button>' +
        '<button data-a="loop" title="Lặp câu này">🔁</button>' +
        (editable ? '<button data-a="edit" title="Sửa câu (phụ đề tự động hay sai)">✏️</button>' : '') +
        '</div></li>';
    }
    function renderAll() { list.innerHTML = cues.map(line).join(''); }
    renderAll();
    scrollTo(ctx.cur, true);

    /* Đưa câu đang phát vào vùng NHÌN THẤY của danh sách (trừ phần bị thanh tab dính ở trên che),
       đặt ở khoảng 1/3 phía trên để thấy cả câu tiếp theo. */
    function scrollTo(i, instant) {
      var li = list.children[i];
      if (!li) return;
      var how = instant ? 'auto' : 'smooth';
      /* đáy phần dính ở đầu màn hình (thanh trên cùng, thanh tab) */
      var stick = 0;
      ['.topbar', '.tabs'].forEach(function (sel) {
        var el = document.querySelector(sel);
        if (el && getComputedStyle(el).position === 'sticky') stick = Math.max(stick, el.getBoundingClientRect().bottom);
      });
      var lr = list.getBoundingClientRect(), r = li.getBoundingClientRect();
      var off = list.scrollTop + (r.top - lr.top);                 // vị trí câu trong danh sách
      var listTop = lr.top;
      var visTop = Math.max(listTop, stick), visBottom = Math.min(lr.bottom, window.innerHeight);
      /* đầu danh sách bị che (đang cuộn trang xuống đọc phụ đề) và phần nhìn thấy quá hẹp
         → cuộn trang cho danh sách nằm ngay dưới thanh dính. Đang xem video phía trên thì không kéo trang. */
      if (listTop < stick && visBottom - visTop < Math.min(r.height + 60, lr.height)) {
        var d = listTop - stick - 8;
        window.scrollBy({ top: d, behavior: how });
        listTop -= d;
        visTop = Math.max(listTop, stick);
        visBottom = Math.min(listTop + lr.height, window.innerHeight);
      }
      var want = visTop + Math.max(8, (visBottom - visTop - r.height) * 0.35); // vị trí mong muốn trên màn hình
      list.scrollTo({ top: Math.max(0, off - (want - listTop)), behavior: how });
    }
    function mark(i) {
      U.$$('.tl.cur', list).forEach(function (x) { x.classList.remove('cur'); });
      var li = list.children[i];
      if (li) li.classList.add('cur');
      if (auto) scrollTo(i);
    }

    list.addEventListener('click', function (e) {
      var li = e.target.closest('.tl');
      if (!li) return;
      var i = +li.dataset.i, a = e.target.closest('[data-a]');
      var w = e.target.closest('.wd');
      if (w && !(ctx.sub === 'off' && !li.classList.contains('show'))) {
        Y.wordPop.show(w.dataset.w, w, { ctx: ctx, cue: i });
        return;
      }
      if (a && a.dataset.a === 'reveal') { li.classList.toggle('show'); return; }
      if (a && a.dataset.a === 'loop') { ctx.goto(i); ctx.playCue(i, { loop: true }); mark(i); return; }
      if (a && a.dataset.a === 'edit') { edit(i); return; }
      ctx.goto(i, { play: true });
      mark(i);
    });

    function edit(i) {
      var c = cues[i];
      var en = prompt('Sửa câu tiếng Anh (câu ' + (i + 1) + '):', c.en);
      if (en == null) return;
      var vi = prompt('Sửa bản dịch tiếng Việt:', c.vi || '');
      if (vi == null) return;
      c.en = en.trim() || c.en;
      c.vi = vi.trim();
      Y.store.saveUser(lesson);
      ctx.analysis = Y.analyzer.analyze(lesson);
      list.children[i].outerHTML = line(c, i);
      ctx.renderCaption();
      refreshMissing();
    }
    function refreshMissing() {
      var b = U.$('#ttr', el);
      if (!b) return;
      var n = missing();
      b.hidden = !n;
      U.$('span', b).textContent = n;
    }

    /* ---------- Dịch: mỗi câu tiếng Anh dịch trọn vẹn (không ghép các mẩu dịch của YouTube) ---------- */
    var stopTr = false, busy = false;
    async function translateCues(idx, btn) {
      if (busy || !idx.length) return;
      busy = true;
      var label = btn.innerHTML;
      btn.disabled = true;
      try {
        var out = await Y.translateMany(idx.map(function (i) { return cues[i].en; }), function (d, n) {
          btn.textContent = '⏳ ' + d + '/' + n;
        }, function () { return stopTr; });
        var done = 0;
        idx.forEach(function (i, k) {
          if (!out[k]) return;
          cues[i].vi = out[k];
          done++;
          if (list.children[i]) list.children[i].outerHTML = line(cues[i], i);
        });
        lesson.viSource = 'sentence';
        Y.store.saveUser(lesson);
        ctx.renderCaption();
        U.toast('Đã dịch ' + done + '/' + idx.length + ' câu' + (out.error ? ' (dừng: ' + out.error + ')' : ''), 4000);
      } catch (err) {
        U.toast('Không dịch được: ' + err.message, 5000);
      }
      busy = false;
      btn.disabled = false;
      btn.innerHTML = label;
      refreshMissing();
    }
    var trBtn = U.$('#ttr', el), allBtn = U.$('#tall', el), segBtn = U.$('#tseg', el);
    if (trBtn) trBtn.onclick = function () {
      translateCues(cues.map(function (c, i) { return c.vi ? -1 : i; }).filter(function (i) { return i >= 0; }), trBtn);
    };
    if (allBtn) allBtn.onclick = function () {
      if (!confirm('Dịch lại toàn bộ ' + cues.length + ' câu sang tiếng Việt, mỗi câu dịch trọn vẹn?\nBản dịch hiện tại sẽ bị thay thế. Các câu được gửi tới dịch vụ dịch (Google Dịch qua server, hoặc MyMemory).')) return;
      translateCues(cues.map(function (c, i) { return i; }), allBtn);
    };
    /* Bài YouTube: tải lại phụ đề gốc (còn dấu >> đổi người nói và các đoạn ngắn có mốc thời gian) để chia chuẩn hơn.
       Không tải được thì chia lại từ chính các câu đang có. */
    async function freshSource() {
      if (!lesson.videoId) return null;
      try {
        var r = await fetch('api/transcript?v=' + encodeURIComponent(lesson.videoId));
        var j = await r.json();
        if (!r.ok || j.error || !Array.isArray(j.en)) return null;
        var rows = function (list) {
          return (list || []).map(function (x) { return { start: x.start, end: x.end, text: Y.parse.clean(x.text) }; }).filter(function (x) { return x.text; });
        };
        return { en: rows(j.en), vi: j.viKind === 'manual' ? rows(j.vi) : [] };
      } catch (e) { return null; }
    }
    if (segBtn) segBtn.onclick = async function () {
      if (!confirm('Chia lại phụ đề thành câu hoàn chỉnh (theo dấu câu, chỗ ngừng và chỗ đổi người nói), rồi dịch lại tiếng Việt theo từng câu?\nTiến độ luyện tập của bài này sẽ được đặt lại vì số câu thay đổi.')) return;
      var P = Y.parse;
      segBtn.disabled = true;
      segBtn.textContent = '⏳ Đang tải phụ đề gốc…';
      var fresh = await freshSource();
      var src, oldVi;
      /* Bản Việt do người dùng tự nhập (file SRT, gõ tay) → giữ và chia theo câu mới, không dịch máy đè */
      var ownVi = lesson.viSource !== 'sentence' && cues.filter(function (c) { return c.vi; }).length >= cues.length * 0.6;
      if (fresh && fresh.en.length && !(ownVi && !fresh.vi.length)) { src = fresh.en; oldVi = fresh.vi; }
      else {
        src = cues.map(function (c) { return { start: c.start, end: c.end, text: (c.turn ? P.TURN + ' ' : '') + c.en }; });
        oldVi = ownVi ? cues.map(function (c) { return { start: c.start, end: c.end, text: c.vi || '' }; }) : [];
        fresh = null;
      }
      var r = P.build(src, oldVi, { merge: true });
      var before = cues.length;
      var keepVi = oldVi.length > 0;
      segBtn.textContent = '⏳ Đang dịch theo câu…';
      try {
        var miss = r.cues.map(function (c, i) { return keepVi && c.vi ? -1 : i; }).filter(function (i) { return i >= 0; });
        if (miss.length) {
          var out = await Y.translateMany(miss.map(function (i) { return r.cues[i].en; }), function (d, n) { segBtn.textContent = '⏳ Dịch ' + d + '/' + n; });
          out.forEach(function (t, k) { if (t) r.cues[miss[k]].vi = t; });
        }
        if (!keepVi) lesson.viSource = 'sentence';
      } catch (err) { U.toast('Chưa dịch được: ' + err.message + '. Có thể bấm 🌐 Dịch câu còn thiếu sau.', 5000); }
      lesson.cues = r.cues;
      Y.store.saveUser(lesson);
      ctx.prog.dict = {}; ctx.prog.cloze = {}; ctx.prog.shadow = {}; ctx.prog.last = 0;
      U.toast('Đã chia lại: ' + before + ' → ' + r.cues.length + ' câu' + (fresh ? ' (từ phụ đề gốc của YouTube)' : '') + (keepVi ? ', giữ bản Việt có sẵn và chia theo câu mới.' : ', bản Việt dịch theo từng câu.'), 6000);
      window.dispatchEvent(new HashChangeEvent('hashchange')); // mở lại bài với câu mới
    };

    U.$('#tq', el).addEventListener('input', function (e) {
      var q = e.target.value.trim().toLowerCase();
      Array.from(list.children).forEach(function (li, i) {
        var c = cues[i];
        li.hidden = !!q && (c.en + ' ' + (c.vi || '')).toLowerCase().indexOf(q) < 0;
      });
    });
    U.$('#tauto', el).onchange = function (e) { auto = e.target.checked; ctx.setSettings({ autoScroll: auto }); if (auto) scrollTo(ctx.cur); };
    U.$('#tsrt', el).onclick = function () {
      var t = function (s) {
        var ms = Math.round((s || 0) * 1000), h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, sec = Math.floor(ms / 1000) % 60;
        return [h, m, sec].map(function (x) { return String(x).padStart(2, '0'); }).join(':') + ',' + String(ms % 1000).padStart(3, '0');
      };
      var srt = cues.map(function (c, i) {
        var st = c.start != null ? c.start : i * 4, en = c.end != null ? c.end : st + 4;
        return (i + 1) + '\n' + t(st) + ' --> ' + t(en) + '\n' + c.en + (c.vi ? '\n' + c.vi : '') + '\n';
      }).join('\n');
      U.download((lesson.id || 'subtitles') + '.srt', srt, 'text/plain');
    };

    /* Karaoke trong danh sách: chỉ tô ở dòng đang phát, xóa dòng trước */
    var kLine = -1;
    function onWord(i, k) {
      if (kLine !== i && list.children[kLine]) U.karaoke(list.children[kLine], -1);
      kLine = i;
      if (list.children[i]) U.karaoke(U.$('.en', list.children[i]), k);
    }

    return {
      onWord: onWord,
      onCue: mark,
      onSelect: mark,
      onSub: function (s) { list.className = 'tlist sub-' + s; },
      destroy: function () { stopTr = true; }
    };
  };
})(window.YTL);
