/* Bảng tiến độ bên phải cho danh sách câu (dùng chung cho Luyện nghe và Luyện dịch).
 * A1Side.render(el, { items: [{ text, s }], foot }) : s = -1 chưa làm, 0 đã xem đáp án, 1–3 số sao.
 * A1Side.spy(root)   : tô sáng câu đang xem khi cuộn (theo các .qcard[data-k] trong root).
 * A1Side.watch(el)   : theo dõi thêm một thẻ vừa được vẽ lại. */
window.A1Side = (function () {
  "use strict";
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var io = null, vis = {}, cur = -1, root = null;

  function render(el, o) {
    if (!el) return;
    var items = o.items, n = items.length, d = 0, ok = 0, seen = 0, sum = 0;
    items.forEach(function (x) { if (x.s >= 0) { d++; sum += Math.max(0, x.s); if (x.s > 0) ok++; else seen++; } });
    var C = 2 * Math.PI * 34, pct = n ? Math.round(d / n * 100) : 0;
    var keep = el.querySelector(".side-list"), top = keep ? keep.scrollTop : 0;
    el.innerHTML = '<div class="side-card">' +
      '<div class="side-top"><div class="ring-w"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" class="ring-bg"/>' +
      '<circle cx="40" cy="40" r="34" class="ring-fg" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - (n ? d / n : 0))).toFixed(1) + '"/></svg>' +
      '<span class="ring-p">' + pct + "%</span></div>" +
      '<div><div class="side-h">Tiến độ bài</div><div class="side-sub">' + d + "/" + n + " câu · ★ " + sum + "/" + n * 3 + "</div></div></div>" +
      '<div class="side-stats"><div><b class="c-ok">' + ok + "</b><small>Đúng</small></div><div><b class=\"c-warn\">" + seen + "</b><small>Xem đáp án</small></div>" +
      "<div><b>" + (n - d) + "</b><small>Còn lại</small></div></div>" +
      '<ol class="side-list">' + items.map(function (x, k) {
        var cls = x.s > 0 ? "st-ok" : x.s === 0 ? "st-seen" : "";
        var mark = x.s > 0 ? "★".repeat(x.s) : x.s === 0 ? "👁" : "";
        return '<li><button type="button" data-go="' + k + '" class="si ' + cls + (k === cur ? " cur" : "") + '">' +
          '<span class="si-n">' + (k + 1) + '</span><span class="si-t">' + esc(x.text) + '</span><span class="si-s">' + mark + "</span></button></li>";
      }).join("") + "</ol>" +
      (o.foot ? '<div class="side-foot">' + o.foot + "</div>" : "") + "</div>";
    var list = el.querySelector(".side-list"); if (list) list.scrollTop = top;
  }

  function mark(k) {
    if (k === cur || !root) return;
    cur = k;
    root.querySelectorAll(".si.cur, .dots button.cur").forEach(function (b) { b.classList.remove("cur"); });
    root.querySelectorAll('.si[data-go="' + k + '"], .dots button[data-go="' + k + '"]').forEach(function (b) { b.classList.add("cur"); });
    var si = root.querySelector('.si[data-go="' + k + '"]'), list = si && si.closest(".side-list");
    if (list) {
      var a = si.offsetTop - list.offsetTop, h = list.clientHeight;
      if (a < list.scrollTop + 8 || a > list.scrollTop + h - 40) list.scrollTop = Math.max(0, a - h / 3);
    }
  }
  function update() {
    var ks = Object.keys(vis).filter(function (k) { return vis[k]; }).map(Number);
    if (ks.length) mark(Math.min.apply(null, ks));
  }
  function spy(r) {
    root = r; vis = {}; cur = -1;
    if (io) io.disconnect();
    if (!("IntersectionObserver" in window)) return;
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.target.isConnected) vis[e.target.dataset.k] = e.isIntersecting; });
      update();
    }, { rootMargin: "-90px 0px -50% 0px" });
    r.querySelectorAll(".qcard").forEach(function (c) { io.observe(c); });
  }
  function watch(el) { if (io && el) io.observe(el); var k = cur; cur = -1; mark(k); }

  return { render: render, spy: spy, watch: watch };
})();
