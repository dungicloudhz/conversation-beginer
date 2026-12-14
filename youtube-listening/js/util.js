/* Tiện ích dùng chung: DOM, lưu trữ, tách từ, so khớp câu, phát âm, dịch, tra từ. */
window.YTL = window.YTL || {};
(function (Y) {
  'use strict';
  var U = (Y.util = {});

  /* ---------- DOM ---------- */
  U.$ = function (sel, root) { return (root || document).querySelector(sel); };
  U.$$ = function (sel, root) { return Array.from((root || document).querySelectorAll(sel)); };
  U.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  /* **đậm** trong ghi chú ngữ pháp */
  U.md = function (s) { return U.esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); };
  U.sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  var toastTimer;
  U.toast = function (msg, ms) {
    var t = U.$('#toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, ms || 2600);
  };

  U.download = function (name, text, type) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: type || 'application/json' }));
    a.download = name;
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  };

  /* ---------- Lưu trữ (localStorage, tiền tố ytl:) ---------- */
  var KEY = 'ytl:';
  U.load = function (k, def) {
    try { var v = localStorage.getItem(KEY + k); return v == null ? def : JSON.parse(v); } catch (e) { return def; }
  };
  U.save = function (k, v) {
    try { localStorage.setItem(KEY + k, JSON.stringify(v)); }
    catch (e) { U.toast(Y.sync && Y.sync.enabled ? 'Bộ nhớ trình duyệt đã đầy: dữ liệu vẫn được ghi vào thư mục user-data' : 'Không lưu được: bộ nhớ trình duyệt đã đầy'); }
    if (Y.sync) Y.sync.onSave(k, v); // ghi thêm vào thư mục user-data (js/sync.js)
  };
  U.drop = function (k) {
    localStorage.removeItem(KEY + k);
    if (Y.sync) Y.sync.onDrop(k);
  };

  /* ---------- Từ & câu ---------- */
  var WORD_RE = /[A-Za-z0-9]+(?:['’\-][A-Za-z0-9]+)*/g;

  /* Tách câu thành các mảnh {w:true, v:"word"} hoặc {w:false, v:" , "} để vẽ lại đúng dấu câu */
  U.split = function (text) {
    var out = [], last = 0, m;
    text = String(text || '');
    WORD_RE.lastIndex = 0;
    while ((m = WORD_RE.exec(text))) {
      if (m.index > last) out.push({ w: false, v: text.slice(last, m.index) });
      out.push({ w: true, v: m[0] });
      last = m.index + m[0].length;
    }
    if (last < text.length) out.push({ w: false, v: text.slice(last) });
    return out;
  };
  U.words = function (text) { return (String(text || '').match(WORD_RE) || []); };
  U.norm = function (w) {
    return String(w || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9'\-]/g, '').replace(/^['\-]+|['\-]+$/g, '');
  };

  var NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
    'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  var CANON = { okay: 'ok', 'o.k': 'ok', alright: 'all-right', 'all right': 'all-right', mr: 'mister', mrs: 'missus', gonna: 'going-to', wanna: 'want-to' };
  NUM.forEach(function (n, i) { CANON[n] = String(i); });
  U.canon = function (w) { w = U.norm(w); return CANON[w] || w; };

  /* Từ có nghĩa trong câu, kiểu viết hiển thị gọn (giữ "I" viết hoa) */
  U.display = function (w) { return String(w).replace(/^i(?=$|')/, 'I'); };

  U.lev = function (a, b) {
    if (a === b) return 0;
    var prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length];
  };
  /* Sai chính tả nhẹ: lệch 1 chữ (2 chữ nếu từ dài) */
  U.near = function (a, b) {
    if (!a || !b || a.length < 3) return false;
    return U.lev(a, b) <= (a.length > 6 ? 2 : 1);
  };

  /* So khớp từng từ (Levenshtein theo từ). Trả về danh sách thao tác:
     eq (đúng) · near (gần đúng) · sub (sai) · miss (thiếu) · extra (thừa) */
  U.diff = function (expected, got) {
    var a = expected.map(U.canon), b = got.map(U.canon);
    var n = a.length, m = b.length, d = [], i, j;
    for (i = 0; i <= n; i++) { d[i] = [i]; }
    for (j = 0; j <= m; j++) d[0][j] = j;
    function cost(x, y) { return x === y ? 0 : U.near(x, y) ? 0.5 : 1.2; }
    for (i = 1; i <= n; i++) for (j = 1; j <= m; j++) {
      d[i][j] = Math.min(d[i - 1][j - 1] + cost(a[i - 1], b[j - 1]), d[i - 1][j] + 1, d[i][j - 1] + 1);
    }
    var ops = [];
    i = n; j = m;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + cost(a[i - 1], b[j - 1])) {
        var c = cost(a[i - 1], b[j - 1]);
        ops.push({ op: c === 0 ? 'eq' : c === 0.5 ? 'near' : 'sub', exp: expected[i - 1], got: got[j - 1], ei: i - 1 });
        i--; j--;
      } else if (i > 0 && d[i][j] === d[i - 1][j] + 1) {
        ops.push({ op: 'miss', exp: expected[i - 1], ei: i - 1 }); i--;
      } else {
        ops.push({ op: 'extra', got: got[j - 1] }); j--;
      }
    }
    return ops.reverse();
  };
  U.score = function (ops) {
    var n = 0, s = 0;
    ops.forEach(function (o) {
      if (o.op === 'extra') { s -= 0.25; return; }
      n++;
      if (o.op === 'eq') s += 1; else if (o.op === 'near') s += 0.5;
    });
    return n ? Math.max(0, Math.round((s / n) * 100)) : 0;
  };

  /* Bọc từng từ trong <span class="wd"> để bấm xem nghĩa */
  U.wordsHtml = function (text, markFrom, markLen) {
    var parts = U.split(text), pos = 0, html = '', k = 0;
    parts.forEach(function (p) {
      var start = pos, end = pos + p.v.length;
      pos = end;
      var inMark = markFrom != null && start < markFrom + markLen && end > markFrom;
      var s = p.w ? '<span class="wd" data-k="' + (k++) + '" data-w="' + U.esc(p.v) + '">' + U.esc(p.v) + '</span>' : U.esc(p.v);
      html += inMark ? '<mark>' + s + '</mark>' : s;
    });
    return html.replace(/<\/mark>(\s*)<mark>/g, '$1');
  };

  /* Karaoke: ước lượng thời điểm bắt đầu của từng từ trong câu (tỉ lệ 0..1),
     theo độ dài từ + khoảng nghỉ sau dấu phẩy/chấm. Dùng cho video YouTube (phụ đề chỉ có mốc theo câu). */
  U.wordStarts = function (text) {
    var parts = U.split(text), weights = [];
    parts.forEach(function (p) {
      if (p.w) weights.push(p.v.replace(/[^A-Za-z0-9]/g, '').length + 2);
      else if (weights.length) {
        if (/[.!?…]/.test(p.v)) weights[weights.length - 1] += 6;
        else if (/[,;:—–-]/.test(p.v)) weights[weights.length - 1] += 3;
      }
    });
    var total = weights.reduce(function (a, b) { return a + b; }, 0) || 1, acc = 0;
    return weights.map(function (w) { var st = acc / total; acc += w; return st; });
  };
  /* Vị trí ký tự bắt đầu của từng từ (để đổi charIndex của giọng đọc máy → số thứ tự từ) */
  U.wordOffsets = function (text) {
    var out = [], pos = 0;
    U.split(text).forEach(function (p) { if (p.w) out.push(pos); pos += p.v.length; });
    return out;
  };
  /* Tô từ thứ k trong khung (k = -1: xóa; k >= số từ: đã đọc hết) */
  U.karaoke = function (root, k) {
    if (!root) return;
    U.$$('.wd[data-k]', root).forEach(function (el) {
      var n = +el.dataset.k;
      el.classList.toggle('sing', n === k);
      el.classList.toggle('sung', k >= 0 && n < k);
    });
  };

  U.fmtTime = function (sec) {
    if (sec == null || isNaN(sec)) return '';
    sec = Math.max(0, Math.floor(sec));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0');
  };

  /* Lấy mã video từ mọi dạng link YouTube */
  U.ytId = function (s) {
    s = String(s || '').trim();
    if (/^[\w-]{11}$/.test(s)) return s;
    var m = s.match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live|v)\/)([\w-]{11})/);
    return m ? m[1] : null;
  };

  U.hash = function (s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };
  U.shuffle = function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };

  /* ---------- Giọng đọc máy (dùng cho từ vựng và bài demo) ---------- */
  var voices = [];
  function loadVoices() {
    if (!window.speechSynthesis) return;
    voices = speechSynthesis.getVoices().filter(function (v) { return /^en[-_]/i.test(v.lang); });
  }
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  U.voices = function () { return voices; };
  U.voice = function (n) {
    var pref = voices.filter(function (v) { return /en[-_](US|GB)/i.test(v.lang); });
    var list = pref.length ? pref : voices;
    return list.length ? list[(n || 0) % list.length] : null;
  };
  U.speak = function (text, opt) {
    opt = opt || {};
    return new Promise(function (res) {
      if (!window.speechSynthesis) return res();
      if (!opt.queue) speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      var v = opt.voice || U.voice(0);
      if (v) u.voice = v;
      u.rate = opt.rate || 0.9;
      if (opt.onBoundary) u.onboundary = opt.onBoundary;
      u.onend = u.onerror = function () { res(); };
      speechSynthesis.speak(u);
    });
  };

  /* ---------- Dịch & tra từ (chỉ gọi khi người học bấm nút) ---------- */
  var trCache = U.load('trcache', {});
  Y.translate = function (text) {
    text = String(text || '').trim();
    if (!text) return Promise.resolve('');
    if (trCache[text]) return Promise.resolve(trCache[text]);
    var url = 'https://api.mymemory.translated.net/get?langpair=en|vi&q=' + encodeURIComponent(text.slice(0, 480));
    return fetch(url).then(function (r) { return r.json(); }).then(function (j) {
      var out = j && j.responseData && j.responseData.translatedText;
      if (!out || j.responseStatus !== 200 || /MYMEMORY WARNING/i.test(out)) {
        throw new Error((j && j.responseDetails) || 'Dịch tự động đang hết lượt, thử lại sau');
      }
      out = out.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
      trCache[text] = out;
      var keys = Object.keys(trCache);
      if (keys.length > 800) keys.slice(0, 200).forEach(function (k) { delete trCache[k]; });
      U.save('trcache', trCache);
      return out;
    });
  };
  /* Dịch nhiều câu, mỗi câu dịch trọn vẹn (không ghép mẩu). Ưu tiên server (Google Dịch, nhiều câu một lượt),
     không có server thì MyMemory từng câu. onProgress(xong, tổng); stop() trả true để dừng giữa chừng.
     Trả về mảng bản dịch ('' nếu câu đó lỗi); out.error = lý do nếu chỉ dịch được một phần. */
  var serverTrDown = typeof location === 'undefined' || location.protocol === 'file:';
  /* Phụ đề tự động không viết hoa, không dấu chấm: thêm vào để máy dịch hiểu đây là một câu trọn vẹn */
  function asSentence(t) {
    t = String(t || '').trim();
    if (!t) return t;
    t = t.charAt(0).toUpperCase() + t.slice(1);
    return /[.!?…"'”)]$/.test(t) ? t : t + '.';
  }
  Y.translateMany = async function (texts, onProgress, stop) {
    var out = texts.map(function () { return ''; }), done = 0, err = null, i, N = 25;
    for (i = 0; i < texts.length && !serverTrDown; i += N) {
      if (stop && stop()) return out;
      try {
        var r = await fetch('api/translate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q: texts.slice(i, i + N).map(asSentence) }) });
        var j = await r.json().catch(function () { return {}; });
        if (!r.ok || !Array.isArray(j.t)) throw new Error(j.error || 'HTTP ' + r.status);
        j.t.forEach(function (t, k) { out[i + k] = t || ''; if (t) trCache[texts[i + k]] = t; });
        done = Math.min(texts.length, i + N);
        if (onProgress) onProgress(done, texts.length);
      } catch (e) { err = e; serverTrDown = true; }
    }
    for (i = done; i < texts.length; i++) {
      if (stop && stop()) break;
      try { out[i] = await Y.translate(asSentence(texts[i])); }
      catch (e) { err = e; break; }
      if (onProgress) onProgress(i + 1, texts.length);
      await U.sleep(200);
    }
    U.save('trcache', trCache);
    var ok = out.filter(Boolean).length;
    if (!ok && texts.length) throw err || new Error('Không dịch được');
    if (ok < texts.length && err) out.error = err.message;
    return out;
  };

  Y.dictionary = function (word) {
    return fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(word))
      .then(function (r) { if (!r.ok) throw new Error('Không có trong từ điển'); return r.json(); })
      .then(function (arr) {
        var e = arr[0] || {};
        var ph = e.phonetic || ((e.phonetics || []).find(function (p) { return p.text; }) || {}).text || '';
        var audio = ((e.phonetics || []).find(function (p) { return p.audio; }) || {}).audio || '';
        var defs = [];
        (e.meanings || []).forEach(function (m) {
          (m.definitions || []).slice(0, 2).forEach(function (d) {
            if (defs.length < 3) defs.push({ pos: m.partOfSpeech, def: d.definition, ex: d.example });
          });
        });
        return { word: e.word || word, phonetic: ph, audio: audio, defs: defs };
      });
  };
})(window.YTL);
