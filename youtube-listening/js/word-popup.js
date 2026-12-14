/* Bấm vào một từ bất kỳ → xem nghĩa (kho từ / sổ từ), nghe phát âm, lưu vào sổ từ,
   tra từ điển Anh–Anh hoặc dịch sang tiếng Việt (2 nút cuối gửi từ đó lên dịch vụ online). */
(function (Y) {
  'use strict';
  var U = Y.util, esc = U.esc;

  /* ---------- Sổ từ cá nhân (ôn theo hộp Leitner) ---------- */
  var NB = (Y.notebook = {
    all: function () { return U.load('notebook', {}); },
    has: function (w) { return !!NB.all()[w.toLowerCase()]; },
    get: function (w) { return NB.all()[w.toLowerCase()]; },
    add: function (item) {
      var all = NB.all(), k = item.w.toLowerCase();
      all[k] = Object.assign({ box: 0, due: Date.now(), added: Date.now() }, all[k] || {}, item);
      U.save('notebook', all);
    },
    remove: function (w) { var all = NB.all(); delete all[w.toLowerCase()]; U.save('notebook', all); },
    grade: function (w, ok) {
      var all = NB.all(), e = all[w.toLowerCase()];
      if (!e) return;
      var DAYS = [0, 1, 3, 7, 14, 30];
      e.box = ok ? Math.min(5, (e.box || 0) + 1) : 0;
      e.due = Date.now() + DAYS[e.box] * 864e5;
      U.save('notebook', all);
    }
  });

  var pop, state = null;
  function el() {
    if (!pop) {
      pop = U.$('#pop');
      document.addEventListener('mousedown', function (e) {
        if (!pop.hidden && !pop.contains(e.target) && !e.target.closest('.wd,.vw')) hide();
      });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) hide(); });
      window.addEventListener('resize', hide);
      pop.addEventListener('click', onClick);
    }
    return pop;
  }
  function hide() { if (pop) pop.hidden = true; state = null; }

  function place(anchor) {
    var r = anchor.getBoundingClientRect(), p = el();
    p.style.left = '0px'; p.style.top = '0px';
    var w = p.offsetWidth, h = p.offsetHeight;
    var x = Math.min(window.innerWidth - w - 10, Math.max(10, r.left + r.width / 2 - w / 2));
    var y = r.bottom + 8;
    if (y + h > window.innerHeight - 10) y = Math.max(10, r.top - h - 8);
    p.style.left = x + 'px';
    p.style.top = y + 'px';
  }

  function render() {
    var s = state, saved = NB.has(s.key);
    var bank = s.bank, nb = NB.get(s.key);
    var meaning = (nb && nb.vi) || (bank && bank.vi) || s.vi || '';
    el().innerHTML =
      '<div class="pw"><b>' + esc(s.key) + '</b>' +
      (s.phonetic ? '<span class="ipa">' + esc(s.phonetic) + '</span>' : (bank && bank.ipa ? '<span class="ipa">' + esc(bank.ipa) + '</span>' : '')) +
      (bank && bank.pos ? '<span class="pos">' + esc(bank.pos) + '</span>' : '') +
      '<button class="x" data-a="close" aria-label="Đóng">×</button></div>' +
      (s.form && s.form.toLowerCase() !== s.key ? '<div class="pf">trong câu: <i>' + esc(s.form) + '</i></div>' : '') +
      '<div class="pm">' + (meaning ? esc(meaning) : '<span class="muted">Chưa có nghĩa trong kho từ.</span>') + '</div>' +
      (s.defs ? '<ul class="pd">' + s.defs.map(function (d) {
        return '<li><i>' + esc(d.pos) + '</i> ' + esc(d.def) + (d.ex ? '<br><span class="muted">“' + esc(d.ex) + '”</span>' : '') + '</li>';
      }).join('') + '</ul>' : '') +
      (s.msg ? '<div class="muted small">' + esc(s.msg) + '</div>' : '') +
      '<div class="pa">' +
      '<button class="btn sm" data-a="say">🔊 Nghe</button>' +
      '<button class="btn sm ' + (saved ? 'ok' : '') + '" data-a="save">' + (saved ? '★ Đã lưu' : '☆ Lưu sổ từ') + '</button>' +
      (!meaning ? '<button class="btn sm" data-a="vi">🇻🇳 Dịch</button>' : '') +
      (!s.defs ? '<button class="btn sm" data-a="dict">📖 Từ điển</button>' : '') +
      '</div>';
  }

  function onClick(e) {
    var b = e.target.closest('[data-a]');
    if (!b || !state) return;
    var s = state, a = b.dataset.a;
    if (a === 'close') hide();
    else if (a === 'say') {
      if (s.audio) new Audio(s.audio).play().catch(function () { U.speak(s.key); });
      else U.speak(s.key, { rate: 0.85 });
    } else if (a === 'save') {
      if (NB.has(s.key)) { NB.remove(s.key); U.toast('Đã bỏ khỏi sổ từ'); }
      else {
        var c = s.ctx && s.ctx.cues[s.cue];
        NB.add({
          w: s.key,
          vi: (s.bank && s.bank.vi) || s.vi || '',
          pos: (s.bank && s.bank.pos) || '',
          ipa: s.phonetic || (s.bank && s.bank.ipa) || '',
          ex: c ? c.en : (s.ex || ''),
          exVi: c ? c.vi || '' : '',
          lesson: s.ctx ? s.ctx.lesson.id : '',
          lessonTitle: s.ctx ? s.ctx.lesson.title : '',
          cue: s.cue
        });
        U.toast('★ Đã lưu “' + s.key + '” vào sổ từ');
      }
      render();
      if (s.onChange) s.onChange();
    } else if (a === 'vi') {
      b.disabled = true; b.textContent = '…';
      Y.translate(s.key).then(function (t) { s.vi = t; if (state === s) render(); })
        .catch(function (err) { s.msg = err.message; if (state === s) render(); });
    } else if (a === 'dict') {
      b.disabled = true; b.textContent = '…';
      Y.dictionary(s.key).catch(function () {
        var l = Y.analyzer.lemmas(s.key)[1];
        return l ? Y.dictionary(l) : Promise.reject(new Error('Không tìm thấy trong từ điển'));
      }).then(function (d) {
        s.defs = d.defs; s.phonetic = d.phonetic; s.audio = d.audio;
        if (state === s) { render(); place(s.anchor); }
      }).catch(function (err) { s.msg = err.message; if (state === s) render(); });
    }
  }

  /* opt: {ctx, cue, entry (mục từ vựng đã biết), ex, onChange} */
  Y.wordPop = {
    show: function (word, anchor, opt) {
      opt = opt || {};
      var entry = opt.entry || null;
      if (!entry && opt.ctx) {
        var ls = Y.analyzer.lemmas(word);
        entry = opt.ctx.analysis.vocab.find(function (v) { return v.src === 'lesson' && ls.indexOf(v.w.toLowerCase()) >= 0; }) || null;
      }
      var bank = entry || Y.analyzer.lookup(word);
      var key = entry ? entry.w.toLowerCase() : (bank ? bank.w.toLowerCase() : U.norm(word));
      if (!key) return;
      if (entry && entry.ipa) bank = entry;
      state = { key: key, form: word, bank: bank, ctx: opt.ctx, cue: opt.cue, ex: opt.ex, anchor: anchor, onChange: opt.onChange };
      el().hidden = false;
      render();
      place(anchor);
    },
    hide: hide
  };
})(window.YTL);
