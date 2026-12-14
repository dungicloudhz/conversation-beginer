/* Tab Shadowing: nghe một câu rồi nói đuổi theo.
   - Nhận dạng giọng nói (Chrome/Edge/Safari) chấm điểm từng từ.
   - Ghi âm giọng mình để nghe lại, so với bản gốc ("Gốc → Tôi").
   - Chế độ tự động: nghe → khoảng lặng để nhắc lại (có thể chấm điểm) → câu tiếp. */
(function (Y) {
  'use strict';
  var U = Y.util, esc = U.esc;
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  Y.tabs.shadow = function (ctx, el) {
    var cues = ctx.cues, prog = ctx.prog;
    prog.shadow = prog.shadow || {};
    var st = ctx.settings;
    var opt = { gap: st.shGap || 1.5, rep: st.shRep || 1, score: st.shScore !== false && !!SR, hide: !!st.shHide };
    var rec = null, stream = null, mediaRec = null, chunks = [], myAudio = null, autoTok = 0, busy = false;

    el.innerHTML =
      '<div id="shDots"></div>' +
      '<div class="card">' +
      '  <div class="sh-top"><span class="pill" id="shNum"></span><label class="chk"><input type="checkbox" id="shHide"' + (opt.hide ? ' checked' : '') + '> Ẩn chữ cho đến khi nói xong</label></div>' +
      '  <div class="sh-text" id="shText"></div>' +
      '  <div class="sh-vi" id="shVi"></div>' +
      '  <div class="acts">' +
      '    <button class="btn pri" id="shListen">▶ Nghe câu</button>' +
      '    <button class="btn rec" id="shSpeak">🎙️ ' + (SR ? 'Nói theo & chấm điểm' : 'Ghi âm giọng tôi') + '</button>' +
      '    <button class="btn" id="shMe" disabled>▶ Giọng tôi</button>' +
      '    <button class="btn" id="shBoth" disabled>🔁 Gốc → Tôi</button>' +
      '    <button class="btn ghost" id="shNext">Câu sau →</button>' +
      '  </div>' +
      '  <div class="live" id="shLive"></div>' +
      '  <div class="result" id="shRes"></div>' +
      (SR ? '' : '<p class="hint warn">Trình duyệt này không có nhận dạng giọng nói, chỉ ghi âm để tự so sánh. Dùng Chrome hoặc Edge để được chấm điểm.</p>') +
      '</div>' +
      '<div class="card">' +
      '  <h3>⚡ Shadowing tự động</h3>' +
      '  <p class="hint">Máy phát từng câu, sau đó dừng một khoảng để bạn <b>nhắc lại đúng ngữ điệu</b>, rồi tự sang câu tiếp.</p>' +
      '  <div class="opts">' +
      '    <label>Khoảng lặng <select id="shGap"><option value="1">1× độ dài câu</option><option value="1.5">1,5×</option><option value="2">2×</option><option value="3">3×</option></select></label>' +
      '    <label>Mỗi câu nghe <select id="shRep"><option value="1">1 lần</option><option value="2">2 lần</option><option value="3">3 lần</option></select></label>' +
      (SR ? '    <label class="chk"><input type="checkbox" id="shScore"' + (opt.score ? ' checked' : '') + '> Chấm điểm khi nói</label>' : '') +
      '  </div>' +
      '  <div class="acts"><button class="btn pri" id="shAuto">▶ Bắt đầu từ câu hiện tại</button><span class="status" id="shStatus"></span></div>' +
      '</div>' +
      '<details class="tips"><summary>💡 Cách shadowing hiệu quả</summary><ol>' +
      '<li>Nghe 2–3 lần, <b>chưa nhìn chữ</b>, đoán xem câu nói gì.</li>' +
      '<li>Bật chữ, để ý <b>trọng âm</b>, <b>nối âm</b> (get_it → "ge-dit") và chỗ người nói <b>lên/xuống giọng</b>.</li>' +
      '<li>Nói đuổi theo, bắt chước cả tốc độ và cảm xúc, không chỉ phát âm từng từ.</li>' +
      '<li>Ghi âm, nghe "Gốc → Tôi" để tự nghe ra chỗ khác nhau. Mỗi ngày 10–15 phút là đủ.</li></ol></details>';

    var $ = function (s) { return U.$(s, el); };
    U.$('#shGap', el).value = String(opt.gap);
    U.$('#shRep', el).value = String(opt.rep);

    var dots = Y.dots($('#shDots'), ctx, function (i) {
      var s = prog.shadow[i];
      return s == null ? '' : s >= 80 ? 'done' : 'seen';
    }, function (i) { stopAuto(); ctx.goto(i, { play: true }); });

    var spoken = false;
    function render(result) {
      var i = ctx.cur, c = cues[i];
      $('#shNum').textContent = 'Câu ' + (i + 1) + '/' + cues.length + (prog.shadow[i] != null ? ' · tốt nhất ' + prog.shadow[i] + '%' : '');
      var hidden = opt.hide && !spoken;
      var t = $('#shText');
      if (hidden) t.innerHTML = '<span class="muted">🙈 Nghe và nói theo trước, chữ sẽ hiện sau khi bạn nói.</span>';
      else if (result && result.ops) {
        t.innerHTML = result.ops.filter(function (o) { return o.op !== 'extra'; }).map(function (o) {
          return '<span class="w ' + o.op + '">' + esc(o.exp) + '</span>';
        }).join(' ');
      } else t.innerHTML = U.wordsHtml(c.en);
      $('#shVi').textContent = hidden || ctx.sub === 'en' ? '' : (c.vi || '');
      dots.render();
    }
    function reset() {
      spoken = false;
      $('#shRes').innerHTML = '';
      $('#shLive').textContent = '';
      if (myAudio) { URL.revokeObjectURL(myAudio.src); myAudio = null; }
      $('#shMe').disabled = $('#shBoth').disabled = true;
      render();
    }

    function feedback(score) {
      if (score >= 90) return '🌟 Xuất sắc!';
      if (score >= 75) return '👍 Tốt lắm, nói lại một lần nữa cho trôi chảy hơn.';
      if (score >= 50) return '🙂 Khá. Nghe lại chỗ tô đỏ rồi thử lại.';
      return '💪 Nghe chậm lại (0.75×) và nói từng cụm ngắn.';
    }
    function showResult(said) {
      var c = cues[ctx.cur];
      var ops = U.diff(U.words(c.en), U.words(said));
      var score = U.score(ops);
      spoken = true;
      prog.shadow[ctx.cur] = Math.max(prog.shadow[ctx.cur] || 0, score);
      ctx.saveProg();
      render({ ops: ops });
      $('#shRes').innerHTML = '<div class="score ' + (score >= 80 ? 'ok' : score >= 50 ? 'mid' : 'bad') + '">' + score + '%</div>' +
        '<div><div>' + feedback(score) + '</div><div class="muted small">Máy nghe được: “' + esc(said || '(không nghe rõ)') + '”</div>' +
        '<div class="legend"><span class="w eq">đúng</span> <span class="w near">gần đúng</span> <span class="w sub">sai</span> <span class="w miss">thiếu</span></div></div>';
      return score;
    }

    /* ---------- micro: ghi âm + nhận dạng ---------- */
    async function getStream() {
      if (stream) return stream;
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      return stream;
    }
    async function startRecording() {
      try {
        var s = await getStream();
        chunks = [];
        mediaRec = new MediaRecorder(s);
        mediaRec.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
        mediaRec.onstop = function () {
          if (!chunks.length) return;
          if (myAudio) URL.revokeObjectURL(myAudio.src);
          myAudio = new Audio(URL.createObjectURL(new Blob(chunks, { type: mediaRec.mimeType || 'audio/webm' })));
          $('#shMe').disabled = $('#shBoth').disabled = false;
        };
        mediaRec.start();
        return true;
      } catch (e) {
        U.toast('Không dùng được micro: hãy cho phép quyền micro cho trang này.', 4000);
        return false;
      }
    }
    function stopRecording() { if (mediaRec && mediaRec.state === 'recording') mediaRec.stop(); }

    /* Nghe người học nói trong tối đa ms; trả về câu nhận dạng được (chọn phương án khớp nhất) */
    function listen(ms) {
      return new Promise(function (res) {
        if (!SR) return res(null);
        var c = cues[ctx.cur], exp = U.words(c.en), finals = [], interim = '', timer, err = null;
        rec = new SR();
        rec.lang = 'en-US';
        rec.continuous = true;
        rec.interimResults = true;
        rec.maxAlternatives = 3;
        rec.onresult = function (e) {
          interim = '';
          for (var k = e.resultIndex; k < e.results.length; k++) {
            var r = e.results[k];
            if (r.isFinal) {
              var best = r[0].transcript, bs = -1;
              for (var a = 0; a < r.length; a++) {
                var sc = U.score(U.diff(exp, U.words(r[a].transcript)));
                if (sc > bs) { bs = sc; best = r[a].transcript; }
              }
              finals[k] = best;
            } else interim += r[0].transcript;
          }
          $('#shLive').textContent = '🎙️ ' + (finals.filter(Boolean).join(' ') + ' ' + interim).trim();
        };
        rec.onerror = function (e) { err = e.error; };
        rec.onend = function () {
          clearTimeout(timer);
          rec = null;
          if (err === 'not-allowed') U.toast('Trình duyệt chặn micro: bật quyền micro cho trang này.', 4000);
          res((finals.filter(Boolean).join(' ') + ' ' + interim).trim());
        };
        try { rec.start(); } catch (e) { res(''); return; }
        timer = setTimeout(function () { if (rec) rec.stop(); }, ms);
      });
    }

    async function speakOnce() {
      var btn = $('#shSpeak');
      if (busy) { if (rec) rec.stop(); else finishManual(); return; }
      stopAuto();
      ctx.player.pause();
      busy = true;
      btn.classList.add('live');
      btn.textContent = '⏹ Xong';
      $('#shRes').innerHTML = '';
      $('#shLive').textContent = '🎙️ Đang nghe bạn nói…';
      var recording = await startRecording();
      if (SR) {
        var ms = Math.max(4000, ctx.cueDuration() * 2500 + 2500);
        var said = await listen(ms);
        stopRecording();
        showResult(said);
        endSpeak();
      } else if (!recording) endSpeak();
    }
    function finishManual() { stopRecording(); spoken = true; render(); endSpeak(); }
    function endSpeak() {
      busy = false;
      var btn = $('#shSpeak');
      btn.classList.remove('live');
      btn.textContent = '🎙️ ' + (SR ? 'Nói theo & chấm điểm' : 'Ghi âm giọng tôi');
      if (!SR) $('#shLive').textContent = '';
    }

    /* ---------- tự động ---------- */
    function status(t) { $('#shStatus').textContent = t; }
    function stopAuto() {
      if (!autoTok) return;
      autoTok = 0;
      if (rec) rec.abort();
      ctx.player.pause();
      $('#shAuto').textContent = '▶ Bắt đầu từ câu hiện tại';
      status('Đã dừng.');
    }
    async function runAuto() {
      if (autoTok) { stopAuto(); return; }
      var tok = autoTok = Date.now();
      $('#shAuto').textContent = '⏹ Dừng';
      for (var i = ctx.cur; i < cues.length; i++) {
        if (tok !== autoTok) return;
        if (i !== ctx.cur) ctx.goto(i);
        reset();
        for (var r = 0; r < opt.rep; r++) {
          if (tok !== autoTok) return;
          status('Câu ' + (i + 1) + ': nghe' + (opt.rep > 1 ? ' (' + (r + 1) + '/' + opt.rep + ')' : '') + '…');
          await ctx.playCue(i, { loop: false });
          if (tok !== autoTok) return;
          var gap = Math.max(1500, ctx.cueDuration(i) * 1000 * opt.gap + 600);
          status('🗣️ Đến lượt bạn: nhắc lại!');
          if (opt.score && SR && r === opt.rep - 1) {
            var said = await listen(gap);
            if (tok !== autoTok) return;
            showResult(said);
            await U.sleep(900);
          } else await U.sleep(gap);
        }
      }
      if (tok === autoTok) { autoTok = 0; $('#shAuto').textContent = '▶ Bắt đầu từ câu hiện tại'; status('🎉 Hết bài!'); }
    }

    $('#shListen').onclick = function () { stopAuto(); ctx.playCue(ctx.cur); };
    $('#shSpeak').onclick = speakOnce;
    $('#shMe').onclick = function () { if (myAudio) { ctx.player.pause(); myAudio.currentTime = 0; myAudio.play(); } };
    $('#shBoth').onclick = async function () {
      stopAuto();
      await ctx.playCue(ctx.cur, { loop: false });
      if (myAudio) { await U.sleep(300); myAudio.currentTime = 0; myAudio.play(); }
    };
    $('#shNext').onclick = function () { stopAuto(); ctx.goto(ctx.cur + 1, { play: true }); };
    $('#shAuto').onclick = runAuto;
    $('#shHide').onchange = function (e) { opt.hide = e.target.checked; ctx.setSettings({ shHide: opt.hide }); render(); };
    $('#shGap').onchange = function (e) { opt.gap = +e.target.value; ctx.setSettings({ shGap: opt.gap }); };
    $('#shRep').onchange = function (e) { opt.rep = +e.target.value; ctx.setSettings({ shRep: opt.rep }); };
    if ($('#shScore')) $('#shScore').onchange = function (e) { opt.score = e.target.checked; ctx.setSettings({ shScore: opt.score }); };
    $('#shText').addEventListener('click', function (e) {
      var w = e.target.closest('.wd');
      if (w) Y.wordPop.show(w.dataset.w, w, { ctx: ctx, cue: ctx.cur });
    });

    reset();

    return {
      hideCaption: false,
      onWord: function (i, k) { if (i === ctx.cur) U.karaoke($('#shText'), k); },
      onSelect: function () { if (!autoTok) reset(); else render(); },
      onSub: function () { render(); },
      destroy: function () {
        autoTok = 0;
        if (rec) rec.abort();
        stopRecording();
        if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
        if (myAudio) URL.revokeObjectURL(myAudio.src);
      }
    };
  };
})(window.YTL);
