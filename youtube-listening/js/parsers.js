/* Đọc phụ đề: SRT, VTT (kể cả phụ đề tự động của YouTube), văn bản copy từ "Hiện bản chép lời",
   văn bản thường (mỗi dòng một câu) và JSON. Ghép câu Việt vào câu Anh theo thời gian hoặc theo thứ tự dòng. */
(function (Y) {
  'use strict';
  var U = Y.util;
  var P = (Y.parse = {});

  P.time = function (s) {
    var parts = String(s).trim().replace(',', '.').split(':').map(Number);
    if (!parts.length || parts.some(isNaN)) return null;
    return parts.reduce(function (a, b) { return a * 60 + b; }, 0);
  };

  /* Ghi chú không phải lời nói: [Music], [singing], [singing and music], [Applause], (laughs),
     nốt nhạc ♪, dấu đổi người nói >> ... Lời bài hát nằm giữa ♪ ♪ vẫn được giữ, chỉ bỏ ký hiệu. */
  var NOISE_PAREN = /\((?=[^)]*\b(?:music|musical|singing|sings?|song|humming|hums|instrumental|applause|clapping|claps|laugh\w*|chuckl\w*|giggl\w*|cheer\w*|whistl\w*|inaudible|indistinct|sighs?|gasps?|cough\w*|sniff\w*|silence|noise|background|crowd|audience|beep\w*|static|upbeat|dramatic|tense|soft|gentle)\b)[^)]*\)/gi;
  P.stripNoise = function (t) {
    return String(t || '')
      .replace(/\[[^\]]*\]/g, ' ')
      .replace(NOISE_PAREN, ' ')
      .replace(/[♪♫♬♩🎵🎶]+/g, ' ')
      .replace(/(^|\s)>>+/g, ' ')
      .replace(/^\s*[-–—:]\s*/, '')
      .replace(/\s+/g, ' ')
      .trim();
  };
  /* Câu chỉ còn dấu câu (sau khi lọc) thì coi như rỗng */
  P.isSpeech = function (t) { return /[A-Za-z0-9À-ỹ]/.test(t || ''); };

  /* Dấu đổi người nói ">>" (phụ đề YouTube) được giữ lại dưới dạng ký hiệu TURN cho bước chia câu,
     rồi P.segment / P.align sẽ bỏ nó khỏi câu cuối cùng. */
  var TURN = '¶';
  var LINE = '¦'; // xuống dòng bên trong một đoạn phụ đề (thường là ranh giới câu/dòng lời bài hát)
  P.TURN = TURN;
  P.clean = function (t) {
    t = String(t)
      .replace(/<[^>]+>/g, '')
      .replace(/\{\\[^}]*\}/g, '')
      .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'")
      .replace(/&quot;/g, '"').replace(/&gt;/g, '>').replace(/&lt;/g, '<')
      .replace(/(^|\s)>>+/g, ' ' + TURN + ' ')
      .replace(/\s*\n\s*/g, ' ' + LINE + ' ')
      .replace(/^\s*-\s+/, '');
    t = P.stripNoise(t);
    t = t.replace(new RegExp('(?:\\s*' + LINE + ')+\\s*$|^\\s*(?:' + LINE + '\\s*)+', 'g'), '');
    if (P.isSpeech(t)) return t;
    return t.indexOf(TURN) >= 0 ? TURN : '';
  };
  P.noTurn = function (t) { return String(t || '').split(TURN).join(' ').split(LINE).join(' ').replace(/\s+/g, ' ').trim(); };

  /* Làm sạch bài đã lưu trước đây: lọc ghi chú trong từng câu, bỏ câu không còn lời. Trả về true nếu có thay đổi */
  P.cleanLesson = function (lesson) {
    var before = JSON.stringify(lesson.cues);
    lesson.cues = (lesson.cues || []).map(function (c) {
      return Object.assign({}, c, { en: P.noTurn(P.clean(c.en || '')), vi: c.vi ? P.stripNoise(c.vi) : c.vi });
    }).filter(function (c) { return c.en; });
    return JSON.stringify(lesson.cues) !== before;
  };

  /* SRT / VTT */
  P.subtitles = function (text) {
    var re = /((?:\d+:)?\d{1,2}:\d{2}[.,]\d{1,3})\s*-->\s*((?:\d+:)?\d{1,2}:\d{2}[.,]\d{1,3})/;
    var raw = [], cur = null;
    text.replace(/\r/g, '').split('\n').forEach(function (line) {
      var m = line.match(re);
      if (m) { cur = { start: P.time(m[1]), end: P.time(m[2]), lines: [] }; raw.push(cur); return; }
      if (!line.trim()) { cur = null; return; }
      if (cur) { var c = P.clean(line); if (c) cur.lines.push(c); }
    });
    /* Phụ đề tự động của YouTube lặp lại dòng cũ ở cue sau: chỉ giữ dòng mới */
    var out = [], prev = [];
    raw.forEach(function (c) {
      var fresh = c.lines.filter(function (l) { return prev.indexOf(l) < 0; });
      prev = c.lines;
      var t = fresh.join(' ' + LINE + ' ').trim();
      if (!t) return;
      out.push({ start: c.start, end: c.end, text: t });
    });
    return fixEnds(out);
  };

  var A11Y_DUR = /^\d+\s*(giây|phút|giờ|seconds?|minutes?|hours?)(,?\s*(và\s*)?\d+\s*(giây|phút|giờ|seconds?|minutes?|hours?))*$/i;
  var STAMP = /^((?:\d{1,2}:)?\d{1,2}:\d{2})$/;
  var STAMP_INLINE = /^((?:\d{1,2}:)?\d{1,2}:\d{2})\s+(.+)$/;

  /* Văn bản copy từ khung "Hiện bản chép lời" (Show transcript) của YouTube */
  P.ytTranscript = function (text) {
    var out = [], cur = null;
    text.replace(/\r/g, '').split('\n').forEach(function (line) {
      line = line.trim();
      if (!line || A11Y_DUR.test(line)) return;
      var m;
      if ((m = line.match(STAMP))) { cur = { start: P.time(m[1]), text: '' }; out.push(cur); return; }
      if ((m = line.match(STAMP_INLINE))) { cur = { start: P.time(m[1]), text: P.clean(m[2]) }; out.push(cur); return; }
      if (cur) cur.text = (cur.text + ' ' + P.clean(line)).trim();
    });
    out = out.filter(function (c) { return c.text; });
    out.forEach(function (c, i) { c.end = out[i + 1] ? out[i + 1].start : c.start + 4; });
    return fixEnds(out);
  };

  P.plain = function (text) {
    return text.replace(/\r/g, '').split('\n').map(function (l) { return P.clean(l); })
      .filter(Boolean).map(function (t) { return { start: null, end: null, text: t }; });
  };

  function fixEnds(cues) {
    cues.sort(function (a, b) { return a.start - b.start; });
    cues.forEach(function (c, i) {
      var next = cues[i + 1];
      if (!(c.end > c.start)) c.end = next ? next.start : c.start + 3;
      if (next && c.end > next.start + 0.05 && next.start > c.start) c.end = next.start;
    });
    return cues;
  }

  function fromJsonRows(rows) {
    return fixEnds(rows.map(function (r) {
      var start = +r.start || 0;
      return { start: start, end: r.end != null ? +r.end : start + (+r.duration || 3), text: P.clean(r.text || r.en || '') };
    }).filter(function (c) { return c.text; }));
  }

  /* Tự nhận dạng định dạng. Trả về {kind, cues} hoặc {kind:'lesson', lesson} */
  P.auto = function (text) {
    text = String(text || '').trim();
    if (!text) return { kind: 'empty', cues: [] };
    if (/^[\[{]/.test(text)) {
      try {
        var j = JSON.parse(text);
        if (j && !Array.isArray(j) && Array.isArray(j.cues)) return { kind: 'lesson', lesson: j };
        if (j && Array.isArray(j.en)) return { kind: 'json', cues: fromJsonRows(j.en), vi: j.vi ? fromJsonRows(j.vi) : null };
        if (Array.isArray(j)) return { kind: 'json', cues: fromJsonRows(j) };
      } catch (e) { /* không phải JSON, đọc như văn bản */ }
    }
    if (/-->/.test(text)) return { kind: 'srt', cues: P.subtitles(text) };
    var stamps = text.split('\n').filter(function (l) { l = l.trim(); return STAMP.test(l) || STAMP_INLINE.test(l); }).length;
    if (stamps >= 2) return { kind: 'transcript', cues: P.ytTranscript(text) };
    return { kind: 'plain', cues: P.plain(text) };
  };

  /* ---------- Chia lại thành câu hoàn chỉnh ----------
     Phụ đề YouTube cắt theo khung hình (3–8 từ), một câu có thể nằm ở 2–3 đoạn, và một đoạn có thể chứa
     cuối câu này + đầu câu kia, hoặc lời của 2 người. Ở đây trải mọi từ ra một dòng thời gian (ước lượng
     thời điểm từng từ trong đoạn), rồi cắt lại:
       - phụ đề có dấu câu: cắt sau . ? ! (từ sau viết hoa), không cắt ở Mr. / Dr. …
       - phụ đề tự động không dấu câu: cắt ở chỗ ngừng, trước từ nối (and/but/so…) hoặc khi câu quá dài
       - luôn cắt khi đổi người nói (>>) và khi ngừng lâu. */
  var ABBR = /^(?:mr|mrs|ms|dr|prof|st|vs|etc|e\.g|i\.e|u\.s|u\.k|a\.m|p\.m|no|jr|sr)\.$/i;
  var CONJ = /^(?:and|but|so|because|then|well|okay|ok|now|anyway|actually|however|also)$/i;
  function r2(x) { return Math.round(x * 100) / 100; }

  P.segment = function (cues, opt) {
    opt = opt || {};
    var maxWords = opt.maxWords || 16;
    var withPunct = cues.filter(function (c) { return /[.!?…]/.test(c.text); }).length;
    var punctuated = cues.length > 0 && withPunct / cues.length >= 0.25;

    var words = [], turn = false;
    cues.forEach(function (c, ci) {
      var toks = c.text.split(TURN).join(' ' + TURN + ' ').split(LINE).join(' ' + LINE + ' ').split(/\s+/).filter(Boolean);
      var total = 0;
      toks.forEach(function (t) { if (t !== TURN && t !== LINE) total += t.length + 2; });
      var dur = Math.max(0.2, c.end - c.start), acc = 0, any = false;
      toks.forEach(function (t) {
        if (t === TURN) { turn = true; return; }
        if (t === LINE) { if (words.length && acc > 0) words[words.length - 1].cueEnd = true; return; }
        var w = t.length + 2;
        words.push({ w: t, ci: ci, t0: c.start + dur * acc / total, t1: c.start + dur * (acc + w) / total, turn: turn });
        acc += w; turn = false; any = true;
      });
      if (any) words[words.length - 1].cueEnd = true;
    });

    var out = [], cur = [];
    function emit(list) {
      if (!list.length) return;
      var o = { start: r2(list[0].t0), end: r2(list[list.length - 1].t1), text: list.map(function (x) { return x.w; }).join(' ') };
      if (list[0].turn) o.turn = true;
      var src = [];
      list.forEach(function (x) {
        var last = src[src.length - 1];
        if (last && last.ci === x.ci) last.n++; else src.push({ ci: x.ci, n: 1 });
      });
      o.src = src;
      out.push(o);
    }
    function flush() { emit(cur); cur = []; }
    words.forEach(function (w, k) {
      if (w.turn && cur.length) flush();
      cur.push(w);
      var nx = words[k + 1], n = cur.length, gap = nx ? nx.t0 - w.t1 : 0;
      var sentEnd = /[.!?…]["'”’)\]]*$/.test(w.w) && !ABBR.test(w.w);
      if (!nx) return;
      if (punctuated) {
        if (sentEnd && (nx.turn || /^["'“(¿]?[A-Z0-9]/.test(nx.w))) return flush();
        if ((n >= 32 && /[,;:]$/.test(w.w)) || n >= 45) return flush();
      } else {
        if (sentEnd) return flush();
        /* hết một đoạn phụ đề, đoạn sau viết hoa (không phải "I", "I'm") → câu mới (lời bài hát, phụ đề không dấu chấm) */
        if (w.cueEnd && n >= 3 && /^[A-Z](?:[a-z]|$)/.test(nx.w) && !/^I(?:'|$)/.test(nx.w)) return flush();
        if (gap > 0.7 && n >= 3) return flush();
        if (n >= 7 && w.cueEnd && CONJ.test(nx.w)) return flush();
        if (n >= 10 && CONJ.test(nx.w)) return flush();
        if (n >= maxWords) {
          /* cắt ở ranh giới đoạn phụ đề gần nhất (trong 6 từ cuối) cho tự nhiên hơn */
          for (var j = n - 1; j >= n - 6 && j > 3; j--) {
            if (cur[j].cueEnd) { var rest = cur.slice(j + 1); emit(cur.slice(0, j + 1)); cur = rest; return; }
          }
          return flush();
        }
      }
      if (gap > 2) flush();
    });
    flush();
    return out;
  };

  /* ---------- Ghép bản tiếng Việt ----------
     Bước 1 (P.pairVi): ghép bản Việt vào từng ĐOẠN GỐC tiếng Anh (trước khi chia câu):
       - mốc thời gian bản Việt dùng được → theo thời gian trùng nhau nhiều nhất;
       - không có / hỏng mốc thời gian (vd. mọi dòng đều 00:00:00,000) → theo thứ tự đoạn
         (2 file SRT dịch từng đoạn một thì số đoạn bằng nhau, khớp 1–1).
     Bước 2 (P.build): chia câu tiếng Anh, bản Việt đi theo các đoạn gốc tạo nên câu đó.
     Đoạn gốc bị cắt đôi giữa hai câu thì tách bản Việt của đoạn đó tại dấu câu và chia theo tỉ lệ. */
  function viRows(vi) {
    return (vi || []).map(function (v) { return { start: v.start, end: v.end, text: P.noTurn(v.text) }; })
      .filter(function (v) { return v.text; });
  }
  /* Mốc thời gian dùng được: phần lớn các đoạn có độ dài > 0.25s, không trùng nhau hàng loạt, và phủ được thời lượng bản Anh */
  P.timingOK = function (rows, ref) {
    if (!rows.length || rows[0].start == null) return false;
    var good = rows.filter(function (r) { return r.end - r.start >= 0.25; }).length;
    var starts = {};
    rows.forEach(function (r) { starts[Math.round(r.start * 10)] = 1; });
    var distinct = Object.keys(starts).length;
    if (good < rows.length * 0.6 || distinct < rows.length * 0.6) return false;
    if (ref && ref.length && ref[0].start != null) {
      var spanR = ref[ref.length - 1].end - ref[0].start, spanV = rows[rows.length - 1].end - rows[0].start;
      if (spanR > 5 && spanV < spanR * 0.4) return false;
    }
    return true;
  };
  function splitSentences(t) {
    return String(t).split(/(?<=[.!?…])\s+/).filter(Boolean);
  }

  P.pairVi = function (en, vi) {
    var out = en.map(function () { return ''; }), note = '', how = '';
    vi = viRows(vi);
    if (!vi.length || !en.length) return { vi: out, note: note, how: how };
    var enTimed = en[0].start != null;
    function add(i, t) { out[i] = (out[i] + ' ' + t).trim(); }
    if (enTimed && P.timingOK(vi, en)) {
      how = 'time';
      /* đoạn Việt chứa "cuối câu này. Đầu câu kia" → tách tại dấu câu, chia thời gian theo độ dài */
      var pieces = [];
      vi.forEach(function (v) {
        var parts = splitSentences(v.text);
        var total = parts.reduce(function (a, x) { return a + x.length; }, 0) || 1, acc = 0, dur = v.end - v.start;
        parts.forEach(function (x) {
          pieces.push({ start: v.start + dur * acc / total, end: v.start + dur * (acc + x.length) / total, text: x });
          acc += x.length;
        });
      });
      pieces.forEach(function (v) {
        var best = -1, bestOv = 0;
        en.forEach(function (c, i) {
          var ov = Math.min(c.end, v.end) - Math.max(c.start, v.start);
          if (ov > bestOv) { bestOv = ov; best = i; }
        });
        if (best < 0) {
          var mid = (v.start + v.end) / 2;
          best = 0;
          en.forEach(function (c, i) { if (c.start <= mid) best = i; });
        }
        add(best, v.text);
      });
    } else {
      how = 'order';
      if (vi.length === en.length) vi.forEach(function (v, i) { add(i, v.text); });
      else {
        /* số đoạn khác nhau: rải đều theo thứ tự */
        vi.forEach(function (v, i) { add(Math.min(en.length - 1, Math.floor(i * en.length / vi.length)), v.text); });
        note = 'Bản Việt có ' + vi.length + ' đoạn nhưng bản Anh có ' + en.length + ' đoạn' +
          (vi[0].start != null ? ' và mốc thời gian bản Việt không dùng được' : '') + ': đã ghép theo thứ tự, hãy kiểm tra lại.';
      }
    }
    return { vi: out, note: note, how: how };
  };

  /* Tạo danh sách câu cuối cùng {start,end,en,vi,turn}. opt.merge: chia lại thành câu hoàn chỉnh */
  P.build = function (en, vi, opt) {
    opt = opt || {};
    en = (en || []).filter(function (c) { return c.text; });
    var pair = P.pairVi(en, vi);
    var timed = en.length && en[0].start != null;
    var sents = opt.merge && timed ? P.segment(en)
      : en.map(function (c, i) {
        return { start: c.start, end: c.end, text: c.text, turn: /^\s*¶/.test(c.text) || c.turn, src: [{ ci: i, n: 1 }] };
      });
    /* đoạn gốc → các câu chứa nó (kèm số từ) */
    var parts = en.map(function () { return []; });
    sents.forEach(function (st, si) { (st.src || []).forEach(function (x) { parts[x.ci].push({ si: si, n: x.n }); }); });
    var vis = sents.map(function () { return []; });
    pair.vi.forEach(function (t, ci) {
      var ps = parts[ci];
      if (!t || !ps.length) return;
      if (ps.length === 1) { vis[ps[0].si].push(t); return; }
      var pieces = splitSentences(t);
      if (pieces.length === 1) {
        /* không tách được: giao cho câu chứa nhiều từ của đoạn này nhất */
        var best = ps.reduce(function (a, b) { return b.n > a.n ? b : a; });
        vis[best.si].push(t);
        return;
      }
      if (pieces.length === ps.length) { pieces.forEach(function (x, k) { vis[ps[k].si].push(x); }); return; }
      /* chia theo tỉ lệ: vị trí giữa của mỗi mẩu Việt rơi vào phần nào của đoạn Anh */
      var totalN = ps.reduce(function (a, x) { return a + x.n; }, 0);
      var totalC = pieces.reduce(function (a, x) { return a + x.length; }, 0) || 1, acc = 0;
      pieces.forEach(function (x) {
        var mid = (acc + x.length / 2) / totalC * totalN, run = 0, pick = ps[ps.length - 1];
        for (var k = 0; k < ps.length; k++) { run += ps[k].n; if (mid <= run) { pick = ps[k]; break; } }
        vis[pick.si].push(x);
        acc += x.length;
      });
    });
    /* Nối các mẩu Việt của cùng một câu: "vào... Nâng cao" → "vào nâng cao", "nhưng Sử dụng" → "nhưng sử dụng" */
    function joinVi(list) {
      return list.reduce(function (acc, x) {
        x = x.trim();
        if (!acc) return x;
        if (/(?:\.\.\.|…)$/.test(acc)) acc = acc.replace(/\s*(?:\.\.\.|…)$/, '');
        else if (/[.!?]["'”)]*$/.test(acc)) return acc + ' ' + x;
        if (/^[A-ZÀ-Ỹ][a-zà-ỹ]/.test(x)) x = x.charAt(0).toLowerCase() + x.slice(1);
        return acc + ' ' + x;
      }, '').replace(/\s+/g, ' ').trim();
    }
    var cues = [];
    sents.forEach(function (st, si) {
      var o = { start: st.start, end: st.end, en: P.noTurn(st.text), vi: joinVi(vis[si]) };
      if (st.turn) o.turn = true;
      if (!o.en) { if (o.vi && cues.length) cues[cues.length - 1].vi = (cues[cues.length - 1].vi + ' ' + o.vi).trim(); return; }
      cues.push(o);
    });
    return { cues: cues, note: pair.note, how: pair.how };
  };

  /* Giữ cho mã cũ: ghép bản Việt vào các câu đã có */
  P.align = function (en, vi) { return P.build(en, vi, { merge: false }); };
})(window.YTL);
