#!/usr/bin/env node
/* Tạo kho từ vựng + ngữ pháp cho YouTube Listening từ dữ liệu của thư mục A1.
   Chạy lại mỗi khi dữ liệu A1 thay đổi:
       node youtube-listening/tools/build-a1-data.js
   Đọc:  A1/cheatsheet-data/*.js   (từ vựng + nghĩa theo từng bài)
         A1/extra-data/*.js        (phiên âm IPA + loại từ)
         A1/vocab-data/master-vocabulary.js, advanced-vocabulary.js, master-cheat-sheet-ipa.js
         A1/grammar-data/*.js      (công thức, lỗi hay gặp, mẹo của từng mục ngữ pháp)
   Ghi:  youtube-listening/data/a1-vocab.js, youtube-listening/data/a1-grammar.js */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');

const ROOT = path.resolve(__dirname, '..', '..');
const A1 = path.join(ROOT, 'A1');
const OUT = path.join(ROOT, 'youtube-listening', 'data');

function load(file, key) {
  const c = { window: {} };
  c.window = c;
  vm.createContext(c);
  vm.runInContext(fs.readFileSync(file, 'utf8'), c, { filename: file });
  return c[key];
}

/* Từ quá thông dụng (lấy từ analyzer.js) → không đưa vào kho từ cần học */
const app = { window: {}, localStorage: { getItem() { return null; }, setItem() {}, removeItem() {} }, document: {}, console };
app.window = app;
vm.createContext(app);
for (const f of ['js/util.js', 'js/analyzer.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, 'youtube-listening', f), 'utf8'), app);
const isCommon = (w) => app.YTL.analyzer.isCommon(w);

/* Bài A1 → chủ đề của YouTube Listening */
const TOPIC = {
  'Food-and-Drinks': 'food', 'drinking': 'food', 'restaurant-cafe': 'food', 'at-a-restaurant': 'food',
  'Shopping': 'shopping', 'Clothes': 'shopping',
  'Travel': 'travel', 'Transportation': 'travel', 'At-the-Hotel': 'travel', 'ask-for-directions': 'travel', 'Asking-for-Directions-v2': 'travel',
  'At-Work': 'work', 'accupation': 'work', 'conversation-phone': 'work',
  'School-and-Study': 'study',
  'Health-and-Doctor': 'health',
  'Feelings-and-Emotions': 'feelings', 'Making-Friends': 'feelings', 'Meeting-New-People': 'feelings', 'family-english-beginner': 'feelings',
  'Movies': 'leisure', 'Music': 'leisure', 'Sports': 'leisure', 'Likes-and-Hobbies': 'leisure', 'Weekend-Activities': 'leisure',
  'Birthdays-and-Holidays': 'leisure', 'Invitations': 'leisure',
  'daily-routine': 'daily', 'At-Home': 'daily', 'House-and-Furniture': 'daily', 'Time-and-Date': 'daily', 'Plans-for-Tomorrow': 'daily',
  'Weather': 'nature',
  'english-communication-toolkit': 'general', 'Asking-for-Help': 'general', 'thank-you-sorry': 'general', 'introduce-yourself-beginer': 'general'
};
const POS = {
  'danh từ': 'n', 'động từ': 'v', 'tính từ': 'adj', 'trạng từ': 'adv', 'giới từ': 'prep', 'cụm danh từ': 'cụm n', 'cụm động từ': 'cụm v',
  'cụm tính từ': 'cụm adj', 'cụm trạng từ': 'cụm adv', 'cụm giới từ': 'cụm prep', 'cụm từ': 'cụm', 'thành ngữ': 'thành ngữ', 'câu': 'câu'
};

/* ---------- Danh sách bài A1 (trang + tên) ---------- */
const pages = [], pageIdx = {}, titled = {};
/* base: tên file bài A1 (không đuôi). Trang tổng hợp có thể ghi "a.html · b.html" → lấy bài đầu tiên */
function page(base, title) {
  base = String(base || '').split(/\s*·\s*/)[0].replace(/\.html$/, '').replace(/#.*$/, '');
  if (!base) return null;
  if (pageIdx[base] == null) { pageIdx[base] = pages.length; pages.push([base + '.html', title || base.replace(/-/g, ' ')]); }
  else if (title && !titled[base]) pages[pageIdx[base]][1] = title;
  if (title) titled[base] = true;
  return pageIdx[base];
}
const baseOf = (f) => String(f || '').split(/\s*·\s*/)[0].replace(/\.html$/, '');

/* ---------- Làm sạch "từ" ---------- */
const clean = (s) => String(s || '').replace(/[’‘]/g, "'").replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
/* "pharmacy / drugstore" → 2 mục; bỏ mục có chỗ trống (…, ___), dấu +, hoặc quá dài */
function variants(raw, maxWords) {
  const out = [];
  clean(raw).split(/\s+\/\s+|\s*;\s*/).forEach((v) => {
    v = v.replace(/^(?:to|a|an|the)\s+(?=\w)/i, (m) => (/^to\s/i.test(m) ? '' : m)) // "to cook" → "cook"
      .replace(/[.!?,]+$/, '').trim();
    if (!v || /…|\.\.\.|_|\+|=|\d/.test(v)) return;
    if (!/^[A-Za-z][A-Za-z' ,.!?-]*$/.test(v)) return;
    /* có tên riêng (Linh, Hanoi, Vietnam…) → câu ví dụ cụ thể, không phải cụm dùng chung */
    if (v.split(/\s+/).slice(1).some((t) => /^[A-Z]/.test(t) && !/^I(?:'m|'d|'ve|'ll)?[,.!?]?$/.test(t))) return;
    /* "a sore throat" → "sore throat" (giữ "a lot of", "the same as"…) */
    v = v.replace(/^(?:a|an|the)\s+(?!(?:lot|few|little|bit|same|other|way|end|most|best|first|last|next)\b)(?=\S+\s+\S)/i, '');
    if (v.split(/\s+/).length > maxWords) return;
    if (!/^I\b/.test(v) && !/^[A-Z]{2,}/.test(v)) v = v.charAt(0).toLowerCase() + v.slice(1);
    out.push(v);
  });
  return out;
}
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/* regex cho cụm: bỏ qua dấu câu giữa các từ; chấp nhận cả dạng rút gọn và đầy đủ (I am ↔ I'm, did not ↔ didn't);
   cụm bắt đầu bằng động từ thì cho chia động từ đầu (look → looks/looked/looking) */
const CONTRACT = [
  ['I am', "I'm"], ['you are', "you're"], ['we are', "we're"], ['they are', "they're"], ['he is', "he's"], ['she is', "she's"],
  ['it is', "it's"], ['that is', "that's"], ['there is', "there's"], ['what is', "what's"], ['where is', "where's"], ['how is', "how's"],
  ['who is', "who's"], ['here is', "here's"], ['let us', "let's"],
  ['I will', "I'll"], ['you will', "you'll"], ['we will', "we'll"], ['it will', "it'll"], ['I would', "I'd"], ['you would', "you'd"], ['we would', "we'd"],
  ['I have', "I've"], ['you have', "you've"], ['we have', "we've"], ['they have', "they've"],
  ['do not', "don't"], ['does not', "doesn't"], ['did not', "didn't"], ['is not', "isn't"], ['are not', "aren't"], ['was not', "wasn't"],
  ['were not', "weren't"], ['have not', "haven't"], ['has not', "hasn't"], ['will not', "won't"], ['would not', "wouldn't"],
  ['cannot', "can't"], ['can not', "can't"], ['could not', "couldn't"], ['should not', "shouldn't"]
];
const NO_INFLECT = /^(?:I|you|we|they|he|she|it|my|your|our|their|his|her|its|the|a|an|this|that|these|those|what|how|why|when|where|who|which|is|are|am|was|were|do|does|did|can|could|will|would|should|shall|may|might|must|have|has|had|not|no|yes|so|very|too|more|most|good|nice|great|please|thank|thanks|sorry|excuse|see|here|there|let|let's|all|any|some|just|really|of|in|on|at|for|to|with|by|from|about|and|but|or|if|one|me|us|them|him)$/i;
function phraseRe(w) {
  const toks = w.replace(/[.!?,]/g, ' ').trim().split(/\s+/);
  const out = [];
  for (let i = 0; i < toks.length; i++) {
    let done = false;
    for (const [full, short] of CONTRACT) {
      const fp = full.split(' ');
      if (toks.slice(i, i + fp.length).join(' ').toLowerCase() === full.toLowerCase() ||
          (fp.length === 1 && toks[i].toLowerCase() === full.toLowerCase())) {
        out.push('(?:' + escRe(short) + '|' + fp.map(escRe).join('\\s+') + ')'); i += fp.length - 1; done = true; break;
      }
      if (toks[i].replace(/[’]/g, "'").toLowerCase() === short.toLowerCase()) {
        out.push('(?:' + escRe(short) + '|' + fp.map(escRe).join('\\s+') + ')'); done = true; break;
      }
    }
    if (done) continue;
    let t = escRe(toks[i]);
    if (i === 0 && toks.length > 1 && /^[a-z]+$/i.test(toks[i]) && toks[i].length > 2 && !NO_INFLECT.test(toks[i])) t += '(?:s|es|ed|d|ing)?';
    out.push(t);
  }
  return out.join("[\\s,.!?]+");
}
const words = new Map();   // khóa: chữ thường → {w, vi, pos, ipa, topic, p, ex}
const phrases = new Map();
function addWord(w, vi, o) {
  const k = w.toLowerCase();
  if (!/\s/.test(w) && (isCommon(k) || k.length < 3)) return;
  const cur = words.get(k);
  if (cur) {
    for (const f of ['vi', 'pos', 'ipa', 'ex', 'exVi']) if (!cur[f] && o[f]) cur[f] = o[f];
    if (!cur.vi && vi) cur.vi = vi;
    return;
  }
  words.set(k, Object.assign({ w, vi: clean(vi) }, o));
}
function addPhrase(w, vi, o) {
  const k = w.toLowerCase().replace(/[.!?,]/g, '');
  if (phrases.has(k) || words.has(w.toLowerCase())) return;
  phrases.set(k, Object.assign({ w, vi: clean(vi) }, o));
}

/* IPA */
const IPA = load(path.join(A1, 'vocab-data/master-cheat-sheet-ipa.js'), 'A1_IPA') || {};
const ipaWord = IPA.word || {}, ipaPhrase = IPA.phrase || {};

/* 1) Cheat sheet từng bài: vocab [từ, nghĩa] + extra-data {từ: [ipa, loại từ]} */
const cheatFiles = fs.readdirSync(path.join(A1, 'cheatsheet-data')).filter((f) => f.endsWith('.js'));
for (const f of cheatFiles) {
  const base = f.replace(/\.js$/, '');
  const src = fs.readFileSync(path.join(A1, 'cheatsheet-data', f), 'utf8');
  const title = (src.match(/Cheat sheet:\s*([^.(*]+?)\s*(?:\(|\.|\*)/) || [])[1];
  const p = page(base, title);
  const topic = TOPIC[base] || 'general';
  const C = load(path.join(A1, 'cheatsheet-data', f), 'A1_CHEAT') || {};
  let E = {};
  try { E = (load(path.join(A1, 'extra-data', f), 'A1_EXTRA') || {}).vocab || {}; } catch (e) { /* không có extra-data */ }
  (C.vocab || []).forEach((row) => {
    const ex = E[row[0]] || [];
    variants(row[0], 4).forEach((w) => addWord(w, row[1], { pos: POS[ex[1]] || ex[1] || '', ipa: ex[0] || ipaWord[w.toLowerCase()] || ipaPhrase[w] || '', topic, p }));
  });
  /* Mẫu câu ngắn của bài (≤ 5 từ) → cụm giao tiếp */
  (C.phrases || []).forEach((g) => (g.rows || []).forEach((r) => {
    variants(r[0], 5).forEach((w) => { if (w.split(/\s+/).length >= 2) addPhrase(w, r[1], { topic, p }); });
  }));
}

/* 2) Từ vựng nâng cao: bảng [từ/cụm, nghĩa, ví dụ] + cụm giao tiếp / thành ngữ */
const ADV = load(path.join(A1, 'vocab-data/advanced-vocabulary.js'), 'A1_ADV_VOCAB');
ADV.topics.forEach((t) => {
  const base = baseOf(t.f);
  const p = base ? page(base, t.n) : null;
  const topic = TOPIC[base] || 'general';
  t.sub.forEach((s) => {
    if (s.k === 'table' && s.h && s.h[0] === 'Từ / cụm') {
      s.r.forEach((r) => variants(r[0], 4).forEach((w) =>
        addWord(w, r[1], { ex: clean(r[2]), topic, p, pos: /\s/.test(w) ? 'cụm' : '', ipa: ipaWord[w.toLowerCase()] || '', lvl: 'adv' })));
    } else if (s.k === 'phr') {
      s.r.forEach((r) => variants(r[0], 6).forEach((w) => { if (w.split(/\s+/).length >= 2) addPhrase(w, r[1], { topic, p, lvl: 'adv' }); }));
    }
  });
});

/* 3) Master vocabulary: mục từ (v) */
const MASTER = load(path.join(A1, 'vocab-data/master-vocabulary.js'), 'A1_MASTER_VOCAB');
MASTER.topics.forEach((t) => {
  const base = baseOf(t.f);
  const p = base ? page(base, t.n) : null;
  const topic = TOPIC[base] || 'general';
  t.blocks.forEach((b) => (b.items || []).forEach((it) => {
    const ex = (MASTER.notes && MASTER.notes[it.id] && MASTER.notes[it.id].e) || '';
    if (b.k === 'v') variants(it.w, 4).forEach((w) => addWord(w, it.vi, { topic, p, ex: clean(ex), ipa: ipaWord[w.toLowerCase()] || ipaPhrase[w] || '' }));
    if (b.k === 'p') variants(it.w, 5).forEach((w) => { if (w.split(/\s+/).length >= 2) addPhrase(w, it.vi, { topic, p }); });
  }));
});

/* Cụm có dạng chữ giống một mục từ nhiều chữ → giữ một bản */
for (const k of phrases.keys()) if (words.has(k)) phrases.delete(k);

/* ---------- Ngữ pháp: mỗi mẫu tự nhận diện ↔ một mục trong bài ngữ pháp A1 ---------- */
const GMAP = {
  'present-simple': ['Grammar-Present-Tenses', 0], 'frequency': ['Grammar-Present-Tenses', 2],
  'present-continuous': ['Grammar-Present-Tenses', 1], 'stative': ['Grammar-Present-Tenses', 3],
  'past-simple': ['Grammar-Past-Simple', 2], 'was-were': ['Grammar-Past-Simple', 0],
  'past-continuous': ['Grammar-Past-Stories', 0], 'when-while': ['Grammar-Past-Stories', 1], 'used-to': ['Grammar-Past-Stories', 3],
  'story-linkers': ['Grammar-Past-Stories', 4],
  'present-perfect': ['Grammar-Present-Perfect', 1], 'just-already-yet': ['Grammar-Present-Perfect', 2], 'for-since': ['Grammar-Present-Perfect', 3],
  'going-to': ['Grammar-Future', 1], 'will': ['Grammar-Future', 0], 'future-arrangements': ['Grammar-Future', 2], 'might-may': ['Grammar-Future', 3],
  'can-could': ['Grammar-Modals', 0], 'would-like': ['Grammar-Modals', 1], 'advice-obligation': ['Grammar-Modals', 2], 'suggestions': ['Grammar-Modals', 4],
  'zero-conditional': ['Grammar-Conditionals', 0], 'first-conditional': ['Grammar-Conditionals', 1], 'second-conditional': ['Grammar-Conditionals', 2],
  'comparative': ['Grammar-Comparisons', 0], 'superlative': ['Grammar-Comparisons', 4], 'as-as': ['Grammar-Adverbs', 4], 'adverb-ly': ['Grammar-Adverbs', 0],
  'wh-questions': ['Grammar-Questions', 1], 'how-adj': ['Grammar-Questions', 2], 'yes-no': ['Grammar-Questions', 0], 'tag-questions': ['Grammar-Questions', 4],
  'there-is': ['Grammar-Quantifiers', 0], 'some-any': ['Grammar-Quantifiers', 0], 'much-many': ['Grammar-Quantifiers', 2], 'few-little': ['Grammar-Quantifiers', 3],
  'too-enough': ['Grammar-Quantifiers', 4],
  'verb-to': ['Grammar-Verb-Patterns', 0], 'verb-ing': ['Grammar-Verb-Patterns', 1], 'prep-ing': ['Grammar-Verb-Patterns', 3],
  'relative': ['Grammar-Relative-Reported', 0], 'reported': ['Grammar-Relative-Reported', 3],
  'prep-time': ['Grammar-Prepositions', 0], 'prep-duration': ['Grammar-Prepositions', 1], 'prep-place': ['Grammar-Prepositions', 2],
  'reflexive': ['Grammar-Pronouns', 2], 'possessive': ['Grammar-Pronouns', 1], 'articles': ['Grammar-Articles', 0]
};
const strip = (s) => String(s || '').trim();
const grammar = {}, gpages = {};
for (const [id, [file, si]] of Object.entries(GMAP)) {
  const fp = path.join(A1, 'grammar-data', file + '.js');
  if (!fs.existsSync(fp)) continue;
  const G = load(fp, 'A1_GRAMMAR');
  const s = G.sections[si];
  if (!s) continue;
  gpages[file] = [G.icon || '📘', G.short || file];
  grammar[id] = {
    file: file + '.html', anchor: 's' + (si + 1), lesson: G.short || '', icon: G.icon || '📘',
    title: strip(s.title), nav: strip(s.nav),
    formulas: (s.formulas || []).slice(0, 4).map((f) => [strip(f.f), strip(f.mean), strip(f.use)]),
    mistakes: (s.mistakes || []).slice(0, 3).map((m) => [strip(m[0]), strip(m[1]), strip(m[2])]),
    tip: strip(s.tip)
  };
}

/* ---------- Ghi file ---------- */
const head = (what) => '/* TỰ SINH bởi tools/build-a1-data.js từ dữ liệu thư mục A1: ' + what + '.\n' +
  '   Đừng sửa tay: sửa dữ liệu A1 rồi chạy lại  node youtube-listening/tools/build-a1-data.js */\n';
const W = [...words.values()].map((x) => [x.w, x.vi, x.pos || '', x.ipa || '', x.topic, x.p == null ? -1 : x.p, x.ex || '', x.lvl === 'adv' ? 1 : 0]);
const PH = [...phrases.values()].map((x) => [x.w, x.vi, x.topic, x.p == null ? -1 : x.p, phraseRe(x.w), x.lvl === 'adv' ? 1 : 0,
  x.w.split(/\s+/).length >= 4 ? 'mẫu câu' : 'cụm']);
W.sort((a, b) => a[0].localeCompare(b[0]));
PH.sort((a, b) => a[0].localeCompare(b[0]));

fs.writeFileSync(path.join(OUT, 'a1-vocab.js'), head('từ vựng (' + W.length + ' từ, ' + PH.length + ' cụm, ' + pages.length + ' bài)') +
`window.YTL = window.YTL || {};
window.YTL.A1_VOCAB = {
  /* [trang A1, tên bài] */
  pages: ${JSON.stringify(pages)},
  /* [từ, nghĩa, loại từ, IPA, chủ đề, số thứ tự bài, câu ví dụ, nâng cao?] */
  words: [
${W.map((r) => '    ' + JSON.stringify(r)).join(',\n')}
  ],
  /* [cụm, nghĩa, chủ đề, số thứ tự bài, regex, nâng cao?, loại] */
  phrases: [
${PH.map((r) => '    ' + JSON.stringify(r)).join(',\n')}
  ]
};
`);

fs.writeFileSync(path.join(OUT, 'a1-grammar.js'), head('ngữ pháp (' + Object.keys(grammar).length + ' mục)') +
`window.YTL = window.YTL || {};
/* id mẫu ngữ pháp → mục tương ứng trong bài ngữ pháp A1: công thức [công thức, nghĩa, khi nào dùng], lỗi hay gặp [sai, đúng, vì sao], mẹo */
window.YTL.A1_GRAMMAR = ${JSON.stringify(grammar, null, 1)};
`);

console.log('a1-vocab.js:', W.length, 'từ,', PH.length, 'cụm, từ', pages.length, 'bài A1');
console.log('a1-grammar.js:', Object.keys(grammar).length, 'mục ngữ pháp');
