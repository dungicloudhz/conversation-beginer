/* Lưu song song: localStorage (nhanh, dùng ngay) + thư mục youtube-listening/user-data/ qua server (bền, dùng lại được).
   - Khởi động: đọc thư mục; bài học / tiến độ / cài đặt nào localStorage chưa có thì lấy từ file,
     sổ từ thì gộp thêm những từ còn thiếu. Dữ liệu chỉ có trong trình duyệt được ghi xuống thư mục.
   - Mỗi lần U.save()/U.drop() → ghi file tương ứng (gom lại sau 0,6 giây).
   Không có server (mở file:// hoặc server tĩnh khác) thì chỉ dùng localStorage như trước. */
(function (Y) {
  'use strict';
  var U = Y.util;
  var Sync = (Y.sync = { enabled: false, dir: '', restored: 0 });

  var sent = {};      // 'lesson/<id>' | 'progress/<id>' | 'notebook' | 'settings' → JSON đã có trên đĩa (null = đã xóa)
  var pending = {};   // việc ghi đang chờ
  var knownIds = new Set();
  var warned = false;

  function run(path) {
    var job = pending[path];
    if (!job) return;
    clearTimeout(job.timer);
    delete pending[path];
    var opt = job.body == null
      ? { method: 'DELETE', keepalive: true }
      : { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: job.body, keepalive: job.body.length < 60000 };
    fetch('api/data/' + path.split('/').map(encodeURIComponent).join('/'), opt)
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); })
      .catch(function () {
        delete sent[path]; // lần lưu sau sẽ thử lại
        if (!warned) { warned = true; U.toast('⚠️ Không ghi được vào thư mục user-data (server đã tắt?). Dữ liệu vẫn còn trong trình duyệt.', 5000); }
      });
  }
  function queue(path, body) {
    if (sent[path] === body) return;
    sent[path] = body;
    if (pending[path]) clearTimeout(pending[path].timer);
    pending[path] = { body: body, timer: setTimeout(function () { run(path); }, 600) };
  }
  var put = function (path, value) { queue(path, JSON.stringify(value)); };
  var del = function (path) { queue(path, null); };

  /* Đóng tab: ghi ngay những gì đang chờ */
  window.addEventListener('pagehide', function () { Object.keys(pending).forEach(run); });

  Sync.onSave = function (key, value) {
    if (!Sync.enabled) return;
    if (key === 'lessons') {
      var ids = new Set();
      (value || []).forEach(function (l) { if (l && l.id) { ids.add(l.id); put('lesson/' + l.id, l); } });
      knownIds.forEach(function (id) { if (!ids.has(id)) del('lesson/' + id); });
      knownIds = ids;
    } else if (key === 'notebook' || key === 'settings' || key === 'groups') put(key, value);
    else if (/^prog:/.test(key)) put('progress/' + key.slice(5), value);
  };
  Sync.onDrop = function (key) {
    if (Sync.enabled && /^prog:/.test(key)) del('progress/' + key.slice(5));
  };

  Sync.init = function () {
    if (location.protocol === 'file:') return Promise.resolve();
    var ctrl = window.AbortController ? new AbortController() : null;
    var to = setTimeout(function () { if (ctrl) ctrl.abort(); }, 2500);
    return fetch('api/data', { cache: 'no-store', signal: ctrl && ctrl.signal })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        clearTimeout(to);
        if (!d || !Array.isArray(d.lessons)) return;
        Sync.enabled = true;
        Sync.dir = d.dir || 'youtube-listening/user-data';
        var progress = d.progress || {}, notebook = d.notebook || {}, settings = d.settings || {}, groups = d.groups || [];

        /* Ghi nhớ những gì đã có trên đĩa để không ghi lại thừa */
        d.lessons.forEach(function (l) { if (l && l.id) { sent['lesson/' + l.id] = JSON.stringify(l); knownIds.add(l.id); } });
        Object.keys(progress).forEach(function (id) { sent['progress/' + id] = JSON.stringify(progress[id]); });
        if (Object.keys(notebook).length) sent.notebook = JSON.stringify(notebook);
        if (Object.keys(settings).length) sent.settings = JSON.stringify(settings);
        if (groups.length) sent.groups = JSON.stringify(groups);

        /* 1. Bài học: thêm bài localStorage chưa có; bài chỉ có trong trình duyệt sẽ được ghi xuống thư mục */
        var list = U.load('lessons', []), have = new Set(list.map(function (l) { return l.id; }));
        d.lessons.forEach(function (l) { if (l && l.id && !have.has(l.id)) { list.push(l); Sync.restored++; } });
        list.sort(function (a, b) { return (b.created || 0) - (a.created || 0); });
        if (list.length) U.save('lessons', list);

        /* 2. Tiến độ từng bài */
        Object.keys(progress).forEach(function (id) {
          if (U.load('prog:' + id, null) == null) U.save('prog:' + id, progress[id]);
        });
        for (var i = 0; i < localStorage.length; i++) {
          var k = localStorage.key(i);
          if (k && k.indexOf('ytl:prog:') === 0) Sync.onSave(k.slice(4), U.load(k.slice(4), null));
        }

        /* 3. Sổ từ: gộp những từ còn thiếu */
        var nb = U.load('notebook', {});
        Object.keys(notebook).forEach(function (w) { if (!nb[w]) nb[w] = notebook[w]; });
        if (Object.keys(nb).length) U.save('notebook', nb);

        /* 4. Nhóm bài học: gộp tên nhóm còn thiếu */
        var g = U.load('groups', []);
        groups.forEach(function (x) { if (g.indexOf(x) < 0) g.push(x); });
        if (g.length) U.save('groups', g);

        /* 5. Cài đặt */
        var st = U.load('settings', null);
        if (st) U.save('settings', st);
        else if (Object.keys(settings).length) U.save('settings', settings);
      })
      .catch(function () { clearTimeout(to); });
  };
})(window.YTL);
