/* Tab Ngữ pháp: các cấu trúc xuất hiện trong video (tự nhận diện + ghi chú riêng của bài),
   mỗi cấu trúc có công thức, giải thích, ví dụ và danh sách câu trong video (bấm để nghe). */
(function (Y) {
  'use strict';
  var U = Y.util, esc = U.esc;

  /* Phần "Học kỹ hơn ở bài A1": công thức, lỗi hay gặp, mẹo + link mở đúng mục của bài ngữ pháp A1 */
  function a1Block(a) {
    if (!a) return '';
    var href = '../A1/' + a.file + '#' + a.anchor;
    return '<div class="ga1"><div class="ga1-h"><span>' + esc(a.icon) + ' Bài A1 · <b>' + esc(a.lesson) + '</b>: ' + esc(a.title) + '</span>' +
      '<a class="btn sm" href="' + esc(href) + '" target="_blank" rel="noopener">Mở bài học ↗</a></div>' +
      (a.formulas.length ? '<ul class="ga1-f">' + a.formulas.map(function (f) {
        return '<li><code>' + esc(f[0]) + '</code>' + (f[1] ? '<span>' + U.md(f[1]) + '</span>' : '') + '</li>';
      }).join('') + '</ul>' : '') +
      (a.mistakes.length ? '<div class="ga1-m"><div class="lbl">⚠️ Lỗi hay gặp</div>' + a.mistakes.map(function (m) {
        return '<div class="mk"><s>' + esc(m[0]) + '</s> → <b>' + esc(m[1]) + '</b>' + (m[2] ? '<small>' + U.md(m[2]) + '</small>' : '') + '</div>';
      }).join('') + '</div>' : '') +
      (a.tip ? '<p class="ga1-tip">💡 ' + U.md(a.tip) + '</p>' : '') +
      '</div>';
  }

  Y.tabs.grammar = function (ctx, el) {
    var G = ctx.analysis.grammar, cues = ctx.cues;
    if (!G.length) {
      el.innerHTML = '<p class="empty">Chưa nhận ra cấu trúc ngữ pháp nào trong phụ đề này.</p>';
      return {};
    }
    el.innerHTML =
      '<p class="hint">Tìm thấy <b>' + G.length + '</b> cấu trúc trong video. Nhận diện tự động nên đôi khi bắt nhầm: hãy đọc câu gốc để kiểm tra. Bấm vào câu để nghe đoạn đó.</p>' +
      '<div class="glist">' + G.map(function (g, n) {
        var p = g.p;
        return '<details class="gcard"' + (n < 2 ? ' open' : '') + '>' +
          '<summary><span class="gname">' + esc(p.name) + '</span>' +
          (p.level ? '<span class="tag">' + esc(p.level) + '</span>' : '') +
          (p.custom ? '<span class="tag hl">trọng tâm bài</span>' : '') +
          '<span class="tag">' + g.hits.length + ' câu</span></summary>' +
          (p.form ? '<div class="gform">' + esc(p.form) + '</div>' : '') +
          (p.note ? '<p class="gnote">' + U.md(p.note) + '</p>' : '') +
          (p.ex && p.ex.length ? '<ul class="gex">' + p.ex.map(function (x) {
            return '<li><button class="ib" data-say="' + esc(x[0]) + '" title="Nghe">🔊</button> <b>' + esc(x[0]) + '</b> <span class="muted">' + esc(x[1]) + '</span></li>';
          }).join('') + '</ul>' : '') +
          a1Block(g.a1) +
          '<div class="ghits"><div class="lbl">Trong video:</div>' + g.hits.slice(0, 12).map(function (h) {
            var c = cues[h.i];
            var t = String(c.en).replace(/[’‘]/g, "'");
            var html = h.at != null ? esc(t.slice(0, h.at)) + '<mark>' + esc(t.slice(h.at, h.at + h.len)) + '</mark>' + esc(t.slice(h.at + h.len)) : esc(t);
            return '<button class="ghit" data-i="' + h.i + '"><span class="tt">' + (c.start != null ? U.fmtTime(c.start) : '#' + (h.i + 1)) + '</span> ' + html +
              (c.vi ? '<span class="muted small">' + esc(c.vi) + '</span>' : '') + '</button>';
          }).join('') + (g.hits.length > 12 ? '<div class="muted small">… và ' + (g.hits.length - 12) + ' câu khác</div>' : '') + '</div>' +
          '</details>';
      }).join('') + '</div>';

    el.addEventListener('click', function (e) {
      var h = e.target.closest('.ghit');
      if (h) { ctx.goto(+h.dataset.i, { play: true }); return; }
      var s = e.target.closest('[data-say]');
      if (s) { ctx.player.pause(); U.speak(s.dataset.say, { rate: 0.9 }); }
    });
    return {};
  };
})(window.YTL);
