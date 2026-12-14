/* Kho bài học (bài demo + bài tự nhập trong localStorage), tiến độ, và điều hướng theo #hash. */
(function (Y) {
  'use strict';
  var U = Y.util;

  var S = (Y.store = {
    builtins: function () { return (Y.LESSONS || []).map(function (l) { return Object.assign({}, l, { builtin: true }); }); },
    users: function () { return U.load('lessons', []); },
    all: function () { return S.users().concat(S.builtins()); },
    get: function (id) { return S.all().find(function (l) { return l.id === id; }); },
    saveUser: function (lesson) {
      var ls = S.users(), clean = Object.assign({}, lesson);
      delete clean.builtin;
      var i = ls.findIndex(function (l) { return l.id === lesson.id; });
      if (i >= 0) ls[i] = clean; else ls.unshift(clean);
      U.save('lessons', ls);
    },
    remove: function (id) {
      U.save('lessons', S.users().filter(function (l) { return l.id !== id; }));
      U.drop('prog:' + id);
    },
    /* ---------- Nhóm bài học (lesson.group). Bài demo luôn ở nhóm "Bài demo". ---------- */
    DEMO: 'Bài demo',
    groupOf: function (l) { return l.builtin ? S.DEMO : (l.group || ''); },
    /* Danh sách nhóm: theo thứ tự đã lưu (kể cả nhóm chưa có bài), thêm nhóm mới thấy trong bài */
    groups: function () {
      var saved = U.load('groups', []), out = saved.slice();
      S.users().forEach(function (l) { if (l.group && out.indexOf(l.group) < 0) out.push(l.group); });
      return out;
    },
    addGroup: function (name) {
      name = String(name || '').trim().slice(0, 60);
      if (!name || name === S.DEMO) return '';
      var g = S.groups();
      if (g.indexOf(name) < 0) { g.push(name); U.save('groups', g); }
      return name;
    },
    /* Chuyển nhiều bài vào một nhóm ('' = bỏ khỏi nhóm) */
    setGroup: function (ids, name) {
      if (name) S.addGroup(name);
      var ls = S.users();
      ls.forEach(function (l) { if (ids.indexOf(l.id) >= 0) { if (name) l.group = name; else delete l.group; } });
      U.save('lessons', ls);
    },
    renameGroup: function (from, to) {
      to = String(to || '').trim().slice(0, 60);
      if (!to || to === from || to === S.DEMO) return false;
      var ls = S.users();
      ls.forEach(function (l) { if (l.group === from) l.group = to; });
      U.save('lessons', ls);
      var g = S.groups().map(function (x) { return x === from ? to : x; });
      U.save('groups', g.filter(function (x, i) { return g.indexOf(x) === i; }));
      return true;
    },
    removeGroup: function (name) {
      var ls = S.users();
      ls.forEach(function (l) { if (l.group === name) delete l.group; });
      U.save('lessons', ls);
      U.save('groups', S.groups().filter(function (x) { return x !== name; }));
    },
    /* Tiến độ tóm tắt của một bài (0..1): chính tả ≥90%, điền từ 100%, shadowing ≥80% */
    summary: function (l) {
      var p = S.prog(l.id), n = (l.cues && l.cues.length) || 1;
      function cnt(o, min) { return Object.keys(o || {}).filter(function (k) { return o[k] >= min; }).length; }
      var d = cnt(p.dict, 90) / n, c = cnt(p.cloze, 100) / n, s = cnt(p.shadow, 80) / n;
      return { d: d, c: c, s: s, avg: (d + c + s) / 3, started: Object.keys(p.dict || {}).length + Object.keys(p.cloze || {}).length + Object.keys(p.shadow || {}).length > 0 };
    },
    prog: function (id) { return U.load('prog:' + id, { dict: {}, cloze: {}, shadow: {}, last: 0 }); },
    saveProg: function (id, p) { U.save('prog:' + id, p); }
  });

  var current = null;
  function route() {
    if (current && current.destroy) current.destroy();
    current = null;
    Y.wordPop.hide();
    if (window.speechSynthesis) speechSynthesis.cancel();
    var app = U.$('#app');
    var parts = location.hash.replace(/^#\/?/, '').split('/');
    var page = parts[0], arg = parts[1] ? decodeURIComponent(parts[1]) : '';
    window.scrollTo(0, 0);
    document.body.dataset.page = page || 'home';
    U.$$('.topnav a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#/' + page); });

    if (page === 'lesson') {
      var l = S.get(arg);
      if (!l) { app.innerHTML = '<div class="wrap"><p class="empty">Không tìm thấy bài học. <a href="#/">Về thư viện</a></p></div>'; return; }
      if (!l.builtin && Y.parse.cleanLesson(l)) {
        S.saveUser(l);
        U.toast('Đã lọc bỏ các ghi chú [Music], [singing]… khỏi phụ đề');
      }
      document.title = l.title + ' · Luyện nghe YouTube';
      current = Y.openLesson(app, l);
      return;
    }
    document.title = 'Luyện nghe giao tiếp qua YouTube';
    if (page === 'import') current = Y.views.import(app);
    else if (page === 'notebook') current = Y.views.notebook(app);
    else current = Y.views.library(app);
  }
  /* Nạp dữ liệu từ thư mục user-data (nếu có server) trước khi vẽ trang */
  Y.sync.init().then(function () {
    window.addEventListener('hashchange', route);
    route();
    if (Y.sync.restored) U.toast('💾 Đã nạp ' + Y.sync.restored + ' bài từ thư mục ' + Y.sync.dir, 4000);
  });
})(window.YTL);
