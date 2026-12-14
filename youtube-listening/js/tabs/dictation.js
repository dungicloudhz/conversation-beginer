/* Tab Chính tả: nghe và gõ lại cả câu.
   Gợi ý khi gõ: danh sách từ khớp với phần đang gõ (Tab để chọn), ba mức gợi ý.
   Trợ giúp: khung chữ cái đầu, hiện từ tiếp theo (Ctrl+H), xem đáp án. Chấm từng từ: đúng / gần đúng / sai / thiếu / thừa. */
(function (Y) {
  'use strict';
  var U = Y.util, esc = U.esc;
  var SUGG = { off: 'Tắt gợi ý', lesson: 'Gợi ý từ cả bài', sentence: 'Gợi ý từ trong câu (dễ)' };

  Y.tabs.dictation = function (ctx, el) {
    var cues = ctx.cues, prog = ctx.prog;
    prog.dict = prog.dict || {};
    var mode = SUGG[ctx.settings.dSugg] ? ctx.settings.dSugg : 'lesson';
    var autoPlay = ctx.settings.dAuto !== false;
    var hints = 0, result = null, skeleton = false, plays = 0;

    el.innerHTML =
      '<div class="tbar">' +
      '<select id="dSugg">' + Object.keys(SUGG).map(function (k) { return '<option value="' + k + '">' + SUGG[k] + '</option>'; }).join('') + '</select>' +
      '<label class="chk"><input type="checkbox" id="dAuto"' + (autoPlay ? ' checked' : '') + '> Tự phát khi sang câu</label>' +
      '<span class="muted small" id="dStat"></span>' +
      '</div>' +
      '<div id="dDots"></div>' +
      '<div class="card">' +
      '  <div class="sh-top"><span class="pill" id="dNum"></span><span class="muted small" id="dPlays"></span></div>' +
      '  <div class="skel" id="dSkel" hidden></div>' +
      '  <div class="inbox"><textarea id="dIn" rows="2" placeholder="Nghe rồi gõ lại câu bạn nghe được…" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea></div>' +
      '  <div class="sugg" id="dSuggBox"></div>' +
      '  <p class="keys"><kbd>Esc</kbd> nghe lại · <kbd>Tab</kbd> chọn gợi ý đầu · <kbd>Enter</kbd> kiểm tra / câu sau · <kbd>Ctrl</kbd>+<kbd>H</kbd> hiện từ tiếp theo</p>' +
      '  <div class="acts">' +
      '    <button class="btn pri" id="dPlay">▶ Nghe</button>' +
      '    <button class="btn" id="dSlow">🐢 Nghe chậm</button>' +
      '    <button class="btn" id="dCheck">✓ Kiểm tra</button>' +
      '    <button class="btn" id="dSk">🔤 Chữ cái đầu</button>' +
      '    <button class="btn" id="dWord">➕ Từ tiếp theo</button>' +
      '    <button class="btn ghost" id="dShow">👀 Đáp án</button>' +
      '    <button class="btn ghost" id="dNext">Câu sau →</button>' +
      '  </div>' +
      '  <div class="result col" id="dRes"></div>' +
      '</div>';

    var $ = function (s) { return U.$(s, el); };
    var ta = $('#dIn');
    $('#dSugg').value = mode;

    var dots = Y.dots($('#dDots'), ctx, function (i) {
      var s = prog.dict[i];
      return s == null ? '' : s >= 90 ? 'done' : 'seen';
    }, function (i) { ctx.goto(i, { play: autoPlay }); });

    function stats() {
      var done = Object.keys(prog.dict).filter(function (k) { return prog.dict[k] >= 90; }).length;
      $('#dStat').textContent = 'Đã đạt ≥90%: ' + done + '/' + cues.length + ' câu';
    }

    function render() {
      var i = ctx.cur;
      hints = 0; result = null; skeleton = false; plays = 0;
      ta.value = '';
      ta.classList.remove('done');
      $('#dNum').textContent = 'Câu ' + (i + 1) + '/' + cues.length + (prog.dict[i] != null ? ' · tốt nhất ' + prog.dict[i] + '%' : '');
      $('#dPlays').textContent = '';
      $('#dSkel').hidden = true;
      $('#dRes').innerHTML = '';
      suggest();
      dots.render();
      stats();
      ta.focus({ preventScroll: true });
    }

    function expected() { return U.words(cues[ctx.cur].en); }
    function play(rate) {
      plays++;
      $('#dPlays').textContent = 'Đã nghe ' + plays + ' lần';
      if (rate) {
        var old = ctx.rate;
        ctx.player.setRate(rate);
        ctx.playCue(ctx.cur, { loop: false }).then(function () { ctx.player.setRate(old); });
      } else ctx.playCue(ctx.cur);
      ta.focus();
    }

    /* ---------- Khung chữ cái đầu ---------- */
    function renderSkeleton() {
      var parts = U.split(cues[ctx.cur].en);
      $('#dSkel').innerHTML = parts.map(function (p) {
        if (!p.w) return esc(p.v);
        return '<span>' + esc(p.v[0]) + '<i>' + '_'.repeat(Math.max(0, p.v.length - 1)) + '</i></span>';
      }).join('');
      $('#dSkel').hidden = false;
    }

    /* ---------- Gợi ý từ khi gõ ---------- */
    var current = [];
    function partial() {
      var v = ta.value.slice(0, ta.selectionStart);
      var m = v.match(/[A-Za-z0-9'’\-]+$/);
      return m ? m[0] : '';
    }
    function suggest() {
      var box = $('#dSuggBox');
      current = [];
      if (mode === 'off' || result) { box.innerHTML = ''; return; }
      var p = U.norm(partial());
      if (!p) { box.innerHTML = '<span class="lbl">Gõ vài chữ cái để thấy gợi ý từ…</span>'; return; }
      var seen = new Set(), out = [];
      function add(w) {
        var n = U.norm(w);
        if (n.indexOf(p) !== 0 || n === p || seen.has(n)) return;
        seen.add(n);
        out.push(U.display(n));
      }
      if (mode === 'sentence') expected().forEach(add);
      ctx.analysis.wordList.forEach(function (w) { if (out.length < 6) add(w); });
      if (mode === 'lesson') out.sort(function (a, b) { return a.length - b.length || a.localeCompare(b); });
      current = out.slice(0, 6);
      box.innerHTML = current.length
        ? '<span class="lbl">Gợi ý:</span>' + current.map(function (w, k) { return '<button data-w="' + esc(w) + '"' + (k === 0 ? ' class="first"' : '') + '>' + esc(w) + '</button>'; }).join('')
        : '<span class="lbl">Không có từ nào trong bài bắt đầu bằng “' + esc(p) + '”.</span>';
    }
    function accept(w) {
      var pos = ta.selectionStart, before = ta.value.slice(0, pos), after = ta.value.slice(pos);
      var m = before.match(/[A-Za-z0-9'’\-]+$/);
      var start = m ? pos - m[0].length : pos;
      ta.value = before.slice(0, start) + w + ' ' + after.replace(/^\s+/, '');
      var np = start + w.length + 1;
      ta.setSelectionRange(np, np);
      ta.focus();
      suggest();
    }

    /* ---------- Hiện từ tiếp theo: giữ phần đã gõ đúng từ đầu câu, thêm 1 từ ---------- */
    function nextWord() {
      var exp = expected(), got = U.words(ta.value), k = 0;
      while (k < got.length && k < exp.length && U.canon(got[k]) === U.canon(exp[k])) k++;
      if (k >= exp.length) { check(); return; }
      ta.value = exp.slice(0, k + 1).join(' ') + ' ';
      hints++;
      ta.focus();
      ta.setSelectionRange(ta.value.length, ta.value.length);
      suggest();
    }

    function check() {
      var exp = expected(), got = U.words(ta.value);
      if (!got.length) { U.toast('Hãy gõ câu bạn nghe được trước đã'); return; }
      var ops = U.diff(exp, got);
      var raw = U.score(ops);
      var score = Math.max(0, raw - hints * Math.round(100 / Math.max(exp.length, 1)));
      var first = result == null;
      result = { ops: ops, score: score };
      if (first) {
        prog.dict[ctx.cur] = Math.max(prog.dict[ctx.cur] || 0, score);
        ctx.saveProg();
      } else if (score > (prog.dict[ctx.cur] || 0)) {
        prog.dict[ctx.cur] = score;
        ctx.saveProg();
      }
      var html = ops.map(function (o) {
        if (o.op === 'eq') return '<span class="w eq">' + esc(o.exp) + '</span>';
        if (o.op === 'near') return '<span class="w near" title="Bạn gõ: ' + esc(o.got) + '">' + esc(o.exp) + '</span>';
        if (o.op === 'sub') return '<span class="w sub" title="Bạn gõ: ' + esc(o.got) + '"><s>' + esc(o.got) + '</s> ' + esc(o.exp) + '</span>';
        if (o.op === 'miss') return '<span class="w miss">' + esc(o.exp) + '</span>';
        return '<span class="w extra" title="Từ thừa"><s>' + esc(o.got) + '</s></span>';
      }).join(' ');
      var c = cues[ctx.cur];
      var good = score >= 90;
      $('#dRes').innerHTML =
        '<div class="rrow"><div class="score ' + (good ? 'ok' : score >= 60 ? 'mid' : 'bad') + '">' + score + '%</div>' +
        '<div>' + (good ? '✅ Rất tốt! <span class="muted">Enter để sang câu sau.</span>' : 'Sửa lại chỗ sai rồi kiểm tra lại, hoặc nghe chậm.') +
        (hints ? ' <span class="muted">(đã dùng ' + hints + ' gợi ý)</span>' : '') + '</div></div>' +
        '<div class="diff">' + html + '</div>' +
        '<div class="legend"><span class="w eq">đúng</span> <span class="w near">sai chính tả nhẹ</span> <span class="w sub">sai</span> <span class="w miss">thiếu</span> <span class="w extra"><s>thừa</s></span></div>' +
        (good || !first ? '<div class="ans"><div>' + U.wordsHtml(c.en) + '</div>' + (c.vi ? '<div class="muted">' + esc(c.vi) + '</div>' : '') + '</div>' : '');
      ta.classList.toggle('done', good);
      $('#dNum').textContent = 'Câu ' + (ctx.cur + 1) + '/' + cues.length + ' · tốt nhất ' + prog.dict[ctx.cur] + '%';
      suggest();
      dots.render();
      stats();
    }

    ta.addEventListener('input', function () {
      if (result && result.score < 90) result = null;
      suggest();
    });
    ta.addEventListener('click', suggest);
    ta.addEventListener('keydown', function (e) {
      if (e.key === 'Tab' && !e.shiftKey && current.length) { e.preventDefault(); accept(current[0]); }
      else if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        if (result && result.score >= 90) ctx.goto(ctx.cur + 1, { play: autoPlay });
        else check();
      } else if ((e.ctrlKey || e.metaKey) && e.code === 'KeyH') { e.preventDefault(); nextWord(); }
    });
    $('#dSuggBox').addEventListener('mousedown', function (e) {
      var b = e.target.closest('button[data-w]');
      if (b) { e.preventDefault(); accept(b.dataset.w); }
    });
    $('#dRes').addEventListener('click', function (e) {
      var w = e.target.closest('.wd');
      if (w) Y.wordPop.show(w.dataset.w, w, { ctx: ctx, cue: ctx.cur });
    });

    $('#dPlay').onclick = function () { play(); };
    $('#dSlow').onclick = function () { play(0.75); };
    $('#dCheck').onclick = check;
    $('#dSk').onclick = function () {
      skeleton = !skeleton;
      if (skeleton) { renderSkeleton(); hints++; } else $('#dSkel').hidden = true;
      ta.focus();
    };
    $('#dWord').onclick = nextWord;
    $('#dShow').onclick = function () {
      ta.value = cues[ctx.cur].en;
      hints += expected().length;
      check();
      ctx.showCaption = true;
      ctx.renderCaption();
    };
    $('#dNext').onclick = function () { ctx.goto(ctx.cur + 1, { play: autoPlay }); };
    $('#dSugg').onchange = function (e) { mode = e.target.value; ctx.setSettings({ dSugg: mode }); suggest(); ta.focus(); };
    $('#dAuto').onchange = function (e) { autoPlay = e.target.checked; ctx.setSettings({ dAuto: autoPlay }); };

    render();

    return {
      hideCaption: true,
      onSelect: render,
      onKey: function (e, typing) {
        if (e.key === 'Escape' && typing && el.contains(e.target)) { e.preventDefault(); play(); return true; }
        return false;
      }
    };
  };
})(window.YTL);
