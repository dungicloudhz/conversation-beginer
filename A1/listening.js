/* Luyện nghe chép chính tả theo chủ đề.
 * Dữ liệu: listening-data/*.js, mỗi file đẩy một chủ đề vào window.A1_LISTEN.
 * Audio: đọc bằng giọng máy của trình duyệt; nếu một câu có trường `audio` (đường dẫn mp3) thì phát file đó.
 * Tiến độ lưu trong localStorage (khóa a1-listen-v1). */
(function () {
  "use strict";
  var T = window.A1_LISTEN || [];
  var app = document.getElementById("app");
  var KEY = "a1-listen-v1";
  var prog = (function () { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(prog)); } catch (e) {} }
  var set = prog._set || (prog._set = { acc: "en-GB", rate: 0.85, first: false });

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function md(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }
  function $(s, r) { return (r || document).querySelector(s); }

  /* ---------- Audio ---------- */
  var S = window.speechSynthesis, curEl = null, curAudio = null, runId = 0;
  var NOVELTY = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|junior|ralph|fred|kathy|grandma|grandpa/i;
  function voiceList() {
    if (!S) return [];
    var all = S.getVoices().filter(function (v) { return !NOVELTY.test(v.name); });
    var acc = set.acc.toLowerCase();
    var v = all.filter(function (x) { return x.lang.replace("_", "-").toLowerCase() === acc; });
    if (!v.length) v = all.filter(function (x) { return /^en/i.test(x.lang); });
    var good = /google|natural|premium|enhanced|neural/i;
    return v.slice().sort(function (a, b) { return (good.test(b.name) ? 1 : 0) - (good.test(a.name) ? 1 : 0); });
  }
  if (S && S.onvoiceschanged !== undefined) S.onvoiceschanged = function () {};

  /* Phát một câu. o.spk: thứ tự người nói (để đổi giọng), o.rate, o.el: phần tử tô sáng, o.audio: file mp3. Trả về Promise. */
  function speak(text, o) {
    o = o || {};
    return new Promise(function (res) {
      stopSound();
      var rate = o.rate || set.rate, ended = false;
      function fin(ok) {
        if (ended) return;
        ended = true; clearTimeout(guard);
        if (o.el) o.el.classList.remove("playing");
        if (curEl === o.el) curEl = null;
        res(ok);
      }
      /* Một số trình duyệt thỉnh thoảng không gọi onend: tự kết thúc sau thời lượng ước tính. */
      var guard = setTimeout(function () { fin(true); }, 2500 + String(text).length * 110 / rate);
      if (o.el) { curEl = o.el; o.el.classList.add("playing"); }
      if (o.audio) {
        var a = new Audio(o.audio);
        a.playbackRate = rate / 0.85;
        curAudio = a;
        a.onended = function () { fin(true); };
        a.onerror = function () { fin(false); };
        a.play().catch(function () { fin(false); });
        return;
      }
      if (!S) { fin(false); return; }
      var u = new SpeechSynthesisUtterance(text);
      var vs = voiceList(), si = o.spk || 0;
      u.lang = set.acc; u.rate = rate;
      if (vs.length) { u.voice = vs[si % vs.length]; u.lang = u.voice.lang; }
      u.pitch = vs.length > 1 ? (si % 2 ? 1.08 : 1) : (si % 2 ? 1.3 : 0.9);
      u.onend = function () { fin(true); };
      u.onerror = function () { fin(false); };
      S.speak(u);
    });
  }
  function stopSound() {
    if (curEl) { curEl.classList.remove("playing"); curEl = null; }
    if (curAudio) { curAudio.pause(); curAudio = null; }
    if (S) S.cancel();
  }
  function stopAll() { runId++; stopSound(); if (rec) { try { rec.abort(); } catch (e) {} rec = null; } }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* ---------- Nhận giọng nói ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null;
  function listen(btn, input, msgEl, done) {
    if (!SR) { msgEl.innerHTML = '<span class="msg-bad">Trình duyệt này không nhận giọng nói. Hãy dùng Chrome, Edge hoặc Safari, hoặc gõ câu trả lời.</span>'; return; }
    if (rec) { rec.stop(); return; }
    stopSound();
    var label = btn.innerHTML, failed = false;
    rec = new SR();
    rec.lang = set.acc; rec.interimResults = true; rec.maxAlternatives = 1;
    btn.classList.add("live"); btn.textContent = "⏹ Dừng";
    msgEl.innerHTML = "<b>Đang nghe…</b> hãy nói câu của bạn.";
    rec.onresult = function (ev) {
      var t = "";
      for (var i = 0; i < ev.results.length; i++) t += ev.results[i][0].transcript;
      input.value = t;
    };
    rec.onerror = function (ev) {
      failed = true;
      msgEl.innerHTML = '<span class="msg-bad">' + (ev.error === "not-allowed" || ev.error === "service-not-allowed"
        ? "Chưa được phép dùng micro. Hãy cho phép micro trong trình duyệt rồi thử lại."
        : ev.error === "no-speech" ? "Không nghe thấy gì. Bấm 🎤 và nói lại nhé." : "Không nhận được giọng nói (" + esc(ev.error) + ").") + "</span>";
    };
    rec.onend = function () {
      btn.classList.remove("live"); btn.innerHTML = label; rec = null;
      if (!failed && input.value.trim()) done(); else if (!failed) msgEl.textContent = "";
    };
    rec.start();
  }

  /* ---------- So khớp câu ---------- */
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
  /* Cho phép gõ thiếu dấu nháy (im, dont…), trừ những dạng trùng với một từ thật. */
  var NOAP = {}, REAL = { its: 1, were: 1, well: 1, id: 1, hed: 1, shed: 1, wed: 1, hell: 1, shell: 1, lets: 1, whos: 1, cant: 1, wont: 1 };
  Object.keys(CONTR).forEach(function (k) { var n = k.replace(/'/g, ""); if (!REAL[n]) NOAP[n] = CONTR[k]; });
  var ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
  var TENS = ",,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety".split(",");
  var ORDS = "zeroth first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth".split(" ");
  /* Số thứ tự: 1st -> first, 22nd -> twenty second, 30th -> thirtieth. */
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
  /* Một từ gốc -> các từ đã chuẩn hóa để so sánh. */
  function expand(tok) {
    var t = tok.toLowerCase().replace(/[’‘`]/g, "'").replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, "").replace(/^'+|'+$/g, "");
    var out = [];
    t.replace(/\b(\d{1,2})(st|nd|rd|th)\b/g, function (_, d) { return ord(+d).replace(" ", "-"); })
      .replace(/(\d)([a-z])/g, "$1-$2").replace(/([a-z])(\d)/g, "$1-$2").split("-").forEach(function (p) {
      if (!p) return;
      if (/^\d+$/.test(p)) {
        /* Số phòng, số ghế, số điện thoại đọc từng chữ số; số nhỏ đọc như số đếm. */
        /* Riêng số tròn trăm, tròn nghìn (300, 900, 2000) thường là số tiền nên đọc như số đếm. */
        if ((p.length >= 3 || p[0] === "0") && !(p[0] !== "0" && +p % 100 === 0 && +p < 10000)) p.split("").forEach(function (d) { out.push(ONES[+d]); });
        else out.push.apply(out, num(+p).split(" "));
        return;
      }
      if (CONTR[p]) { out.push.apply(out, CONTR[p].split(" ")); return; }
      var q = p.replace(/'/g, "");
      if (NOAP[q]) { out.push.apply(out, NOAP[q].split(" ")); return; }
      if (q) out.push(q);
    });
    /* Số 0 đọc là "oh" hoặc "zero" đều được. */
    return out.map(function (w) { return w === "zero" ? "oh" : w; });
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
    for (i = 0; i <= n; i++) { d.push(new Array(m + 1).fill(0)); }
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
  /* So câu mẫu với câu người học: từ gốc nào đúng, từ gõ nào đúng / gần đúng / sai. */
  function align(target, input) {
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
    return { toks: toks, tokOk: tokOk, iw: iw, inState: inState, score: tw.length + iw.length ? 2 * r.len / (tw.length + iw.length) : 0 };
  }
  function bestAlign(targets, input) {
    return [].concat(targets).map(function (t) { var a = align(t, input); a.target = t; return a; })
      .sort(function (x, y) { return y.score - x.score; })[0];
  }
  function yoursHTML(al) {
    var seen = {}, out = [];
    al.iw.forEach(function (x, k) {
      var key = x.oi; if (seen[key] !== undefined) { if (al.inState[k] !== "ok") seen[key] = al.inState[k]; return; }
      seen[key] = al.inState[k]; out.push(key);
    });
    var raw = {}; al.iw.forEach(function (x) { raw[x.oi] = x.raw; });
    return out.map(function (oi) {
      var s = seen[oi];
      return '<span class="y-' + s + '"' + (s === "near" ? ' title="Gần đúng: kiểm tra lại chính tả"' : "") + ">" + esc(raw[oi]) + "</span>";
    }).join("");
  }
  function modelHTML(al) {
    return al.toks.map(function (t, i) { return '<span class="' + (al.tokOk[i] ? "y-ok" : "y-miss") + '">' + esc(t) + "</span>"; }).join(" ");
  }
  function scoreLine(sc) {
    var p = Math.round(sc * 100);
    return p >= 90 ? '<span class="msg-ok">' + p + "% · Chuẩn rồi! 🎉</span>"
      : p >= 60 ? '<span class="msg-bad">' + p + "% · Gần đúng, xem phần tô vàng nhé.</span>"
      : '<span class="y-bad-t">' + p + "% · Chưa khớp, nghe câu mẫu rồi thử lại.</span>";
  }

  /* ---------- Tiến độ ---------- */
  function tp(t) { return prog[t.id] || (prog[t.id] = {}); }
  function stars(t, i) { var v = (prog[t.id] || {})[i]; return v === undefined ? -1 : v; }
  function doneCount(t) { return t.lines.filter(function (_, i) { return stars(t, i) >= 0; }).length; }
  function starSum(t) { return t.lines.reduce(function (s, _, i) { return s + Math.max(0, stars(t, i)); }, 0); }
  function spkIdx(t, s) { return Math.max(0, Object.keys(t.speakers).indexOf(s)); }
  function sayAttr(text, spk, cls) { return ' class="say' + (cls ? " " + cls : "") + '" tabindex="0" role="button" title="Bấm để nghe" data-text="' + esc(text) + '"' + (spk != null ? ' data-spk="' + spk + '"' : ""); }

  /* ---------- Danh sách chủ đề ---------- */
  function viewList() {
    stopAll();
    document.title = "Luyện nghe – Tiếng Anh A1";
    app.innerHTML = '<div class="wrap"><div class="hero"><h1>🎧 Luyện nghe chép chính tả</h1>' +
      "<p>Nghe từng câu trong một đoạn hội thoại theo chủ đề, gõ lại những gì bạn nghe được, rồi học điểm ngữ pháp của câu đó và tự nói câu của mình.</p></div>" +
      '<div class="how"><div><b>1. Nghe</b>Phát câu, nghe chậm, nghe lại bao nhiêu lần cũng được.</div>' +
      "<div><b>2. Gõ lại</b>Từ đúng hiện ra ngay. Bí thì dùng gợi ý từ hoặc chữ cái đầu.</div>" +
      "<div><b>3. Ngữ pháp</b>Mỗi câu kèm mẫu câu, giải thích và ví dụ.</div>" +
      "<div><b>4. Giao tiếp</b>Tự nói câu mới và nhập vai cả đoạn hội thoại.</div></div>" +
      T.map(function (t, k) {
        var d = doneCount(t), n = t.lines.length, g = t.group || "Chủ đề khác";
        var head = k === 0 || (T[k - 1].group || "Chủ đề khác") !== g
          ? (k ? "</div>" : "") + '<h2 class="grp-h">' + esc(g) + '</h2><div class="topics">' : "";
        return head + '<a class="topic" href="#' + esc(t.id) + '"><div class="tt"><span>' + t.icon + "</span>" + esc(t.title) + "</div>" +
          "<small>" + esc(t.vi) + " · " + n + " câu</small>" +
          '<div class="bar"><i style="width:' + (d / n * 100) + '%"></i></div>' +
          '<div class="meta"><span>' + (d ? d + "/" + n + " câu đã nghe" : "Chưa bắt đầu") + "</span><span>★ " + starSum(t) + "/" + n * 3 + "</span></div></a>";
      }).join("") + (T.length ? "</div>" : "") + "</div>";
  }

  /* ---------- Một chủ đề ---------- */
  var V = {};
  function viewTopic(t, tab) {
    stopAll();
    var first = t.lines.findIndex(function (_, i) { return stars(t, i) < 0; });
    V = { t: t, tab: tab || "dict", ls: {}, rp: null, hideAll: true };
    document.title = t.title + " – Luyện nghe A1";
    app.innerHTML = '<div class="wrap wide"><div class="top"><a class="back" href="#">← Chủ đề</a><h1>' + t.icon + " " + esc(t.title) + "</h1></div>" +
      '<p class="scene">' + md(t.scene) + "</p>" +
      '<div class="slayout"><aside class="sside"><div class="tabs" role="tablist" aria-orientation="vertical">' + [["dict", "🎧 Nghe chép"], ["gram", "📘 Ngữ pháp"], ["role", "🎭 Nhập vai"], ["full", "📄 Cả bài"]].map(function (x) {
        return '<button role="tab" data-tab="' + x[0] + '">' + x[1] + "</button>";
      }).join("") + '</div><div class="qside" id="qside" aria-label="Tiến độ bài"></div></aside><div id="pane"></div></div></div>';
    showTab(V.tab);
    if (V.tab === "dict" && first > 0) setTimeout(function () { goTo(first, true); }, 50);
  }
  function showTab(tab) {
    stopAll();
    V.tab = tab;
    app.querySelectorAll(".tabs button").forEach(function (b) { var on = b.dataset.tab === tab; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
    ({ dict: renderList, gram: renderGram, role: renderRole, full: renderFull })[tab]();
    if (tab !== "dict") { A1Side.spy($("#pane")); renderSide(); }
  }

  /* ----- Tab nghe chép: mọi câu nằm trong một danh sách, mỗi thẻ tự chấm ----- */
  function pool(t) {
    if (t._pool) return t._pool;
    var m = {};
    function add(raw, initial) {
      var w = raw.replace(/[’‘]/g, "'").replace(/^[^A-Za-z']+|[^A-Za-z']+$/g, "");
      if (!w || /\d/.test(w)) return;
      var k = w.toLowerCase().replace(/['-]/g, "");
      var keepCap = /^I('|$)/.test(w) || (!initial && /^[A-Z]/.test(w));
      if (!m[k]) m[k] = { k: k, d: w.toLowerCase(), cap: false, lines: {} };
      if (keepCap) { m[k].cap = true; m[k].d = w; }
      return m[k];
    }
    t.lines.forEach(function (L, li) {
      L.en.split(/\s+/).forEach(function (tok, i) {
        var prev = i ? L.en.split(/\s+/)[i - 1] : "";
        var e = add(tok, i === 0 || /[.!?]$/.test(prev));
        if (e) e.lines[li] = true;
      });
    });
    (t.words || []).forEach(function (w) { add(w, false); });
    return (t._pool = Object.keys(m).map(function (k) { return m[k]; }));
  }
  /* Trạng thái từng câu: từ đã mở, gợi ý đã dùng, số lần kiểm tra… */
  function ls(i) {
    if (V.ls[i]) return V.ls[i];
    var L = V.t.lines[i], S_ = { toks: L.en.split(/\s+/).filter(Boolean), rev: {}, hinted: {}, hints: 0, shown: false, attempts: 0, played: false, open: false, sg: [] };
    S_.toks.forEach(function (tk, oi) { if (!expand(tk).length) S_.rev[oi] = true; });
    return (V.ls[i] = S_);
  }
  function card(i) { return $("#q" + i); }
  function starStr(s) { return s > 0 ? "★".repeat(s) + "☆".repeat(3 - s) : "👁 Đã xem đáp án"; }
  function renderList() {
    var t = V.t;
    $("#pane").innerHTML = '<div class="qbar"><div class="dots" id="dots" aria-label="Nhảy tới câu"></div><span class="qbar-n" id="qn"></span><i class="qbar-line" id="ql"></i></div>' +
      '<div class="list-tools"><button class="tool" data-a="first" aria-pressed="' + set.first + '">🔤 Chữ cái đầu: ' + (set.first ? "bật" : "tắt") + "</button>" +
      '<div class="keys">Bấm vào ô của một câu là câu đó tự phát · <kbd>Enter</kbd> kiểm tra · <kbd>Tab</kbd> chọn gợi ý · <kbd>Ctrl/⌘+Enter</kbd> nghe lại · <kbd>Shift+Enter</kbd> nghe chậm · nhớ tắt bộ gõ tiếng Việt</div></div>' +
      '<div class="qlist">' + t.lines.map(function (_, i) { return cardHTML(i); }).join("") + "</div>" +
      '<div class="sum" id="sum" aria-live="polite"></div>';
    A1Side.spy($("#pane")); renderDots(); renderSum();
  }
  function renderSide() {
    var t = V.t;
    A1Side.render($("#qside"), {
      items: t.lines.map(function (L, i) { var s = stars(t, i); return { text: t.speakers[L.s] + (s >= 0 ? ": " + L.en : " · chưa nghe chép"), s: s }; }),
      foot: '<button class="tool" data-a="resetall">↺ Làm lại tất cả</button>'
    });
  }
  function renderDots() {
    renderSide();
    var t = V.t, d = $("#dots"); if (!d) return;
    var n = t.lines.length, done = doneCount(t);
    $("#qn").textContent = done + "/" + n; $("#ql").style.width = (done / n * 100) + "%";
    d.innerHTML = t.lines.map(function (_, i) {
      var s = stars(t, i);
      return '<button data-go="' + i + '" class="' + (s > 0 ? "done" : s === 0 ? "seen" : "") +
        '" title="Câu ' + (i + 1) + (s > 0 ? " · " + "★".repeat(s) : s === 0 ? " · đã xem đáp án" : "") + '">' + (i + 1) + "</button>";
    }).join("");
  }
  function renderSum() {
    var t = V.t, n = t.lines.length, d = doneCount(t), all = d === n;
    $("#sum").innerHTML = '<div class="bar"><i style="width:' + (d / n * 100) + '%"></i></div>' +
      "<p>" + (all ? "🎉 Nghe chép xong cả " + n + " câu" : "Đã nghe chép " + d + "/" + n + " câu") + " · ★ " + starSum(t) + "/" + n * 3 + "</p>" +
      (all ? '<div class="acts"><button class="btn pri" data-tab="role">🎭 Sang nhập vai</button><button class="btn" data-tab="full">📄 Nghe cả bài</button>' +
        '<button class="btn ghost" data-a="resetall">↺ Làm lại tất cả</button></div>' : "");
  }
  function cardHTML(i) {
    var t = V.t, L = t.lines[i], s = stars(t, i), S_ = ls(i), solved = s >= 0;
    var h = '<section class="card qcard' + (s > 0 ? " is-done" : s === 0 ? " is-seen" : "") + '" id="q' + i + '" data-k="' + i + '">' +
      '<div class="q-head"><span class="q-no">' + (s > 0 ? "✓" : s === 0 ? "👁" : i + 1) + "</span>" +
      '<span class="who">🗣 ' + esc(t.speakers[L.s]) + "</span>" +
      (solved ? '<span class="stars">' + starStr(s) + "</span>" : "") + "</div>";
    if (!solved) {
      h += '<div class="lrow"><div class="pctl"><button class="pbtn" data-a="play" title="Nghe (Ctrl/⌘+Enter)" aria-label="Nghe câu ' + (i + 1) + '">▶</button>' +
        '<button class="pbtn sm" data-a="slow" title="Nghe chậm (Shift+Enter)" aria-label="Nghe chậm">🐢</button></div>' +
        '<div class="mask" aria-label="Câu cần điền">' + maskHTML(i) + "</div></div>" +
        '<div class="inbox"><textarea class="inp" rows="2" placeholder="Gõ những gì bạn nghe được…" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Câu ' + (i + 1) + ' bạn nghe được"></textarea>' +
        "</div>" +
        '<div class="sugg"><span class="lbl">💡 Gõ vài chữ cái đầu để xem gợi ý từ</span></div>' +
        '<div class="q-tools"><button class="btn pri q-go" data-a="check" title="Kiểm tra (Enter)">✓ Kiểm tra</button><button class="tool" data-a="hint">💡 Gợi ý 1 từ</button>' +
        (i > 0 ? '<button class="tool" data-a="prev">⏮ Nghe câu trước</button>' : "") +
        '<button class="tool" data-a="reveal">👁 Xem đáp án</button><span class="tool-note">mỗi gợi ý trừ 1 sao</span></div>' +
        '<div class="fb" aria-live="polite"></div>';
    } else {
      h += '<div class="ans"><div class="ans-en"><span' + sayAttr(L.en, spkIdx(t, L.s), "big") + ">" + esc(L.en) + "</span></div>" +
        '<div class="ans-you">' + esc(L.vi) + "</div></div>" +
        (L.g ? '<details class="gdet"' + (S_.open ? " open" : "") + "><summary><span>📘 Ngữ pháp</span><b>" + md(L.g.t) + "</b></summary>" + gramHTML(L.g) + "</details>" : "") +
        '<div class="q-foot"><button class="tool" data-a="redo">↺ Nghe chép lại câu này</button></div>';
    }
    return h + "</section>";
  }
  function updateCard(i) {
    var el = card(i); if (!el) return;
    el.outerHTML = cardHTML(i);
    renderDots(); renderSum(); A1Side.watch(card(i));
  }
  function maskHTML(i, fresh) {
    var S_ = ls(i); fresh = fresh || {};
    return S_.toks.map(function (tk, oi) {
      if (S_.rev[oi]) return '<span class="w ' + (S_.hinted[oi] ? "hint" : "ok") + (fresh[oi] ? " new" : "") + '">' + esc(tk) + "</span>";
      var s = tk.replace(/[A-Za-z0-9]/g, "_");
      if (set.first) { var k = tk.search(/[A-Za-z0-9]/); if (k >= 0) s = s.slice(0, k) + tk[k] + s.slice(k + 1); }
      return '<span class="w hid">' + esc(s) + "</span>";
    }).join("");
  }
  function renderMask(i, fresh) { var el = card(i), m = el && $(".mask", el); if (m) m.innerHTML = maskHTML(i, fresh); }
  function playLine(i, slow) {
    var t = V.t, L = t.lines[i];
    ls(i).played = true;
    return speak(L.en, { spk: spkIdx(t, L.s), audio: L.audio, rate: slow ? Math.max(0.5, set.rate - 0.3) : 0 });
  }
  function frag(inp) {
    var v = inp.value, c = inp.selectionStart;
    var m = v.slice(0, c).match(/[A-Za-z'’-]+$/);
    if (!m) return null;
    var after = v.slice(c).match(/^[A-Za-z'’-]*/)[0];
    return { s: m[0], start: c - m[0].length, end: c + after.length };
  }
  function suggest(i) {
    var el = card(i), inp = el && $(".inp", el), box = el && $(".sugg", el), S_ = ls(i);
    if (!inp || !box) return;
    var f = frag(inp);
    S_.sg = [];
    if (!f) { box.innerHTML = '<span class="lbl">💡 Gõ vài chữ cái đầu để xem gợi ý từ</span>'; return; }
    var k = f.s.toLowerCase().replace(/['’-]/g, "");
    var all = pool(V.t).filter(function (p) { return p.k.indexOf(k) === 0; });
    var mine = all.filter(function (p) { return p.lines[i]; });
    var rest = all.filter(function (p) { return !p.lines[i]; });
    S_.sg = mine.concat(rest).slice(0, 8).sort(function (a, b) { return a.k < b.k ? -1 : 1; });
    box.innerHTML = S_.sg.length ? '<span class="lbl">Gợi ý:</span>' + S_.sg.map(function (p, n) { return '<button type="button" data-sg="' + n + '">' + esc(p.d) + "</button>"; }).join("")
      : '<span class="lbl">Không có từ nào trong chủ đề bắt đầu bằng “' + esc(f.s) + "”</span>";
  }
  function useSugg(i, n) {
    var el = card(i), inp = $(".inp", el), p = ls(i).sg[n];
    if (!inp || !p) return;
    var f = frag(inp) || { start: inp.selectionStart, end: inp.selectionStart };
    var v = inp.value, ins = p.d + " ";
    inp.value = v.slice(0, f.start) + ins + v.slice(f.end).replace(/^ /, "");
    var c = f.start + ins.length;
    inp.focus(); inp.setSelectionRange(c, c);
    suggest(i);
  }
  function check(i) {
    var S_ = ls(i), el = card(i), inp = $(".inp", el), fb = $(".fb", el);
    if (!inp.value.trim()) { fb.innerHTML = '<span class="msg-bad">Hãy gõ những từ bạn nghe được, đúng được từ nào hay từ đó.</span>'; return; }
    S_.attempts++;
    var al = align(V.t.lines[i].en, inp.value), fresh = {}, n = 0;
    al.tokOk.forEach(function (ok, oi) { if (ok && !S_.rev[oi]) { S_.rev[oi] = true; fresh[oi] = true; n++; } });
    renderMask(i, fresh);
    var left = S_.toks.filter(function (_, oi) { return !S_.rev[oi]; }).length;
    if (!left) { solve(i); return; }
    var bad = al.inState.filter(function (s) { return s !== "ok"; }).length;
    fb.innerHTML = (n ? '<span class="msg-ok">Đúng thêm ' + n + " từ.</span> " : '<span class="msg-bad">Chưa có từ mới nào đúng.</span> ') +
      "Còn " + left + " ô trống" + (bad ? ", sửa các từ gạch đỏ (sai) hoặc gạch vàng (sai chính tả)" : "") + " rồi nghe lại để điền tiếp." +
      '<div class="yours">Bạn gõ: ' + yoursHTML(al) + "</div>";
  }
  function hint(i) {
    var S_ = ls(i), oi = S_.toks.findIndex(function (_, k) { return !S_.rev[k]; });
    if (oi < 0) return;
    S_.rev[oi] = true; S_.hinted[oi] = true; S_.hints++;
    var f = {}; f[oi] = true;
    renderMask(i, f);
    if (S_.toks.every(function (_, k) { return S_.rev[k]; })) solve(i);
    else $(".fb", card(i)).innerHTML = '<span class="msg-bad">Đã mở từ “' + esc(S_.toks[oi]) + "”. Mỗi gợi ý trừ 1 sao.</span>";
  }
  function solve(i) {
    var t = V.t, S_ = ls(i);
    var s = S_.shown ? 0 : Math.max(1, 3 - S_.hints - (set.first ? 1 : 0));
    tp(t)[i] = Math.max(stars(t, i), s);
    save();
    S_.open = true;
    updateCard(i);
    playLine(i);
    /* Con trỏ sang câu chưa làm kế tiếp (không cuộn trang, không tự phát để bạn nghe hết câu vừa giải). */
    for (var j = i + 1; j < t.lines.length; j++) {
      var nx = card(j), ta = nx && $(".inp", nx);
      if (ta) { V.quiet = true; ta.focus({ preventScroll: true }); V.quiet = false; break; }
    }
  }
  function goTo(i, quiet) {
    var el = card(i); if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    var ta = $(".inp", el); if (ta) { V.quiet = !!quiet; ta.focus({ preventScroll: true }); V.quiet = false; }
    el.classList.add("flash"); setTimeout(function () { el.classList.remove("flash"); }, 900);
  }
  function gramHTML(g) {
    var tries = g.try ? [].concat(g.try.en) : [];
    return '<div class="card gram"><h3><span class="tag">NGỮ PHÁP</span>' + md(g.t) + "</h3>" +
      '<div class="pat">' + md(g.p) + "</div><p>" + md(g.n) + "</p>" +
      '<ul class="exs">' + (g.ex || []).map(function (e) { return "<li><span" + sayAttr(e[0]) + ">" + esc(e[0]) + "</span><small>" + esc(e[1]) + "</small></li>"; }).join("") + "</ul>" +
      (g.try ? '<div class="try" data-en="' + esc(JSON.stringify(tries)) + '"><div class="q">🗣 <b>Đến lượt bạn:</b> nói bằng tiếng Anh “' + esc(g.try.vi) + "”</div>" +
        '<input type="text" placeholder="Gõ câu của bạn hoặc bấm 🎤 để nói" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Câu trả lời của bạn">' +
        '<div class="acts"><button class="btn" data-a="mic">🎤 Nói</button><button class="btn pri" data-a="trycheck">Kiểm tra</button><button class="btn ghost" data-a="tryshow">Xem câu mẫu</button></div>' +
        '<div class="res" aria-live="polite"></div></div>' : "") + "</div>";
  }
  function tryCheck(box, showOnly) {
    var tries = JSON.parse(box.dataset.en), input = $("input", box).value, res = $(".res", box);
    if (showOnly || !input.trim()) {
      res.innerHTML = (showOnly ? "" : '<span class="msg-bad">Hãy gõ hoặc nói câu của bạn trước. </span>') +
        (showOnly ? "Câu mẫu: " + tries.map(function (x) { return "<span" + sayAttr(x) + ">" + esc(x) + "</span>"; }).join(" hoặc ") : "");
      return;
    }
    var al = bestAlign(tries, input);
    res.innerHTML = scoreLine(al.score) + '<div style="margin-top:4px">Câu mẫu: <span' + sayAttr(al.target) + ">" + modelHTML(al) + "</span></div>";
  }

  /* ----- Tab ngữ pháp ----- */
  function renderGram() {
    var t = V.t;
    $("#pane").innerHTML = '<p class="scene">Mỗi câu trong bài mang một điểm ngữ pháp. Câu chưa nghe chép sẽ bị làm mờ để bạn không lộ đáp án; bấm “Nghe chép” để mở.</p>' +
      t.lines.map(function (L, i) {
        if (!L.g) return "";
        var open = stars(t, i) >= 0;
        return '<div class="gl-item"><div class="who">Câu ' + (i + 1) + " · " + esc(t.speakers[L.s]) + "</div>" +
          '<div class="card" style="margin-bottom:8px">' + (open ? "<span" + sayAttr(L.en, spkIdx(t, L.s)) + "><b>" + esc(L.en) + "</b></span> <small style=\"color:var(--muted)\">" + esc(L.vi) + "</small>"
            : '<span class="blur-t">' + esc(L.en) + '</span> <button class="btn ghost" data-go="' + i + '">🎧 Nghe chép câu này</button>') + "</div>" +
          gramHTML(L.g) + "</div>";
      }).join("");
  }

  /* ----- Tab cả bài ----- */
  function renderFull() {
    var t = V.t;
    $("#pane").innerHTML = '<div class="acts" style="margin-bottom:14px"><button class="btn pri" data-a="playall">▶ Nghe cả bài</button>' +
      '<button class="btn" data-a="blur" aria-pressed="' + V.hideAll + '">' + (V.hideAll ? "👀 Hiện chữ" : "🙈 Ẩn chữ") + "</button></div>" +
      '<p class="scene">Nghe cả đoạn hội thoại liền mạch như ngoài đời. Thử nghe hết một lượt khi chữ còn bị ẩn, sau đó mới bật chữ lên để kiểm tra.</p>' +
      '<ul class="lines">' + t.lines.map(function (L, i) {
        return '<li data-li="' + i + '"><div class="sp">' + esc(t.speakers[L.s]) + '</div><div class="tx' + (V.hideAll ? " blur" : "") + '"><span' + sayAttr(L.en, spkIdx(t, L.s)) + ">" + esc(L.en) + "</span><small>" + esc(L.vi) + "</small></div></li>";
      }).join("") + "</ul>";
  }
  function playAll(btn) {
    if (btn.dataset.on) { stopAll(); return; }
    var t = V.t, my = ++runId;
    btn.dataset.on = "1"; btn.textContent = "⏹ Dừng";
    var lis = app.querySelectorAll(".lines li");
    (function step(i) {
      lis.forEach(function (li) { li.classList.remove("now"); });
      if (my !== runId || i >= t.lines.length) { delete btn.dataset.on; btn.textContent = "▶ Nghe cả bài"; return; }
      lis[i].classList.add("now");
      lis[i].scrollIntoView({ block: "nearest", behavior: "smooth" });
      var L = t.lines[i];
      speak(L.en, { spk: spkIdx(t, L.s), audio: L.audio }).then(function () { return wait(450); }).then(function () {
        if (my === runId) step(i + 1); else { lis.forEach(function (li) { li.classList.remove("now"); }); delete btn.dataset.on; btn.textContent = "▶ Nghe cả bài"; }
      });
    })(0);
  }

  /* ----- Tab nhập vai ----- */
  function renderRole() {
    var t = V.t;
    $("#pane").innerHTML = '<p class="scene">Chọn một vai. Máy đọc lời của người kia, đến lượt bạn thì nhìn nghĩa tiếng Việt và <b>nói</b> (hoặc gõ) câu tiếng Anh. Mỗi câu được chấm theo độ khớp với câu gốc.</p>' +
      '<div class="rp-pick">' + Object.keys(t.speakers).map(function (k) {
        return '<button class="btn" data-role="' + esc(k) + '">🎭 Tôi là ' + esc(t.speakers[k]) + "</button>";
      }).join("") + '</div><div class="chat" id="chat"></div>';
  }
  function startRole(me) {
    stopAll();
    V.rp = { me: me, i: 0, scores: [], run: runId };
    app.querySelectorAll("[data-role]").forEach(function (b) { b.classList.toggle("pri", b.dataset.role === me); });
    $("#chat").innerHTML = "";
    roleStep();
  }
  function bubble(html, mine) {
    var d = document.createElement("div");
    d.className = "bub" + (mine ? " me" : "");
    d.innerHTML = html;
    $("#chat").appendChild(d);
    d.scrollIntoView({ block: "nearest", behavior: "smooth" });
    return d;
  }
  function roleStep() {
    var t = V.t, R = V.rp, my = runId;
    if (!R || !$("#chat")) return;
    if (R.i >= t.lines.length) {
      var avg = R.scores.length ? R.scores.reduce(function (a, b) { return a + b; }, 0) / R.scores.length : 0;
      bubble('<div class="nm">Kết quả</div>Bạn đã nói ' + R.scores.length + " câu, độ khớp trung bình <b>" + Math.round(avg * 100) + "%</b>. " +
        (avg >= 0.9 ? "Tuyệt vời! Thử đổi sang vai còn lại nhé." : "Chọn lại vai để luyện thêm, hoặc mở tab Ngữ pháp xem lại các mẫu câu."));
      return;
    }
    var L = t.lines[R.i], name = esc(t.speakers[L.s]);
    if (L.s !== R.me) {
      var b = bubble('<div class="nm">' + name + "</div><span" + sayAttr(L.en, spkIdx(t, L.s)) + ">" + esc(L.en) + "</span><small>" + esc(L.vi) + "</small>");
      speak(L.en, { spk: spkIdx(t, L.s), audio: L.audio, el: $(".say", b) }).then(function () { return wait(300); }).then(function () {
        if (my !== runId) return;
        R.i++; roleStep();
      });
      return;
    }
    var box = bubble('<div class="nm">Bạn (' + name + ")</div><small>Nói bằng tiếng Anh: “" + esc(L.vi) + "”</small>" +
      '<div class="try" style="margin-top:8px"><input type="text" placeholder="Bấm 🎤 để nói hoặc gõ câu của bạn" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Lời thoại của bạn">' +
      '<div class="acts"><button class="btn" data-a="rmic">🎤 Nói</button><button class="btn pri" data-a="rsend">Gửi</button><button class="btn ghost" data-a="rhint">💡 Nghe mẫu</button><button class="btn ghost" data-a="rskip">Bỏ qua</button></div>' +
      '<div class="res" aria-live="polite"></div></div>', true);
    $("input", box).focus({ preventScroll: true });
  }
  function roleSend(box, skip) {
    var t = V.t, R = V.rp, L = t.lines[R.i], input = $("input", box).value;
    if (!skip && !input.trim()) { $(".res", box).innerHTML = '<span class="msg-bad">Hãy nói hoặc gõ câu của bạn trước.</span>'; return; }
    var al = align(L.en, skip ? "" : input);
    if (!skip) R.scores.push(al.score);
    box.innerHTML = '<div class="nm">Bạn (' + esc(t.speakers[L.s]) + ")</div>" + (skip ? "<small>Đã bỏ qua</small>" : "“" + esc(input) + "”") +
      '<div class="score">' + (skip ? "" : scoreLine(al.score)) + '</div><small>Câu gốc: <span' + sayAttr(L.en, spkIdx(t, L.s)) + ">" + modelHTML(al) + "</span></small>";
    R.i++;
    var my = runId;
    wait(500).then(function () { if (my === runId) roleStep(); });
  }

  /* ---------- Sự kiện ---------- */
  app.addEventListener("click", function (e) {
    var el;
    if ((el = e.target.closest("[data-tab]"))) return showTab(el.dataset.tab);
    if ((el = e.target.closest("[data-go]"))) { var g = +el.dataset.go; if (V.tab !== "dict") showTab("dict"); goTo(g); return; }
    if ((el = e.target.closest("[data-sg]"))) return useSugg(+el.closest(".qcard").dataset.k, +el.dataset.sg);
    if ((el = e.target.closest("[data-role]"))) return startRole(el.dataset.role);
    if ((el = e.target.closest(".say"))) return speak(el.dataset.text, { spk: +el.dataset.spk || 0, el: el });
    if (!(el = e.target.closest("[data-a]"))) return;
    var a = el.dataset.a, t = V.t, qc = el.closest(".qcard"), i = qc ? +qc.dataset.k : -1;
    switch (a) {
      case "play": playLine(i); break;
      case "slow": playLine(i, true); break;
      case "prev": var P = t.lines[i - 1]; speak(P.en, { spk: spkIdx(t, P.s), audio: P.audio }); break;
      case "check": check(i); break;
      case "hint": hint(i); break;
      case "reveal": var R = ls(i); R.shown = true; R.toks.forEach(function (_, k) { R.rev[k] = true; }); solve(i); break;
      case "first":
        set.first = !set.first; save();
        el.setAttribute("aria-pressed", set.first); el.textContent = "🔤 Chữ cái đầu: " + (set.first ? "bật" : "tắt");
        t.lines.forEach(function (_, k) { renderMask(k); }); break;
      case "redo": delete tp(t)[i]; save(); stopAll(); V.ls[i] = null; updateCard(i); $(".inp", card(i)).focus(); break;
      case "resetall": t.lines.forEach(function (_, k) { delete tp(t)[k]; }); save(); stopAll(); V.ls = {}; showTab("dict"); goTo(0); break;
      case "mic": var b1 = el.closest(".try"); listen(el, $("input", b1), $(".res", b1), function () { tryCheck(b1); }); break;
      case "trycheck": tryCheck(el.closest(".try")); break;
      case "tryshow": tryCheck(el.closest(".try"), true); break;
      case "playall": playAll(el); break;
      case "blur": V.hideAll = !V.hideAll; stopAll(); renderFull(); break;
      case "rmic": var b2 = el.closest(".bub"); listen(el, $("input", b2), $(".res", b2), function () { roleSend(b2); }); break;
      case "rsend": roleSend(el.closest(".bub")); break;
      case "rskip": roleSend(el.closest(".bub"), true); break;
      case "rhint": var L2 = t.lines[V.rp.i]; speak(L2.en, { spk: spkIdx(t, L2.s), audio: L2.audio }); break;
    }
  });
  function inpIdx(el) { return el.classList && el.classList.contains("inp") ? +el.closest(".qcard").dataset.k : -1; }
  app.addEventListener("input", function (e) { var i = inpIdx(e.target); if (i >= 0) suggest(i); });
  app.addEventListener("click", function (e) { var i = inpIdx(e.target); if (i >= 0) suggest(i); });
  app.addEventListener("keyup", function (e) { var i = inpIdx(e.target); if (i >= 0 && /Arrow|Home|End/.test(e.key)) suggest(i); });
  /* Lần đầu đặt con trỏ vào ô của một câu (do người học bấm), tự phát câu đó. */
  app.addEventListener("focusin", function (e) {
    var i = inpIdx(e.target);
    if (i >= 0 && !V.quiet && !ls(i).played) playLine(i);
  });
  app.addEventListener("keydown", function (e) {
    var tg = e.target;
    if (e.isComposing || e.keyCode === 229) return;
    if (tg.classList && tg.classList.contains("say") && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault(); speak(tg.dataset.text, { spk: +tg.dataset.spk || 0, el: tg }); return;
    }
    var qi = inpIdx(tg);
    if (qi >= 0) {
      if (e.key === "Enter") {
        e.preventDefault();
        if (e.ctrlKey || e.metaKey) playLine(qi); else if (e.shiftKey) playLine(qi, true); else check(qi);
      } else if (e.key === "Tab" && !e.shiftKey && ls(qi).sg.length) { e.preventDefault(); useSugg(qi, 0); }
      return;
    }
    if (tg.tagName === "INPUT" && e.key === "Enter") {
      e.preventDefault();
      var tr = tg.closest(".try"), bub = tg.closest(".bub");
      if (bub && V.rp) roleSend(bub); else if (tr) tryCheck(tr);
    }
  });

  /* Thanh cài đặt audio */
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

  /* Điều hướng bằng #id-chủ-đề */
  function route() {
    var id = decodeURIComponent(location.hash.slice(1));
    var t = T.find(function (x) { return x.id === id; });
    if (t) viewTopic(t); else viewList();
    window.scrollTo(0, 0);
  }
  addEventListener("hashchange", route);
  route();
})();
