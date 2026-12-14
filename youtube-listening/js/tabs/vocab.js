/* Tab Từ vựng: từ và cụm từ quan trọng của bài (kho từ theo chủ đề + từ do bài soạn sẵn),
   kèm câu ví dụ trong video. Ôn nhanh: trắc nghiệm nghĩa / nghe chọn từ. Từ nên tra thêm. */
(function (Y) {
  'use strict';
  var U = Y.util, esc = U.esc;

  Y.tabs.vocab = function (ctx, el) {
    var A = ctx.analysis, lesson = ctx.lesson, cues = ctx.cues;
    var filter = 'all';
    var topicName = (Y.TOPICS[lesson.topic] || Y.TOPICS.general).name;

    el.innerHTML =
      '<div class="tbar">' +
      '<div class="seg" id="vF">' +
      '<button data-f="all" class="on">Tất cả (' + A.vocab.length + ')</button>' +
      '<button data-f="topic">Chủ đề: ' + esc(topicName) + '</button>' +
      '<button data-f="phrase">Cụm từ</button>' +
      '<button data-f="saved">★ Đã lưu</button>' +
      '</div>' +
      '<button class="btn sm pri" id="vQuiz">🎯 Ôn nhanh</button>' +
      '<button class="btn sm" id="vSaveAll" title="Lưu tất cả từ đang hiện vào sổ từ">☆ Lưu tất cả</button>' +
      '</div>' +
      '<div id="vQuizBox"></div>' +
      '<div class="vgrid" id="vList"></div>' +
      (A.rare.length ? '<h3 class="sec">🔎 Từ nên tra thêm <span class="muted small">(không có trong kho từ, bấm để tra)</span></h3><div class="chips" id="vRare">' +
        A.rare.map(function (r) { return '<button class="vw" data-w="' + esc(r.w) + '">' + esc(r.w) + (r.n > 1 ? ' <i>×' + r.n + '</i>' : '') + '</button>'; }).join('') + '</div>' : '');

    var $ = function (s) { return U.$(s, el); };

    function visible() {
      return A.vocab.filter(function (v) {
        if (filter === 'topic') return v.topic === lesson.topic || v.src === 'lesson';
        if (filter === 'phrase') return v.src === 'phrase' || /\s/.test(v.w);
        if (filter === 'saved') return Y.notebook.has(v.w);
        return true;
      });
    }

    function example(v) {
      var i = v.cues[0];
      if (i == null) return '';
      var c = cues[i], form = v.form || v.w;
      var t = String(c.en).replace(/[’‘]/g, "'");
      var at = t.toLowerCase().indexOf(form.toLowerCase());
      return '<button class="vex" data-i="' + i + '" title="Nghe câu này">▶ ' +
        (at >= 0 ? esc(t.slice(0, at)) + '<mark>' + esc(t.slice(at, at + form.length)) + '</mark>' + esc(t.slice(at + form.length)) : esc(t)) +
        '</button>' + (v.cues.length > 1 ? '<span class="muted small"> +' + (v.cues.length - 1) + ' câu khác</span>' : '');
    }

    var A1page = Y.analyzer.a1Page;
    function render() {
      var list = visible();
      $('#vList').innerHTML = list.length ? list.map(function (v, n) {
        var saved = Y.notebook.has(v.w);
        var t = Y.TOPICS[v.topic];
        return '<div class="vcard" data-n="' + A.vocab.indexOf(v) + '">' +
          '<div class="vh"><button class="vw big" data-k="' + A.vocab.indexOf(v) + '">' + esc(v.w) + '</button>' +
          (v.ipa ? '<span class="ipa">' + esc(v.ipa) + '</span>' : '') +
          (v.pos ? '<span class="pos">' + esc(v.pos) + '</span>' : '') +
          '<span class="sp"></span>' +
          '<button class="ib" data-a="say" title="Nghe">🔊</button>' +
          '<button class="ib' + (saved ? ' on' : '') + '" data-a="save" title="Lưu sổ từ">' + (saved ? '★' : '☆') + '</button></div>' +
          '<div class="vm">' + esc(v.vi || '') + '</div>' +
          '<div class="vx">' + example(v) + '</div>' +
          (v.a1ex ? '<div class="va1ex">📘 ' + esc(v.a1ex) + ' <button class="ib" data-a="sayex" title="Nghe câu ví dụ">🔊</button></div>' : '') +
          '<div class="vt">' + (v.src === 'lesson' ? '<span class="tag hl">trọng tâm bài</span>' : '') +
          (t ? '<span class="tag">' + t.icon + ' ' + esc(t.name) + '</span>' : '') +
          (function () {
            var pg = A1page(v.a1);
            return pg ? '<a class="tag a1" href="' + esc(pg.href) + '" target="_blank" rel="noopener" title="Mở bài học trong thư mục A1">📘 A1: ' + esc(pg.name) + '</a>' : '';
          })() + (v.adv ? '<span class="tag">nâng cao</span>' : '') +
          '<span class="tag">×' + v.count + '</span></div>' +
          '</div>';
      }).join('') : '<p class="empty">Không có từ nào ở mục này.</p>';
    }

    $('#vF').onclick = function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      filter = b.dataset.f;
      U.$$('#vF button', el).forEach(function (x) { x.classList.toggle('on', x === b); });
      render();
    };
    function saveEntry(v) {
      var i = v.cues[0], c = cues[i];
      Y.notebook.add({ w: v.w, vi: v.vi || '', pos: v.pos || '', ipa: v.ipa || '', ex: c ? c.en : '', exVi: c ? c.vi || '' : '', lesson: lesson.id, lessonTitle: lesson.title, cue: i });
    }
    $('#vList').addEventListener('click', function (e) {
      var card = e.target.closest('.vcard');
      if (!card) return;
      var v = A.vocab[+card.dataset.n];
      var a = e.target.closest('[data-a]'), ex = e.target.closest('.vex'), w = e.target.closest('.vw');
      if (ex) { ctx.goto(+ex.dataset.i, { play: true }); return; }
      if (w) { Y.wordPop.show(v.w, w, { ctx: ctx, cue: v.cues[0], entry: v, onChange: render }); return; }
      if (!a) return;
      if (a.dataset.a === 'say') U.speak(v.w, { rate: 0.85 });
      if (a.dataset.a === 'sayex') { ctx.player.pause(); U.speak(v.a1ex, { rate: 0.9 }); }
      if (a.dataset.a === 'save') {
        if (Y.notebook.has(v.w)) Y.notebook.remove(v.w); else { saveEntry(v); U.toast('★ Đã lưu “' + v.w + '”'); }
        render();
      }
    });
    $('#vSaveAll').onclick = function () {
      var list = visible().filter(function (v) { return v.vi; });
      list.forEach(function (v) { if (!Y.notebook.has(v.w)) saveEntry(v); });
      U.toast('Đã lưu ' + list.length + ' từ vào sổ từ');
      render();
    };
    if ($('#vRare')) $('#vRare').addEventListener('click', function (e) {
      var b = e.target.closest('.vw');
      if (!b) return;
      var w = b.dataset.w;
      var i = cues.findIndex(function (c) { return U.words(c.en).some(function (x) { return U.norm(x) === w; }); });
      Y.wordPop.show(w, b, { ctx: ctx, cue: i >= 0 ? i : null });
    });

    /* ---------- Ôn nhanh ---------- */
    var quiz = null;
    $('#vQuiz').onclick = function () { if (quiz) stopQuiz(); else startQuiz(); };
    function startQuiz() {
      var pool = A.vocab.filter(function (v) { return v.vi; });
      if (pool.length < 4) { U.toast('Bài cần ít nhất 4 từ có nghĩa để ôn'); return; }
      quiz = { items: U.shuffle(pool).slice(0, Math.min(10, pool.length)), k: 0, right: 0, pool: pool };
      $('#vQuiz').textContent = '✕ Thoát ôn tập';
      ask();
    }
    function stopQuiz() { quiz = null; $('#vQuizBox').innerHTML = ''; $('#vQuiz').textContent = '🎯 Ôn nhanh'; }
    function ask() {
      var q = quiz, v = q.items[q.k];
      if (!v) {
        $('#vQuizBox').innerHTML = '<div class="card quiz"><h3>🎉 Xong! Đúng ' + q.right + '/' + q.items.length + '</h3>' +
          '<div class="acts"><button class="btn pri" id="qAgain">Ôn lại</button><button class="btn" id="qExit">Đóng</button></div></div>';
        $('#qAgain').onclick = startQuiz;
        $('#qExit').onclick = stopQuiz;
        return;
      }
      var listen = q.k % 2 === 1;
      var others = U.shuffle(q.pool.filter(function (x) { return x !== v && x.vi !== v.vi; })).slice(0, 3);
      var opts = U.shuffle([v].concat(others));
      $('#vQuizBox').innerHTML = '<div class="card quiz">' +
        '<div class="sh-top"><span class="pill">' + (q.k + 1) + '/' + q.items.length + '</span><span class="muted small">' + (listen ? 'Nghe và chọn từ đúng' : 'Chọn nghĩa đúng') + '</span></div>' +
        (listen ? '<div class="qw"><button class="btn pri" id="qSay">🔊 Nghe lại</button><span class="muted">' + esc(v.vi) + '</span></div>'
          : '<div class="qw"><b>' + esc(v.w) + '</b>' + (v.ipa ? ' <span class="ipa">' + esc(v.ipa) + '</span>' : '') + '</div>') +
        '<div class="qopts">' + opts.map(function (o) {
          return '<button data-ok="' + (o === v ? 1 : 0) + '">' + esc(listen ? o.w : o.vi) + '</button>';
        }).join('') + '</div></div>';
      U.speak(v.w, { rate: 0.85 });
      if (listen) $('#qSay').onclick = function () { U.speak(v.w, { rate: 0.75 }); };
      U.$('.qopts', el).onclick = function (e) {
        var b = e.target.closest('button');
        if (!b || b.disabled) return;
        var ok = b.dataset.ok === '1';
        U.$$('.qopts button', el).forEach(function (x) { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('ok'); });
        if (!ok) b.classList.add('bad'); else q.right++;
        if (Y.notebook.has(v.w)) Y.notebook.grade(v.w, ok);
        setTimeout(function () { if (quiz === q) { q.k++; ask(); } }, ok ? 700 : 1600);
      };
    }

    render();
    return { destroy: function () { quiz = null; } };
  };
})(window.YTL);
