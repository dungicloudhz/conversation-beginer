/* Tab Điền từ: nghe câu và điền các từ bị che. Ưu tiên che từ vựng quan trọng của bài.
   Gợi ý: chữ cái đầu + độ dài, mở thêm từng chữ, ngân hàng từ để chọn, xem nghĩa tiếng Việt. */
(function (Y) {
  'use strict';
  var U = Y.util, esc = U.esc;
  var LEVELS = { easy: 'Dễ · 1 từ/câu', mid: 'Vừa · 1/4 câu', hard: 'Khó · 1/2 câu' };

  Y.tabs.cloze = function (ctx, el) {
    var cues = ctx.cues, prog = ctx.prog;
    prog.cloze = prog.cloze || {};
    var level = LEVELS[ctx.settings.clLevel] ? ctx.settings.clLevel : 'mid';
    var autoPlay = ctx.settings.clAuto !== false;
    var vocabSet = new Set();
    ctx.analysis.vocab.forEach(function (v) { Y.analyzer.lemmas(v.form || v.w).concat([v.w.toLowerCase()]).forEach(function (l) { vocabSet.add(l); }); });

    el.innerHTML =
      '<div class="tbar">' +
      '<div class="seg" id="clLv">' + Object.keys(LEVELS).map(function (k) { return '<button data-l="' + k + '">' + LEVELS[k] + '</button>'; }).join('') + '</div>' +
      '<label class="chk"><input type="checkbox" id="clAuto"' + (autoPlay ? ' checked' : '') + '> Tự phát khi sang câu</label>' +
      '</div>' +
      '<div id="clDots"></div>' +
      '<div class="card">' +
      '  <div class="sh-top"><span class="pill" id="clNum"></span><span class="muted small" id="clInfo"></span></div>' +
      '  <div class="cloze" id="clSent"></div>' +
      '  <div class="sh-vi" id="clVi" hidden></div>' +
      '  <div class="bank" id="clBank" hidden></div>' +
      '  <div class="acts">' +
      '    <button class="btn pri" id="clPlay">▶ Nghe <span class="k">Esc</span></button>' +
      '    <button class="btn" id="clCheck">✓ Kiểm tra <span class="k">Enter</span></button>' +
      '    <button class="btn" id="clHint" title="Mở thêm một chữ ở ô đang chọn">💡 Mở 1 chữ</button>' +
      '    <button class="btn" id="clBankBtn">🎲 Ngân hàng từ</button>' +
      '    <button class="btn" id="clViBtn">🇻🇳 Nghĩa câu</button>' +
      '    <button class="btn ghost" id="clShow">👀 Đáp án</button>' +
      '    <button class="btn ghost" id="clNext">Câu sau →</button>' +
      '  </div>' +
      '  <div class="result" id="clRes"></div>' +
      '</div>' +
      '<p class="hint">Mỗi ô có <b>chữ cái đầu</b> và số chữ làm gợi ý. Gõ đúng ô sẽ tự chuyển sang ô tiếp theo.</p>';

    var $ = function (s) { return U.$(s, el); };
    var blanks = [], lastFocus = null, hints = 0, checked = false;

    function setLevelBtns() { U.$$('#clLv button', el).forEach(function (b) { b.classList.toggle('on', b.dataset.l === level); }); }
    setLevelBtns();

    var dots = Y.dots($('#clDots'), ctx, function (i) {
      var s = prog.cloze[i];
      return s == null ? '' : s >= 100 ? 'done' : 'seen';
    }, function (i) { ctx.goto(i, { play: autoPlay }); });

    /* Chọn chỗ trống ổn định theo câu + mức độ */
    function pick(text) {
      var parts = U.split(text);
      var cands = [];
      parts.forEach(function (p, k) {
        if (!p.w) return;
        var n = U.norm(p.v);
        if (!n || /^\d+$/.test(n)) return;
        var common = Y.analyzer.isCommon(n);
        if (level !== 'hard' && common && n.length < 6) return;
        var inVocab = Y.analyzer.lemmas(n).some(function (l) { return vocabSet.has(l); });
        var score = (inVocab ? 20 : 0) + n.length + (common ? -5 : 0) + (U.hash(text + k) % 7) / 10;
        cands.push({ k: k, score: score });
      });
      if (!cands.length) {
        parts.forEach(function (p, k) { if (p.w && U.norm(p.v).length > 1) cands.push({ k: k, score: U.norm(p.v).length }); });
      }
      var total = parts.filter(function (p) { return p.w; }).length;
      var count = level === 'easy' ? 1 : level === 'mid' ? Math.max(1, Math.round(total * 0.25)) : Math.max(1, Math.round(total * 0.5));
      count = Math.min(count, cands.length);
      cands.sort(function (a, b) { return b.score - a.score; });
      var chosen = new Set(cands.slice(0, count).map(function (c) { return c.k; }));
      return { parts: parts, chosen: chosen };
    }

    function render() {
      var i = ctx.cur, c = cues[i], r = pick(c.en);
      blanks = [];
      hints = 0;
      checked = false;
      $('#clSent').innerHTML = r.parts.map(function (p, k) {
        if (!r.chosen.has(k)) return p.w ? '<span class="cw">' + esc(p.v) + '</span>' : esc(p.v);
        var n = blanks.length;
        blanks.push({ ans: p.v });
        var len = p.v.length;
        return '<input class="blank" data-n="' + n + '" autocomplete="off" autocapitalize="off" spellcheck="false" ' +
          'style="width:' + (len + 2.2) + 'ch" placeholder="' + esc(p.v[0] + '·'.repeat(Math.max(0, len - 1))) + '" aria-label="Ô trống ' + (n + 1) + '">';
      }).join('');
      $('#clNum').textContent = 'Câu ' + (i + 1) + '/' + cues.length + (prog.cloze[i] != null ? ' · tốt nhất ' + prog.cloze[i] + '%' : '');
      $('#clInfo').textContent = blanks.length + ' ô trống';
      $('#clVi').hidden = true;
      $('#clVi').textContent = c.vi || '(chưa có bản dịch)';
      $('#clRes').innerHTML = '';
      renderBank(false);
      dots.render();
      var first = $('.blank');
      if (first) first.focus({ preventScroll: true });
    }

    function renderBank(show) {
      var b = $('#clBank');
      if (show === false) { b.hidden = true; b.innerHTML = ''; return; }
      var answers = blanks.map(function (x) { return x.ans; });
      var pool = ctx.analysis.wordList.filter(function (w) {
        return answers.every(function (a) { return a.toLowerCase() !== w; }) && w.length >= 3;
      });
      var extra = U.shuffle(pool.slice(0, 60)).slice(0, Math.min(3, Math.max(2, answers.length)));
      b.innerHTML = '<span class="lbl">Chọn từ:</span>' + U.shuffle(answers.concat(extra.map(U.display))).map(function (w) {
        return '<button data-w="' + esc(w) + '">' + esc(w) + '</button>';
      }).join('');
      b.hidden = false;
    }

    function inputs() { return U.$$('.blank', el); }
    function isRight(inp) { return U.canon(inp.value) === U.canon(blanks[+inp.dataset.n].ans); }
    function focusNext(inp) {
      var all = inputs(), k = all.indexOf(inp);
      for (var j = 1; j <= all.length; j++) {
        var nx = all[(k + j) % all.length];
        if (!nx.classList.contains('ok')) { nx.focus(); return; }
      }
      check();
    }

    function check() {
      var all = inputs();
      if (!all.length) return;
      var right = 0;
      all.forEach(function (inp) {
        var ok = isRight(inp);
        inp.classList.toggle('ok', ok);
        inp.classList.toggle('bad', !ok && !inp.classList.contains('shown'));
        if (ok && !inp.classList.contains('shown')) right++;
        inp.title = blanks[+inp.dataset.n].ans;
      });
      var score = Math.round(Math.max(0, right - hints * 0.5) / all.length * 100);
      if (!checked) {
        prog.cloze[ctx.cur] = Math.max(prog.cloze[ctx.cur] || 0, score);
        ctx.saveProg();
        checked = true;
      }
      var allOk = all.every(isRight);
      var revealed = all.some(function (x) { return x.classList.contains('shown'); });
      $('#clRes').innerHTML = allOk && revealed
        ? '<div class="score ' + (score >= 50 ? 'mid' : 'bad') + '">' + score + '%</div><div>👀 Đã hiện đáp án. Nghe lại vài lần cho quen rồi <span class="muted">Enter để sang câu sau.</span></div>'
        : allOk
        ? '<div class="score ok">' + score + '%</div><div>✅ Chính xác! ' + (hints ? 'Bạn đã dùng ' + hints + ' gợi ý. ' : '') + '<span class="muted">Enter để sang câu sau.</span></div>'
        : '<div class="score bad">' + score + '%</div><div>Còn ô sai (tô đỏ). Nghe lại (<kbd>Esc</kbd>) rồi sửa, hoặc bấm <b>👀 Đáp án</b>.</div>';
      $('#clNum').textContent = 'Câu ' + (ctx.cur + 1) + '/' + cues.length + ' · tốt nhất ' + prog.cloze[ctx.cur] + '%';
      dots.render();
      if (!allOk) { var bad = all.find(function (x) { return !isRight(x); }); if (bad) bad.focus(); }
    }

    $('#clSent').addEventListener('input', function (e) {
      var inp = e.target.closest('.blank');
      if (!inp) return;
      inp.classList.remove('bad');
      if (isRight(inp)) { inp.classList.add('ok', 'new'); focusNext(inp); }
      else inp.classList.remove('ok');
    });
    $('#clSent').addEventListener('focusin', function (e) { if (e.target.classList.contains('blank')) lastFocus = e.target; });
    $('#clSent').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (inputs().every(isRight) && checked) ctx.goto(ctx.cur + 1, { play: autoPlay });
        else check();
      }
    });

    function currentBlank() {
      if (lastFocus && document.body.contains(lastFocus) && !lastFocus.classList.contains('ok')) return lastFocus;
      return inputs().find(function (x) { return !isRight(x); });
    }
    $('#clHint').onclick = function () {
      var inp = currentBlank();
      if (!inp) return;
      var ans = blanks[+inp.dataset.n].ans, v = inp.value, k = 0;
      while (k < v.length && k < ans.length && v[k].toLowerCase() === ans[k].toLowerCase()) k++;
      inp.value = ans.slice(0, k + 1);
      hints++;
      inp.focus();
      if (isRight(inp)) { inp.classList.add('ok'); focusNext(inp); }
    };
    $('#clBankBtn').onclick = function () { if ($('#clBank').hidden) renderBank(true); else renderBank(false); };
    $('#clBank').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-w]');
      if (!b) return;
      var inp = currentBlank();
      if (!inp) return;
      inp.value = b.dataset.w;
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      if (isRight(inp)) b.disabled = true;
    });
    $('#clViBtn').onclick = function () { $('#clVi').hidden = !$('#clVi').hidden; };
    $('#clShow').onclick = function () {
      inputs().forEach(function (inp) {
        if (!isRight(inp)) { inp.value = blanks[+inp.dataset.n].ans; inp.classList.add('shown'); hints++; }
      });
      check();
      ctx.showCaption = true;
      ctx.renderCaption();
    };
    $('#clCheck').onclick = check;
    $('#clPlay').onclick = function () { ctx.playCue(ctx.cur); var b = currentBlank(); if (b) b.focus(); };
    $('#clNext').onclick = function () { ctx.goto(ctx.cur + 1, { play: autoPlay }); };
    $('#clLv').onclick = function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      level = b.dataset.l;
      ctx.setSettings({ clLevel: level });
      setLevelBtns();
      render();
    };
    $('#clAuto').onchange = function (e) { autoPlay = e.target.checked; ctx.setSettings({ clAuto: autoPlay }); };

    render();

    return {
      hideCaption: true,
      onSelect: render,
      onKey: function (e, typing) {
        if (e.key === 'Escape' && typing && el.contains(e.target)) { e.preventDefault(); ctx.playCue(ctx.cur); return true; }
        return false;
      }
    };
  };
})(window.YTL);
