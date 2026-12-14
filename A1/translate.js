/* Luyện dịch câu Việt → Anh theo chủ đề.
 * Dữ liệu: translate-data/*.js, mỗi file đẩy một chủ đề vào window.A1_TRANSLATE:
 *   { id, group, icon, title, vi, intro, items: [
 *       { vi: "câu tiếng Việt", en: ["đáp án chính", "cách dịch khác", ...], h: ["từ", "gợi ý"],
 *         g: { t: "tên điểm ngữ pháp", p: "mẫu câu", n: "giải thích (**đậm**)", ex: [["en", "vi"], ...], x: "lỗi hay gặp (tùy chọn)" } } ] }
 * Viết tắt (I'm = I am, don't = do not), số (25 = twenty-five), hoa/thường và dấu câu được chấp nhận tự động.
 * Tiến độ lưu trong localStorage (khóa a1-translate-v1). */
(function () {
  "use strict";
  var T = window.A1_TRANSLATE || [];
  var app = document.getElementById("app");
  var KEY = "a1-translate-v1";
  var prog = (function () { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(prog)); } catch (e) {} }
  var set = prog._set || (prog._set = { acc: "en-GB", rate: 0.85 });

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function md(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }
  function $(s, r) { return (r || document).querySelector(s); }

  /* ---------- Đọc câu mẫu ---------- */
  var S = window.speechSynthesis, curEl = null;
  var NOVELTY = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|junior|ralph|fred|kathy|grandma|grandpa/i;
  function voice() {
    if (!S) return null;
    var all = S.getVoices().filter(function (v) { return !NOVELTY.test(v.name); });
    var acc = set.acc.toLowerCase();
    var v = all.filter(function (x) { return x.lang.replace("_", "-").toLowerCase() === acc; });
    if (!v.length) v = all.filter(function (x) { return /^en/i.test(x.lang); });
    var good = /google|natural|premium|enhanced|neural/i;
    return v.sort(function (a, b) { return (good.test(b.name) ? 1 : 0) - (good.test(a.name) ? 1 : 0); })[0] || null;
  }
  if (S && S.onvoiceschanged !== undefined) S.onvoiceschanged = function () {};
  function speak(text, el) {
    if (!S) return;
    S.cancel();
    if (curEl) curEl.classList.remove("playing");
    var u = new SpeechSynthesisUtterance(text), v = voice();
    u.lang = set.acc; u.rate = set.rate;
    if (v) { u.voice = v; u.lang = v.lang; }
    curEl = el || null;
    if (el) el.classList.add("playing");
    u.onend = u.onerror = function () { if (el) el.classList.remove("playing"); if (curEl === el) curEl = null; };
    S.speak(u);
  }
  function sayAttr(text, cls) { return ' class="say' + (cls ? " " + cls : "") + '" tabindex="0" role="button" title="Bấm để nghe" data-text="' + esc(text) + '"'; }

  /* ---------- So khớp câu (giống bài Luyện nghe) ---------- */
  var CONTR = {
    "i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are", "he's": "he is", "she's": "she is", "it's": "it is",
    "that's": "that is", "what's": "what is", "where's": "where is", "here's": "here is", "there's": "there is", "how's": "how is", "who's": "who is",
    "i've": "i have", "you've": "you have", "we've": "we have", "they've": "they have",
    "i'd": "i would", "you'd": "you would", "we'd": "we would", "they'd": "they would", "he'd": "he would", "she'd": "she would",
    "i'll": "i will", "you'll": "you will", "we'll": "we will", "they'll": "they will", "he'll": "he will", "she'll": "she will", "it'll": "it will",
    "don't": "do not", "doesn't": "does not", "didn't": "did not", "isn't": "is not", "aren't": "are not", "wasn't": "was not", "weren't": "were not",
    "can't": "can not", "cannot": "can not", "won't": "will not", "haven't": "have not", "hasn't": "has not",
    "couldn't": "could not", "shouldn't": "should not", "wouldn't": "would not", "let's": "let us"
  };
  var NOAP = {}, REAL = { its: 1, were: 1, well: 1, id: 1, hed: 1, shed: 1, wed: 1, hell: 1, shell: 1, lets: 1, whos: 1, cant: 1, wont: 1 };
  Object.keys(CONTR).forEach(function (k) { var n = k.replace(/'/g, ""); if (!REAL[n]) NOAP[n] = CONTR[k]; });
  var ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
  var TENS = ",,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety".split(",");
  var ORDS = "zeroth first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth".split(" ");
  function ord(n) {
    if (n < 20) return ORDS[n];
    if (n < 100) return n % 10 ? TENS[Math.floor(n / 10)] + " " + ORDS[n % 10] : TENS[n / 10].replace(/y$/, "ieth");
    return String(n);
  }
  function num(n) {
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : "");
    if (n < 1000) return ONES[Math.floor(n / 100)] + " hundred" + (n % 100 ? " " + num(n % 100) : "");
    if (n < 10000) return ONES[Math.floor(n / 1000)] + " thousand" + (n % 1000 ? " " + num(n % 1000) : "");
    return String(n);
  }
  /* Cách viết khác nhau nhưng cùng một từ. */
  var SAME = { ok: "okay", alright: "all right", mom: "mum", mommy: "mum", colour: "color", favourite: "favorite", centre: "center", theatre: "theater", travelling: "traveling", cancelled: "canceled" };
  /* a.m. / p.m. / Mr. / Mrs. -> am / pm / mr / mrs để dấu chấm không tách từ. */
  function norm(s) { return String(s).replace(/\b([ap])\.\s?m\b\.?/gi, "$1m").replace(/\b(mr|mrs|ms|dr)\./gi, "$1"); }
  function expand(tok) {
    var t = tok.toLowerCase().replace(/[’‘`]/g, "'").replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, "").replace(/^'+|'+$/g, "");
    var out = [];
    t.replace(/\b(\d{1,2})(st|nd|rd|th)\b/g, function (_, d) { return ord(+d).replace(" ", "-"); })
      .replace(/:/g, "-").replace(/(\d)([a-z])/g, "$1-$2").replace(/([a-z])(\d)/g, "$1-$2").split("-").forEach(function (p) {
      if (!p) return;
      if (/^\d+$/.test(p)) { out.push.apply(out, num(+p).split(" ")); return; }
      if (CONTR[p]) { out.push.apply(out, CONTR[p].split(" ")); return; }
      if (SAME[p]) { out.push.apply(out, SAME[p].split(" ")); return; }
      var q = p.replace(/'/g, "");
      if (NOAP[q]) { out.push.apply(out, NOAP[q].split(" ")); return; }
      if (q) out.push(q);
    });
    return out;
  }
  function words(text) {
    var w = [];
    String(text).replace(/[.,!?;:"“”()…]/g, " ").split(/\s+/).forEach(function (tok, i) {
      if (!tok) return;
      expand(tok).forEach(function (x) { w.push({ w: x, oi: i, raw: tok }); });
    });
    return w;
  }
  function lcs(a, b) {
    var n = a.length, m = b.length, d = [], i, j;
    for (i = 0; i <= n; i++) d.push(new Array(m + 1).fill(0));
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--)
      d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
    var ma = new Array(n).fill(false), mb = new Array(m).fill(false);
    i = 0; j = 0;
    while (i < n && j < m) {
      if (a[i] === b[j]) { ma[i] = mb[j] = true; i++; j++; }
      else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++;
    }
    return { len: d[0][0], a: ma, b: mb };
  }
  function lev(a, b) {
    var p = [], i, j;
    for (j = 0; j <= b.length; j++) p[j] = j;
    for (i = 1; i <= a.length; i++) {
      var c = [i];
      for (j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      p = c;
    }
    return p[b.length];
  }
  function align(target, input) {
    target = norm(target); input = norm(input);
    var toks = String(target).split(/\s+/).filter(Boolean);
    var tw = [];
    toks.forEach(function (tok, oi) { expand(tok).forEach(function (x) { tw.push({ w: x, oi: oi }); }); });
    var iw = words(input);
    var r = lcs(tw.map(function (x) { return x.w; }), iw.map(function (x) { return x.w; }));
    var tokOk = toks.map(function () { return true; });
    tw.forEach(function (x, k) { if (!r.a[k]) tokOk[x.oi] = false; });
    var missed = tw.filter(function (x, k) { return !r.a[k]; }).map(function (x) { return x.w; });
    var inState = iw.map(function (x, k) {
      if (r.b[k]) return "ok";
      var near = missed.some(function (m) { return Math.abs(m.length - x.w.length) <= 2 && lev(m, x.w) <= (m.length >= 5 ? 2 : 1); });
      return near ? "near" : "bad";
    });
    return { toks: toks, tokOk: tokOk, iw: iw, inState: inState, missN: missed.length,
      score: tw.length + iw.length ? 2 * r.len / (tw.length + iw.length) : 0 };
  }
  function bestAlign(targets, input) {
    return [].concat(targets).map(function (t) { var a = align(t, input); a.target = t; return a; })
      .sort(function (x, y) { return y.score - x.score; })[0];
  }
  function yoursHTML(al) {
    var seen = {}, out = [], raw = {};
    al.iw.forEach(function (x, k) {
      raw[x.oi] = x.raw;
      if (seen[x.oi] !== undefined) { if (al.inState[k] !== "ok") seen[x.oi] = al.inState[k]; return; }
      seen[x.oi] = al.inState[k]; out.push(x.oi);
    });
    return out.map(function (oi) {
      var s = seen[oi];
      return '<span class="y-' + s + '"' + (s === "near" ? ' title="Gần đúng: kiểm tra lại chính tả"' : s === "bad" ? ' title="Từ này không có trong câu đúng"' : "") + ">" + esc(raw[oi]) + "</span>";
    }).join("");
  }
  function modelHTML(al) {
    return al.toks.map(function (t, i) { return '<span class="' + (al.tokOk[i] ? "y-ok" : "y-miss") + '">' + esc(t) + "</span>"; }).join(" ");
  }

  /* ---------- Tiến độ ---------- */
  function tp(t) { return prog[t.id] || (prog[t.id] = {}); }
  function stars(t, i) { var v = (prog[t.id] || {})[i]; return v === undefined ? -1 : v; }
  function doneCount(t) { return t.items.filter(function (_, i) { return stars(t, i) >= 0; }).length; }
  function starSum(t) { return t.items.reduce(function (s, _, i) { return s + Math.max(0, stars(t, i)); }, 0); }
  function weakCount() {
    var n = 0;
    T.forEach(function (t) { t.items.forEach(function (_, i) { var s = stars(t, i); if (s === 0 || s === 1) n++; }); });
    return n;
  }

  /* ---------- Danh sách chủ đề ---------- */
  function viewList() {
    document.title = "Luyện dịch Việt → Anh – Tiếng Anh A1";
    var total = 0, done = 0;
    T.forEach(function (t) { total += t.items.length; done += doneCount(t); });
    var weak = weakCount();
    app.innerHTML = '<div class="wrap"><div class="hero"><h1>✍️ Luyện dịch câu Việt → Anh</h1>' +
      "<p>Đọc một câu tiếng Việt, tự gõ câu tiếng Anh, máy chấm ngay từng từ. Mỗi câu đi kèm điểm ngữ pháp, giải thích, ví dụ và lỗi người Việt hay mắc.</p></div>" +
      '<div class="how"><div><b>1. Đọc câu Việt</b>Nghĩ xem câu dùng thì nào, cấu trúc nào.</div>' +
      "<div><b>2. Gõ câu Anh</b>Từ đúng xanh, sai chính tả vàng, thừa hoặc sai đỏ.</div>" +
      "<div><b>3. Gợi ý</b>Bí thì mở từ khóa hoặc mẫu câu. Mỗi gợi ý trừ 1 sao.</div>" +
      "<div><b>4. Ngữ pháp</b>Đúng rồi thì đọc giải thích, ví dụ và các cách nói khác.</div></div>" +
      '<div class="mix-row"><a class="btn pri" href="#mix">🔀 Luyện trộn 10 câu từ mọi chủ đề</a>' +
      (weak ? '<a class="btn" href="#weak">🔁 Ôn lại ' + weak + " câu làm chưa tốt</a>" : "") +
      '<span class="tot">Đã làm ' + done + "/" + total + " câu</span></div>" +
      T.map(function (t, k) {
        var d = doneCount(t), n = t.items.length, g = t.group || "Chủ đề khác";
        var head = k === 0 || (T[k - 1].group || "Chủ đề khác") !== g
          ? (k ? "</div>" : "") + '<h2 class="grp-h">' + esc(g) + '</h2><div class="topics">' : "";
        return head + '<a class="topic" href="#' + esc(t.id) + '"><div class="tt"><span>' + t.icon + "</span>" + esc(t.title) + "</div>" +
          "<small>" + esc(t.vi) + " · " + n + " câu</small>" +
          '<div class="bar"><i style="width:' + (d / n * 100) + '%"></i></div>' +
          '<div class="meta"><span>' + (d ? d + "/" + n + " câu đã dịch" : "Chưa bắt đầu") + "</span><span>★ " + starSum(t) + "/" + n * 3 + "</span></div></a>";
      }).join("") + (T.length ? "</div>" : "") + "</div>";
  }

  /* ---------- Phiên luyện: một chủ đề, trộn, hoặc ôn câu yếu ---------- */
  var V = {};
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function viewSession(kind, t) {
    var items, title, icon, intro;
    if (kind === "topic") {
      items = t.items.map(function (_, i) { return { t: t, i: i }; });
      title = t.title; icon = t.icon; intro = t.intro;
    } else {
      var all = [];
      T.forEach(function (tt) { tt.items.forEach(function (_, i) { all.push({ t: tt, i: i }); }); });
      if (kind === "weak") {
        items = shuffle(all.filter(function (x) { var s = stars(x.t, x.i); return s === 0 || s === 1; })).slice(0, 15);
        title = "Ôn câu làm chưa tốt"; icon = "🔁";
        intro = "Những câu bạn đã phải xem đáp án hoặc chỉ được 1 sao. Làm lại đến khi được từ 2 sao là câu rời khỏi danh sách này.";
      } else {
        var rank = function (x) { var s = stars(x.t, x.i); return s === 0 || s === 1 ? 0 : s < 0 ? 1 : s === 2 ? 2 : 3; };
        items = shuffle(all).sort(function (a, b) { return rank(a) - rank(b); }).slice(0, 10);
        shuffle(items);
        title = "Luyện trộn"; icon = "🔀";
        intro = "10 câu lấy từ nhiều chủ đề, ưu tiên câu bạn chưa làm hoặc làm chưa tốt. Tải lại trang để lấy bộ câu mới.";
      }
    }
    var first = items.findIndex(function (x) { return stars(x.t, x.i) < 0; });
    V = { kind: kind, t: t, items: items, first: first, st: {}, tab: "do", hide: true };
    document.title = title + " – Luyện dịch A1";
    var tabs = kind === "topic" ? [["do", "✍️ Luyện dịch"], ["gram", "📘 Ngữ pháp"], ["all", "📄 Bảng câu"]] : [["do", "✍️ Luyện dịch"]];
    app.innerHTML = '<div class="wrap' + (items.length ? " wide" : "") + '"><div class="top"><a class="back" href="#">← Chủ đề</a><h1>' + icon + " " + esc(title) + "</h1></div>" +
      '<p class="scene">' + md(intro || "") + "</p>" +
      (items.length ? '<div class="slayout"><aside class="sside"><div class="tabs" role="tablist" aria-orientation="vertical">' + tabs.map(function (x) { return '<button role="tab" data-tab="' + x[0] + '">' + x[1] + "</button>"; }).join("") +
        '</div><div class="qside" id="qside" aria-label="Tiến độ bài"></div></aside><div id="pane"></div></div>'
        : '<p class="empty">Không còn câu nào cần ôn. 🎉 <a href="#">Quay lại danh sách chủ đề</a></p>') + "</div>";
    if (items.length) { showTab("do"); if (kind === "topic" && first > 0) setTimeout(function () { goTo(first); }, 50); }
  }
  function showTab(tab) {
    V.tab = tab;
    app.querySelectorAll(".tabs button").forEach(function (b) { var on = b.dataset.tab === tab; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
    ({ do: renderList, gram: renderGram, all: renderAll })[tab]();
    if (tab !== "do") { A1Side.spy($("#pane")); renderSide(); }
  }

  /* ----- Tab luyện dịch: mọi câu nằm trong một danh sách, mỗi thẻ tự chấm ----- */
  function it(k) { var x = V.items[k]; return { t: x.t, i: x.i, Q: x.t.items[x.i] }; }
  function st(k) { return V.st[k] || (V.st[k] = { h1: false, h2: false, hints: 0, attempts: 0, res: null, open: false }); }
  function card(k) { return $("#q" + k); }
  function starStr(s) { return s > 0 ? "★".repeat(s) + "☆".repeat(3 - s) : "👁 Đã xem đáp án"; }
  function renderList() {
    $("#pane").innerHTML = '<div class="qbar"><div class="dots" id="dots" aria-label="Nhảy tới câu"></div><span class="qbar-n" id="qn"></span><i class="qbar-line" id="ql"></i></div>' +
      '<div class="keys"><kbd>Enter</kbd> kiểm tra · <kbd>Shift+Enter</kbd> xuống dòng · viết tắt (I\'m, don\'t) hay viết đủ đều được · nhớ tắt bộ gõ tiếng Việt</div>' +
      '<div class="qlist">' + V.items.map(function (_, k) { return cardHTML(k); }).join("") + "</div>" +
      '<div class="sum" id="sum" aria-live="polite"></div>';
    A1Side.spy($("#pane")); renderDots(); renderSum();
  }
  function renderSide() {
    A1Side.render($("#qside"), {
      items: V.items.map(function (x) { return { text: x.t.items[x.i].vi, s: stars(x.t, x.i) }; }),
      foot: '<button class="tool" data-a="resetall">↺ Làm lại tất cả</button>'
    });
  }
  function renderDots() {
    renderSide();
    var d = $("#dots"); if (!d) return;
    var n = V.items.length, done = V.items.filter(function (x) { return stars(x.t, x.i) >= 0; }).length;
    $("#qn").textContent = done + "/" + n; $("#ql").style.width = (done / n * 100) + "%";
    d.innerHTML = V.items.map(function (x, k) {
      var s = stars(x.t, x.i);
      return '<button data-go="' + k + '" class="' + (s > 1 ? "done" : s >= 0 ? "seen" : "") +
        '" title="Câu ' + (k + 1) + (s > 0 ? " · " + "★".repeat(s) : s === 0 ? " · đã xem đáp án" : "") + '">' + (k + 1) + "</button>";
    }).join("");
  }
  function renderSum() {
    var n = V.items.length, d = 0, sum = 0;
    V.items.forEach(function (x) { var s = stars(x.t, x.i); if (s >= 0) { d++; sum += s; } });
    var all = d === n;
    $("#sum").innerHTML = '<div class="bar"><i style="width:' + (d / n * 100) + '%"></i></div>' +
      "<p>" + (all ? "🎉 Hoàn thành cả " + n + " câu" : "Đã làm " + d + "/" + n + " câu") + " · ★ " + sum + "/" + n * 3 + "</p>" +
      (all ? '<div class="acts">' + (V.kind === "topic" ? '<button class="btn pri" data-tab="gram">📘 Xem lại ngữ pháp</button>' : '<a class="btn pri" href="#">← Về danh sách chủ đề</a>') +
        '<button class="btn" data-a="resetall">↺ Làm lại tất cả</button></div>' : "");
  }
  function hintsHTML(Q, S_) {
    var h = "";
    if (S_.h1 && Q.h) h += '<div class="hint-box"><span class="lbl">🔑 Từ khóa:</span>' + Q.h.map(function (w) { return '<span class="chip">' + esc(w) + "</span>"; }).join("") + "</div>";
    if (S_.h2 && Q.g) h += '<div class="hint-box"><span class="lbl">🧩 Mẫu câu:</span><div class="pat" style="margin:6px 0 0">' + md(Q.g.p) + "</div></div>";
    return h;
  }
  function cardHTML(k) {
    var c = it(k), Q = c.Q, s = stars(c.t, c.i), S_ = st(k), solved = s >= 0;
    var h = '<section class="card qcard' + (solved ? (s > 1 ? " is-done" : " is-seen") : "") + '" id="q' + k + '" data-k="' + k + '">' +
      '<div class="q-head"><span class="q-no">' + (solved ? (s > 0 ? "✓" : "👁") : k + 1) + "</span>" +
      '<span class="q-lbl">' + (solved ? "Câu " + (k + 1) : "Câu " + (k + 1) + " · Dịch sang tiếng Anh") + "</span>" +
      (V.kind !== "topic" ? '<span class="q-src">' + c.t.icon + " " + esc(c.t.title) + "</span>" : "") +
      (solved ? '<span class="stars">' + starStr(s) + "</span>" : "") + "</div>" +
      '<div class="vi-q">' + esc(Q.vi) + "</div>";
    if (!solved) {
      h += '<div class="hints">' + hintsHTML(Q, S_) + "</div>" +
        '<div class="inbox"><textarea class="inp" rows="2" placeholder="Gõ câu tiếng Anh của bạn…" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" aria-label="Câu tiếng Anh cho câu ' + (k + 1) + '"></textarea>' +
        "</div>" +
        '<div class="q-tools"><button class="btn pri q-go" data-a="check" title="Kiểm tra (Enter)">✓ Kiểm tra</button>' +
        (Q.h ? '<button class="tool" data-a="h1"' + (S_.h1 ? " disabled" : "") + ">🔑 Từ khóa</button>" : "") +
        (Q.g ? '<button class="tool" data-a="h2"' + (S_.h2 ? " disabled" : "") + ">🧩 Mẫu câu</button>" : "") +
        '<button class="tool" data-a="reveal">👁 Xem đáp án</button><span class="tool-note">mỗi gợi ý trừ 1 sao</span></div>' +
        '<div class="fb" aria-live="polite"></div>';
    } else {
      var R = S_.res, main = R ? R.target : Q.en[0];
      var others = Q.en.filter(function (x) { return x !== main; });
      h += '<div class="ans"><div class="ans-en"><span' + sayAttr(main, "big") + ">" + esc(main) + "</span></div>" +
        (R && R.input && R.input !== main ? '<div class="ans-you">Bạn gõ: ' + esc(R.input) + "</div>" : "") + "</div>" +
        (others.length ? '<div class="alts"><span class="alts-l">Cách nói khác cũng đúng</span>' + others.map(function (x) { return "<span" + sayAttr(x, "alt-chip") + ">" + esc(x) + "</span>"; }).join("") + "</div>" : "") +
        (Q.g ? '<details class="gdet"' + (S_.open ? " open" : "") + "><summary><span>📘 Ngữ pháp</span><b>" + md(Q.g.t) + "</b></summary>" + gramHTML(Q.g) + "</details>" : "") +
        '<div class="q-foot"><button class="tool" data-a="redo">↺ Dịch lại câu này</button></div>';
    }
    return h + "</section>";
  }
  function updateCard(k) {
    var el = card(k); if (!el) return;
    el.outerHTML = cardHTML(k);
    renderDots(); renderSum(); A1Side.watch(card(k));
  }
  function check(k) {
    var c = it(k), S_ = st(k), el = card(k), inp = $(".inp", el), fb = $(".fb", el);
    var val = inp.value.trim();
    if (!val) { fb.innerHTML = '<span class="msg-bad">Hãy gõ câu tiếng Anh của bạn trước, đúng được bao nhiêu hay bấy nhiêu.</span>'; return; }
    if (/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(val)) {
      fb.innerHTML = '<span class="msg-bad">Câu của bạn còn chữ có dấu tiếng Việt. Hãy tắt bộ gõ tiếng Việt rồi gõ lại.</span>'; return;
    }
    S_.attempts++;
    var al = bestAlign(c.Q.en, val);
    if (al.score >= 0.999) { solve(k, false, val, al); return; }
    var bad = al.inState.filter(function (s) { return s === "bad"; }).length;
    var near = al.inState.filter(function (s) { return s === "near"; }).length;
    var msg;
    if (!bad && near && near >= al.missN) msg = '<span class="msg-bad">Gần đúng rồi! Chỉ còn ' + near + " từ sai chính tả (gạch vàng).</span>";
    else {
      var parts = [];
      if (bad) parts.push(bad + " từ thừa hoặc sai (gạch đỏ)");
      if (near) parts.push(near + " từ sai chính tả (gạch vàng)");
      var miss = al.missN - near;
      if (miss > 0) parts.push("thiếu khoảng " + miss + " từ");
      msg = '<span class="' + (al.score >= 0.7 ? "msg-bad" : "y-bad-t") + '">' + Math.round(al.score * 100) + "% · Chưa đúng: " + parts.join(", ") + ".</span>";
    }
    var tip = S_.attempts >= 2 && !(S_.h1 && S_.h2) ? ' <span class="faint">Bí quá thì thử mở gợi ý nhé.</span>' : "";
    fb.innerHTML = msg + tip + '<div class="yours">Bạn gõ: ' + yoursHTML(al) + "</div>";
  }
  function solve(k, shown, input, al) {
    var c = it(k), S_ = st(k);
    var s = shown ? 0 : Math.max(1, 3 - S_.hints - (S_.attempts >= 3 ? 1 : 0));
    tp(c.t)[c.i] = V.kind === "weak" ? s : Math.max(stars(c.t, c.i), s);
    save();
    S_.res = { s: s, input: input, target: al ? al.target : c.Q.en[0] };
    S_.open = true;
    updateCard(k);
    speak(S_.res.target);
    /* Đưa con trỏ sang câu chưa làm kế tiếp, không cuộn trang để bạn đọc phần ngữ pháp vừa mở. */
    for (var j = k + 1; j < V.items.length; j++) {
      var nx = card(j), ta = nx && $(".inp", nx);
      if (ta) { ta.focus({ preventScroll: true }); break; }
    }
  }
  function goTo(k) {
    var el = card(k); if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    var ta = $(".inp", el); if (ta) ta.focus({ preventScroll: true });
    el.classList.add("flash"); setTimeout(function () { el.classList.remove("flash"); }, 900);
  }
  function gramHTML(g) {
    return '<div class="card gram"><h3><span class="tag">NGỮ PHÁP</span>' + md(g.t) + "</h3>" +
      '<div class="pat">' + md(g.p) + "</div><p>" + md(g.n) + "</p>" +
      (g.ex && g.ex.length ? '<ul class="exs">' + g.ex.map(function (e) { return "<li><span" + sayAttr(e[0]) + ">" + esc(e[0]) + "</span><small>" + esc(e[1]) + "</small></li>"; }).join("") + "</ul>" : "") +
      (g.x ? '<div class="mistake">⚠️ <b>Lỗi hay gặp:</b> ' + md(g.x) + "</div>" : "") + "</div>";
  }

  /* ----- Tab ngữ pháp ----- */
  function renderGram() {
    var t = V.t;
    $("#pane").innerHTML = '<p class="scene">Toàn bộ điểm ngữ pháp của chủ đề. Câu chưa dịch sẽ bị làm mờ đáp án để bạn không bị lộ; bấm “Dịch câu này” để làm.</p>' +
      t.items.map(function (Q, i) {
        if (!Q.g) return "";
        var open = stars(t, i) >= 0;
        return '<div class="gl-item"><div class="who">Câu ' + (i + 1) + "</div>" +
          '<div class="card" style="margin-bottom:8px"><div>' + esc(Q.vi) + "</div>" +
          (open ? "<span" + sayAttr(Q.en[0]) + "><b>" + esc(Q.en[0]) + "</b></span>"
            : '<span class="blur-t">' + esc(Q.en[0]) + '</span> <button class="btn ghost" data-go="' + i + '">✍️ Dịch câu này</button>') + "</div>" +
          gramHTML(Q.g) + "</div>";
      }).join("");
  }

  /* ----- Tab bảng câu ----- */
  function renderAll() {
    var t = V.t;
    $("#pane").innerHTML = '<div class="acts" style="margin-bottom:14px"><button class="btn" data-a="blur" aria-pressed="' + V.hide + '">' + (V.hide ? "👀 Hiện đáp án" : "🙈 Ẩn đáp án") + "</button></div>" +
      '<p class="scene">Ôn nhanh: nhìn câu tiếng Việt, nói to câu tiếng Anh trong đầu, rồi rê chuột hoặc bấm “Hiện đáp án” để kiểm tra.</p>' +
      '<ul class="lines">' + t.items.map(function (Q, i) {
        var s = stars(t, i);
        return '<li><div class="sp">' + (i + 1) + (s > 0 ? " " + "★".repeat(s) : "") + '</div><div class="tx"><div>' + esc(Q.vi) + "</div>" +
          '<div class="' + (V.hide ? "blur" : "") + '"><span' + sayAttr(Q.en[0]) + ">" + esc(Q.en[0]) + "</span>" +
          (Q.g ? "<small>" + esc(Q.g.t.replace(/\*\*/g, "")) + "</small>" : "") + "</div></div></li>";
      }).join("") + "</ul>";
  }

  /* ---------- Sự kiện ---------- */
  app.addEventListener("click", function (e) {
    var el;
    if ((el = e.target.closest("[data-tab]"))) return showTab(el.dataset.tab);
    if ((el = e.target.closest("[data-go]"))) { var g = +el.dataset.go; if (V.tab !== "do") showTab("do"); goTo(g); return; }
    if ((el = e.target.closest(".say"))) return speak(el.dataset.text, el);
    if (!(el = e.target.closest("[data-a]"))) return;
    var qc = el.closest(".qcard"), k = qc ? +qc.dataset.k : -1, S_ = k >= 0 ? st(k) : null, c = k >= 0 ? it(k) : null;
    switch (el.dataset.a) {
      case "check": check(k); break;
      case "h1": case "h2":
        S_[el.dataset.a] = true; S_.hints++; el.disabled = true;
        $(".hints", qc).innerHTML = hintsHTML(c.Q, S_); $(".inp", qc).focus(); break;
      case "reveal": solve(k, true, "", null); break;
      case "redo": delete tp(c.t)[c.i]; save(); V.st[k] = null; updateCard(k); $(".inp", card(k)).focus(); break;
      case "resetall":
        V.items.forEach(function (x) { delete tp(x.t)[x.i]; }); save(); V.st = {}; showTab("do"); goTo(0); break;
      case "blur": V.hide = !V.hide; renderAll(); break;
    }
  });
  app.addEventListener("keydown", function (e) {
    var tg = e.target;
    if (e.isComposing || e.keyCode === 229) return;
    if (tg.classList && tg.classList.contains("say") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); speak(tg.dataset.text, tg); return; }
    if (tg.classList && tg.classList.contains("inp") && e.key === "Enter" && !e.shiftKey) { e.preventDefault(); check(+tg.closest(".qcard").dataset.k); }
  });

  /* Thanh cài đặt giọng đọc */
  document.querySelectorAll(".audio-bar button").forEach(function (b) {
    if ((b.dataset.acc && b.dataset.acc === set.acc) || (b.dataset.rate && +b.dataset.rate === set.rate)) {
      b.parentElement.querySelectorAll("button").forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
    }
    b.addEventListener("click", function () {
      b.parentElement.querySelectorAll("button").forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      if (b.dataset.acc) set.acc = b.dataset.acc;
      if (b.dataset.rate) set.rate = +b.dataset.rate;
      save();
    });
  });

  /* Điều hướng: #id-chủ-đề, #mix, #weak */
  function route() {
    if (S) S.cancel();
    var id = decodeURIComponent(location.hash.slice(1));
    var t = T.find(function (x) { return x.id === id; });
    if (t) viewSession("topic", t);
    else if (id === "mix" || id === "weak") viewSession(id);
    else viewList();
    window.scrollTo(0, 0);
  }
  addEventListener("hashchange", route);
  route();
})();
