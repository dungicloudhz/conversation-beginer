/* Phân tích phụ đề: tìm từ vựng quan trọng (theo kho từ + chủ đề bài), cụm từ giao tiếp,
   mẫu ngữ pháp, và danh sách "từ nên tra thêm" (từ ít gặp không có trong kho). */
(function (Y) {
  'use strict';
  var U = Y.util;
  var A = (Y.analyzer = {});

  /* Từ rất thông dụng: không đưa vào danh sách cần học, không chọn làm chỗ trống ở mức Dễ/Vừa */
  var COMMON = new Set((
    'a an the and or but so if then than that this these those there here what which who whom whose when where why how ' +
    'i me my mine myself you your yours yourself he him his himself she her hers herself it its itself we us our ours ' +
    'they them their theirs themselves one ones someone something anyone anything everyone everything nobody nothing ' +
    'be am is are was were been being have has had having do does did doing done will would shall should can could may might must ' +
    "i'm you're he's she's it's we're they're i've you've we've they've i'll you'll he'll she'll we'll they'll i'd you'd he'd she'd we'd they'd " +
    "isn't aren't wasn't weren't don't doesn't didn't haven't hasn't hadn't won't wouldn't can't couldn't shouldn't mustn't let's that's there's what's here's who's " +
    'not no yes yeah ok okay oh ah um uh hey hi hello bye please thanks thank sorry well just very really too also only even still yet already ' +
    'of in on at to for from with without by about as into onto over under up down out off through after before around near between again ' +
    'all any some many much more most less few lot lots little other another each every both either neither such own same ' +
    'go goes going went gone get gets getting got come comes came make makes made take takes took know knows knew think thinks thought ' +
    'see sees saw seen say says said tell tells told give gives gave want wants wanted like likes liked need needs needed look looks looked ' +
    'use used find found put let keep kept feel felt try tried call called ask asked work works worked seem mean means meant ' +
    'good great nice bad big small new old long short right wrong sure fine first last next best better ' +
    'now today tonight tomorrow yesterday time times day days week year years way thing things people person man woman guy guys ' +
    'kind sort bit part place home world life back away maybe because while since until though although ever never always ' +
    'two three four five six seven eight nine ten twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million gonna wanna kinda ' +
    'morning afternoon evening night minute minutes hour hours second seconds moment monday tuesday wednesday thursday friday saturday sunday ' +
    'january february march april june july august september october november december outside inside around start started leave sound sounds ' +
    'water house room friend friends money stuff guess pretty quite almost actually something somebody everybody'
  ).split(/\s+/));
  A.COMMON = COMMON;

  /* Động từ / danh từ bất quy tắc → dạng gốc */
  var IRR = {
    went: 'go', gone: 'go', ate: 'eat', eaten: 'eat', bought: 'buy', brought: 'bring', thought: 'think', caught: 'catch',
    taught: 'teach', made: 'make', took: 'take', taken: 'take', saw: 'see', seen: 'see', came: 'come', got: 'get', gotten: 'get',
    gave: 'give', given: 'give', knew: 'know', known: 'know', felt: 'feel', left: 'leave', met: 'meet', paid: 'pay', said: 'say',
    sold: 'sell', sent: 'send', spent: 'spend', told: 'tell', found: 'find', kept: 'keep', slept: 'sleep', woke: 'wake', woken: 'wake',
    wrote: 'write', written: 'write', drove: 'drive', driven: 'drive', flew: 'fly', flown: 'fly', ran: 'run', sat: 'sit', stood: 'stand',
    began: 'begin', begun: 'begin', chose: 'choose', chosen: 'choose', forgot: 'forget', forgotten: 'forget', lost: 'lose', won: 'win',
    wore: 'wear', worn: 'wear', spoke: 'speak', spoken: 'speak', broke: 'break', broken: 'break', heard: 'hear', understood: 'understand',
    became: 'become', built: 'build', drank: 'drink', drunk: 'drink', fell: 'fall', fallen: 'fall', grew: 'grow', grown: 'grow',
    held: 'hold', led: 'lead', meant: 'mean', rode: 'ride', ridden: 'ride', rang: 'ring', shook: 'shake', showed: 'show', shown: 'show',
    sang: 'sing', sung: 'sing', swam: 'swim', threw: 'throw', thrown: 'throw', hung: 'hang', quit: 'quit',
    children: 'child', people: 'person', men: 'man', women: 'woman', feet: 'foot', teeth: 'tooth'
  };

  A.lemmas = function (word) {
    var w = U.norm(word), out = [w];
    function add(x) { if (x && x.length > 1 && out.indexOf(x) < 0) out.push(x); }
    if (IRR[w]) add(IRR[w]);
    if (/'s$/.test(w)) add(w.slice(0, -2));
    if (/ies$/.test(w)) add(w.slice(0, -3) + 'y');
    if (/(?:ches|shes|sses|xes|oes)$/.test(w)) add(w.slice(0, -2));
    if (/s$/.test(w) && !/ss$/.test(w)) add(w.slice(0, -1));
    if (/ied$/.test(w)) add(w.slice(0, -3) + 'y');
    if (/ed$/.test(w)) { add(w.slice(0, -2)); add(w.slice(0, -1)); if (/(.)\1ed$/.test(w)) add(w.slice(0, -3)); }
    if (/ing$/.test(w) && w.length > 5) {
      var b = w.slice(0, -3);
      add(b); add(b + 'e');
      if (/(.)\1$/.test(b)) add(b.slice(0, -1));
    }
    if (/ly$/.test(w) && w.length > 5) add(w.slice(0, -2));
    if (/ie(?:r|st)$/.test(w)) add(w.replace(/ie(?:r|st)$/, 'y'));
    if (/(?:er|est)$/.test(w) && w.length > 4) { var c = w.replace(/(?:er|est)$/, ''); add(c); add(c + 'e'); }
    return out;
  };

  var index = null, multi = null;
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  /* Gộp kho từ của thư mục A1 (data/a1-vocab.js, tự sinh bởi tools/build-a1-data.js):
     từ đã có trong kho → bổ sung phiên âm, câu ví dụ, bài A1; từ mới → thêm vào kho. */
  function mergeA1() {
    var V = Y.A1_VOCAB;
    if (!V || Y.VOCAB.a1Merged) return;
    Y.VOCAB.a1Merged = true;
    Y.VOCAB.a1Pages = V.pages;
    var byW = new Map();
    Y.VOCAB.words.forEach(function (e) { byW.set(e.w.toLowerCase(), e); });
    Y.VOCAB.phrases.forEach(function (e) { byW.set(e.w.toLowerCase(), e); });
    function fill(cur, o) {
      ['ipa', 'pos', 'a1ex'].forEach(function (k) { if (!cur[k] && o[k]) cur[k] = o[k]; });
      if (cur.a1 == null && o.a1 >= 0) cur.a1 = o.a1;
    }
    V.words.forEach(function (r) {
      var o = { w: r[0], vi: r[1], pos: r[2], ipa: r[3], topic: r[4], a1: r[5] >= 0 ? r[5] : null, a1ex: r[6], adv: !!r[7] };
      var cur = byW.get(o.w.toLowerCase());
      if (cur) fill(cur, o); else { Y.VOCAB.words.push(o); byW.set(o.w.toLowerCase(), o); }
    });
    V.phrases.forEach(function (r) {
      var o = { w: r[0], vi: r[1], topic: r[2], a1: r[3] >= 0 ? r[3] : null, re: r[4], pos: r[6] || 'cụm', adv: !!r[5] };
      var cur = byW.get(o.w.toLowerCase());
      if (cur) fill(cur, o); else { Y.VOCAB.phrases.push(o); byW.set(o.w.toLowerCase(), o); }
    });
  }
  A.a1Page = function (i) {
    var P = Y.VOCAB.a1Pages || (Y.A1_VOCAB && Y.A1_VOCAB.pages);
    return P && i != null && P[i] ? { href: '../A1/' + P[i][0], name: P[i][1] } : null;
  };

  function build() {
    mergeA1();
    index = new Map();
    multi = [];
    Y.VOCAB.words.forEach(function (e) {
      if (/\s/.test(e.w)) multi.push(Object.assign({}, e, { rx: new RegExp('\\b' + escRe(e.w).replace(/\s+/g, '\\s+') + 's?\\b', 'i') }));
      else if (!index.has(e.w.toLowerCase())) index.set(e.w.toLowerCase(), e);
    });
    Y.VOCAB.phrases.forEach(function (p) {
      var src = p.re || escRe(p.w).replace(/\s+/g, '\\s+');
      multi.push(Object.assign({}, p, { rx: new RegExp("(?:^|[^A-Za-z'])(?:" + src + ")(?![A-Za-z])", 'i') }));
    });
    /* cụm dài trước: "let's keep in touch" được nhận trước, "keep in touch" nằm trong nó sẽ không bị tính thêm */
    multi.sort(function (a, b) { return b.w.split(/\s+/).length - a.w.split(/\s+/).length || b.w.length - a.w.length; });
  }

  A.lookup = function (word) {
    if (!index) build();
    var ls = A.lemmas(word);
    for (var i = 0; i < ls.length; i++) {
      var e = index.get(ls[i]);
      if (e) return Object.assign({ lemma: ls[i] }, e);
    }
    return null;
  };
  A.isCommon = function (word) {
    return A.lemmas(word).some(function (l) { return COMMON.has(l); });
  };

  A.analyze = function (lesson) {
    if (!index) build();
    var cues = lesson.cues, map = new Map(), freq = new Map(), inPhrase = new Set();
    function entry(key, base, src) {
      if (!map.has(key)) map.set(key, Object.assign({}, base, { src: src, cues: [], count: 0 }));
      return map.get(key);
    }
    function hit(e, i, form) {
      e.count++;
      if (e.cues.indexOf(i) < 0) e.cues.push(i);
      if (!e.form && form) e.form = form;
    }

    /* Từ do người soạn bài ghi sẵn */
    var manualSingle = new Map(), manualMulti = [];
    (lesson.vocab || []).forEach(function (v) {
      var e = entry('m:' + v.w.toLowerCase(), v, 'lesson');
      if (/\s/.test(v.w)) {
        /* Cụm của bài: từ đầu được chia (looking forward to), cho phép chen "a bit/a little" (running a bit late) */
        var parts = v.w.split(/\s+/).map(escRe);
        parts[0] = parts[0] + '(?:s|es|ed|d|ing)?';
        manualMulti.push({ e: e, rx: new RegExp('\\b' + parts.join('\\s+(?:a bit\\s+|a little\\s+)?') + '\\b', 'i') });
      }
      else manualSingle.set(v.w.toLowerCase(), e);
    });

    cues.forEach(function (c, i) {
      var text = String(c.en || '').replace(/[’‘]/g, "'");
      /* Cụm từ trước: cụm của bài, rồi cụm trong kho (bỏ cụm nằm gọn trong cụm đã tìm thấy).
         Từ đơn nằm trong một cụm thì không tính riêng (tránh "course" trong "of course"). */
      var spans = [];
      function inSpan(a, b) { return spans.some(function (s) { return a >= s[0] && b <= s[1]; }); }
      manualMulti.forEach(function (m) {
        var x = m.rx.exec(text);
        if (!x) return;
        spans.push([x.index, x.index + x[0].length]);
        hit(m.e, i, x[0]);
      });
      multi.forEach(function (p) {
        var x = p.rx.exec(text);
        if (!x) return;
        var lead = x[0].match(/^[^A-Za-z']*/)[0].length, a = x.index + lead, b = x.index + x[0].length;
        if (inSpan(a, b)) return;
        spans.push([a, b]);
        var e = map.get('m:' + p.w.toLowerCase()) || entry('p:' + p.w.toLowerCase(), p, (p.pos === 'cụm' || p.pos === 'mẫu câu') ? 'phrase' : 'bank');
        hit(e, i, x[0].slice(lead));
        p.w.toLowerCase().split(/\s+/).forEach(function (pw) { inPhrase.add(pw); });
      });
      var re = /[A-Za-z0-9]+(?:['\-][A-Za-z0-9]+)*/g, m;
      while ((m = re.exec(text))) {
        var w = m[0], n = U.norm(w);
        if (!n || /^\d+$/.test(n)) continue;
        freq.set(n, (freq.get(n) || 0) + 1);
        var ls = A.lemmas(n), e = null;
        for (var k = 0; k < ls.length && !e; k++) e = manualSingle.get(ls[k]) || null;
        if (!e && !inSpan(m.index, m.index + w.length)) {
          var b = A.lookup(n);
          if (b) e = map.get('m:' + b.w.toLowerCase()) || entry('b:' + b.w.toLowerCase(), b, 'bank');
        }
        if (e) hit(e, i, w);
      }
    });

    var topic = lesson.topic;
    var vocab = Array.from(map.values()).filter(function (e) { return e.src === 'lesson' || e.count > 0; });
    vocab.forEach(function (e) {
      e.rank = (e.src === 'lesson' ? 1000 : 0) + (e.topic === topic ? 60 : 0) + (e.src === 'phrase' ? 25 : 0) +
        (e.topic === 'general' ? -10 : 0) + Math.min(e.count, 5) * 3 + (e.w.length > 6 ? 4 : 0) +
        (e.a1 != null && !e.adv ? 6 : 0) + (/\s/.test(e.w) && e.src !== 'phrase' ? 8 : 0);
    });
    vocab.sort(function (a, b) { return b.rank - a.rank; });

    var known = new Set();
    vocab.forEach(function (e) {
      e.w.toLowerCase().split(/\s+/).forEach(function (part) { A.lemmas(part).forEach(function (l) { known.add(l); }); });
    });
    inPhrase.forEach(function (pw) { known.add(pw); });
    var rare = [];
    freq.forEach(function (n, w) {
      if (w.length < 5 || !/^[a-z]+$/.test(w) || A.isCommon(w)) return;
      if (A.lemmas(w).some(function (l) { return known.has(l); })) return;
      rare.push({ w: w, n: n });
    });
    rare.sort(function (a, b) { return b.n - a.n || b.w.length - a.w.length; });

    /* Ngữ pháp */
    var grammar = [];
    (lesson.grammar || []).forEach(function (g) {
      var rx = g.re ? new RegExp(g.re, 'i') : null;
      grammar.push({ p: { id: 'lesson-' + grammar.length, name: g.t, form: g.form || '', note: g.note || '', ex: g.ex || [], custom: true }, hits: findHits(rx, g.cues) });
    });
    Y.GRAMMAR.forEach(function (p) {
      var hits = findHits(p.re);
      if (hits.length) grammar.push({ p: p, hits: hits, a1: (Y.A1_GRAMMAR || {})[p.id] || null });
    });
    function findHits(rx, idxs) {
      var hits = [];
      cues.forEach(function (c, i) {
        if (idxs && idxs.indexOf(i) < 0) return;
        if (!rx) { hits.push({ i: i }); return; }
        var t = String(c.en || '').replace(/[’‘]/g, "'"), m = t.match(rx);
        if (m) {
          var lead = m[0].match(/^[^A-Za-z']*/)[0].length;
          hits.push({ i: i, at: m.index + lead, len: m[0].length - lead });
        }
      });
      return hits;
    }

    /* Danh sách từ của cả bài (cho gợi ý khi gõ chính tả), xếp theo tần suất */
    var wordList = Array.from(freq.entries()).sort(function (a, b) { return b[1] - a[1]; }).map(function (x) { return x[0]; });

    return { vocab: vocab, rare: rare.slice(0, 40), grammar: grammar, wordList: wordList, freq: freq };
  };
})(window.YTL);
