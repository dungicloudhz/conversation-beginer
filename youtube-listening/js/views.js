/* Các trang ngoài bài học: Thư viện (#/), Thêm video (#/import), Sổ từ (#/notebook). */
(function (Y) {
  'use strict';
  var U = Y.util, esc = U.esc;
  var V = (Y.views = {});

  function topicOptions(sel) {
    return Object.keys(Y.TOPICS).map(function (k) {
      return '<option value="' + k + '"' + (k === sel ? ' selected' : '') + '>' + Y.TOPICS[k].icon + ' ' + esc(Y.TOPICS[k].name) + '</option>';
    }).join('');
  }

  /* ================= Menu chọn nhóm (dùng chung) =================
     onPick(tên nhóm | '' = bỏ khỏi nhóm) */
  var menuEl = null;
  function closeMenu() { if (menuEl) { menuEl.remove(); menuEl = null; } }
  document.addEventListener('mousedown', function (e) { if (menuEl && !menuEl.contains(e.target)) closeMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  Y.groupMenu = function (anchor, current, onPick) {
    closeMenu();
    var groups = Y.store.groups();
    menuEl = document.createElement('div');
    menuEl.className = 'gmenu';
    menuEl.innerHTML = '<div class="gm-h">📁 Chuyển vào nhóm</div>' +
      groups.map(function (g) {
        return '<button data-g="' + esc(g) + '"' + (g === current ? ' class="on"' : '') + '>' + (g === current ? '✓ ' : '') + esc(g) + '</button>';
      }).join('') +
      '<button data-new="1" class="gm-new">＋ Nhóm mới…</button>' +
      (current ? '<button data-g="" class="gm-out">Bỏ khỏi nhóm</button>' : '');
    document.body.appendChild(menuEl);
    var r = anchor.getBoundingClientRect();
    menuEl.style.left = Math.max(8, Math.min(window.innerWidth - menuEl.offsetWidth - 8, r.left)) + 'px';
    var top = r.bottom + 6;
    if (top + menuEl.offsetHeight > window.innerHeight - 8) top = Math.max(8, r.top - menuEl.offsetHeight - 6);
    menuEl.style.top = top + 'px';
    menuEl.onclick = function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var name;
      if (b.dataset.new) {
        name = prompt('Tên nhóm mới (VD: Phim Friends, Phỏng vấn xin việc, Podcast…):', '');
        name = Y.store.addGroup(name);
        if (!name) return;
      } else name = b.dataset.g;
      closeMenu();
      onPick(name);
    };
  };

  /* ================= Thư viện ================= */
  V.library = function (app) {
    var S = Y.store;
    var saved = U.load('libFilter', {});
    var state = { group: typeof saved === 'object' && saved.group || 'all', topic: typeof saved === 'object' && saved.topic || 'all' };
    var lessons = [], selecting = false, picked = new Set();
    var due = Object.values(Y.notebook.all()).filter(function (e) { return e.due <= Date.now(); }).length;

    app.innerHTML =
      '<div class="wrap">' +
      '<div class="hero"><h1>🎬 Luyện nghe giao tiếp qua YouTube</h1>' +
      '<p>Dán link video, lấy phụ đề, rồi luyện theo từng câu: xem phụ đề song ngữ, nói đuổi (shadowing), điền từ, chép chính tả, học từ vựng và ngữ pháp có trong video.</p></div>' +
      '<div class="how">' +
      '<div><b>1 · Nghe hiểu</b>Xem với phụ đề song ngữ, rồi chuyển sang EN, cuối cùng tắt hẳn.</div>' +
      '<div><b>2 · Điền từ</b>Nghe và điền từ khóa bị che, mức Dễ → Khó.</div>' +
      '<div><b>3 · Chính tả</b>Gõ lại cả câu, có gợi ý từ khi gõ.</div>' +
      '<div><b>4 · Shadowing</b>Nói đuổi theo, máy chấm điểm từng từ.</div>' +
      '</div>' +
      '<p class="store-note">' + (Y.sync.enabled
        ? '💾 Dữ liệu được lưu ở trình duyệt <b>và</b> thư mục <code>' + esc(Y.sync.dir) + '</code>: xóa dữ liệu trình duyệt vẫn khôi phục lại được.'
        : '⚠️ Chưa chạy server nên dữ liệu chỉ nằm trong trình duyệt. Chạy <code>python3 youtube-listening/tools/server.py</code> để lưu thêm vào thư mục.') + '</p>' +
      (due ? '<a class="banner" href="#/notebook">⭐ Có <b>' + due + '</b> từ trong sổ đến hạn ôn hôm nay →</a>' : '') +
      '<div class="grp-bar"><span class="grp-l">📁 Nhóm</span><div class="chips" id="libG"></div><span id="libGAct"></span></div>' +
      '<div class="grp-bar sub"><span class="grp-l">Chủ đề</span><div class="chips" id="libF"></div>' +
      '<span class="sp"></span><button class="btn sm ghost" id="libSel">☑️ Chọn nhiều</button></div>' +
      '<div class="selbar" id="selBar" hidden><b id="selN">0</b> bài đã chọn' +
      '<button class="btn sm" id="selAll">Chọn tất cả</button>' +
      '<button class="btn sm pri" id="selMove">📁 Chuyển vào nhóm…</button>' +
      '<button class="btn sm bad" id="selDel">🗑 Xóa</button>' +
      '<button class="btn sm ghost" id="selX">Xong</button></div>' +
      '<div class="lib" id="lib"></div>' +
      '</div>';
    var $ = function (q) { return U.$(q, app); };

    function progress(l) {
      var p = S.prog(l.id), n = l.cues.length || 1;
      function cnt(o, min) { return Object.keys(o || {}).filter(function (k) { return o[k] >= min; }).length; }
      return { d: cnt(p.dict, 90) / n, c: cnt(p.cloze, 100) / n, s: cnt(p.shadow, 80) / n };
    }
    function bar(label, v) {
      return '<div class="pb"><span>' + label + '</span><div class="bar"><i style="width:' + Math.round(v * 100) + '%"></i></div><em>' + Math.round(v * 100) + '%</em></div>';
    }
    function inGroup(l, g) {
      if (g === 'all') return true;
      if (g === '__none') return !l.builtin && !l.group;
      return S.groupOf(l) === g;
    }
    function saveState() { U.save('libFilter', state); }

    function renderGroups() {
      var groups = S.groups();
      var count = function (g) { return lessons.filter(function (l) { return inGroup(l, g); }).length; };
      if (state.group !== 'all' && state.group !== '__none' && state.group !== S.DEMO && groups.indexOf(state.group) < 0) state.group = 'all';
      var none = count('__none'), demo = count(S.DEMO);
      var chip = function (key, label) {
        return '<button data-g="' + esc(key) + '"' + (state.group === key ? ' class="on"' : '') + '>' + label + ' <i>' + count(key) + '</i></button>';
      };
      $('#libG').innerHTML = chip('all', 'Tất cả') +
        groups.map(function (g) { return chip(g, esc(g)); }).join('') +
        (none ? chip('__none', 'Chưa xếp nhóm') : '') +
        (demo ? chip(S.DEMO, '🎧 ' + S.DEMO) : '') +
        '<button data-new="1" class="add-g">＋ Nhóm mới</button>';
      var real = groups.indexOf(state.group) >= 0;
      $('#libGAct').innerHTML = real
        ? '<button class="ib" id="gRen" title="Đổi tên nhóm">✏️</button><button class="ib" id="gDel" title="Xóa nhóm (bài trong nhóm vẫn giữ)">🗑</button>' : '';
      if (real) {
        $('#gRen').onclick = function () {
          var to = prompt('Đổi tên nhóm “' + state.group + '” thành:', state.group);
          if (to && S.renameGroup(state.group, to)) { state.group = to.trim(); saveState(); reload(); }
        };
        $('#gDel').onclick = function () {
          if (!confirm('Xóa nhóm “' + state.group + '”? Các bài trong nhóm vẫn được giữ, chỉ chuyển sang "Chưa xếp nhóm".')) return;
          S.removeGroup(state.group);
          state.group = 'all'; saveState(); reload();
        };
      }
    }
    function renderTopics() {
      var used = {};
      lessons.forEach(function (l) { if (inGroup(l, state.group)) used[l.topic] = true; });
      if (state.topic !== 'all' && !used[state.topic]) state.topic = 'all';
      $('#libF').innerHTML = '<button data-f="all"' + (state.topic === 'all' ? ' class="on"' : '') + '>Tất cả</button>' +
        Object.keys(Y.TOPICS).filter(function (k) { return used[k]; }).map(function (k) {
          return '<button data-f="' + k + '"' + (state.topic === k ? ' class="on"' : '') + '>' + Y.TOPICS[k].icon + ' ' + esc(Y.TOPICS[k].name) + '</button>';
        }).join('');
    }
    function renderCards() {
      var list = lessons.filter(function (l) { return inGroup(l, state.group) && (state.topic === 'all' || l.topic === state.topic); });
      var lib = $('#lib');
      lib.classList.toggle('selecting', selecting);
      lib.innerHTML =
        (selecting ? '' : '<a class="lcard add" href="#/import"><div class="thumb">＋</div><div class="lb"><b>Thêm video YouTube</b><small>' +
          (S.groups().indexOf(state.group) >= 0 ? 'vào nhóm “' + esc(state.group) + '”' : 'Dán link + phụ đề, hoặc lấy phụ đề tự động') + '</small></div></a>') +
        list.map(function (l) {
          var t = Y.TOPICS[l.topic] || Y.TOPICS.general, p = progress(l), g = S.groupOf(l);
          var thumb = l.videoId
            ? '<img src="https://i.ytimg.com/vi/' + esc(l.videoId) + '/mqdefault.jpg" alt="" loading="lazy">'
            : '<span>' + esc(l.icon || t.icon) + '</span>';
          var sel = picked.has(l.id);
          return '<div class="lcard' + (sel ? ' picked' : '') + (l.builtin && selecting ? ' locked' : '') + '" data-id="' + esc(l.id) + '">' +
            '<a href="#/lesson/' + encodeURIComponent(l.id) + '" class="lk">' +
            '<div class="thumb">' + thumb + (l.builtin ? '<em class="badge">demo</em>' : '') +
            (selecting && !l.builtin ? '<span class="tick">' + (sel ? '✓' : '') + '</span>' : '') + '</div>' +
            '<div class="lb"><b>' + esc(l.title) + '</b><small>' + t.icon + ' ' + esc(t.name) + ' · ' + l.cues.length + ' câu' +
            (l.level ? ' · ' + esc(l.level) : '') + '</small>' +
            (state.group === 'all' && g && !l.builtin ? '<small class="gtag">📁 ' + esc(g) + '</small>' : '') +
            bar('Chính tả', p.d) + bar('Điền từ', p.c) + bar('Shadow', p.s) + '</div></a>' +
            (l.builtin || selecting ? '' : '<div class="cact"><button class="mv" title="Chuyển nhóm">📁</button><button class="del" title="Xóa bài">🗑</button></div>') +
            '</div>';
        }).join('') +
        (!list.length ? '<p class="empty">Nhóm này chưa có bài nào. Bấm <b>☑️ Chọn nhiều</b> để chuyển bài vào, hoặc thêm video mới.</p>' : '');
      $('#selN').textContent = picked.size;
    }
    function reload() { lessons = S.all(); renderGroups(); renderTopics(); renderCards(); }

    $('#libG').onclick = function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.new) {
        var name = S.addGroup(prompt('Tên nhóm mới (VD: Phim Friends, Phỏng vấn xin việc, Podcast…):', ''));
        if (!name) return;
        state.group = name;
        if (!selecting) U.toast('Đã tạo nhóm “' + name + '”. Bấm ☑️ Chọn nhiều để chuyển bài vào nhóm.', 4000);
      } else state.group = b.dataset.g;
      saveState(); reload();
    };
    $('#libF').onclick = function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      state.topic = b.dataset.f; saveState(); renderTopics(); renderCards();
    };

    $('#lib').addEventListener('click', function (e) {
      var card = e.target.closest('.lcard[data-id]');
      if (!card) return;
      var id = card.dataset.id, l = S.get(id);
      if (selecting) {
        e.preventDefault();
        if (!l || l.builtin) return;
        if (picked.has(id)) picked.delete(id); else picked.add(id);
        renderCards();
        return;
      }
      if (e.target.closest('.mv')) {
        e.preventDefault();
        Y.groupMenu(e.target.closest('.mv'), l.group || '', function (g) {
          S.setGroup([id], g);
          U.toast(g ? 'Đã chuyển “' + l.title + '” vào nhóm “' + g + '”' : 'Đã bỏ “' + l.title + '” khỏi nhóm');
          reload();
        });
      } else if (e.target.closest('.del')) {
        e.preventDefault();
        if (l && confirm('Xóa bài “' + l.title + '” và tiến độ của bài này?')) { S.remove(id); reload(); }
      }
    });

    function setSelecting(on) {
      selecting = on;
      picked.clear();
      $('#selBar').hidden = !on;
      $('#libSel').hidden = on;
      renderCards();
    }
    $('#libSel').onclick = function () { setSelecting(true); };
    $('#selX').onclick = function () { setSelecting(false); };
    $('#selAll').onclick = function () {
      U.$$('#lib .lcard[data-id]', app).forEach(function (c) { var l = S.get(c.dataset.id); if (l && !l.builtin) picked.add(l.id); });
      renderCards();
    };
    $('#selMove').onclick = function (e) {
      if (!picked.size) { U.toast('Hãy bấm chọn vài bài trước'); return; }
      Y.groupMenu(e.currentTarget, '', function (g) {
        var ids = Array.from(picked);
        S.setGroup(ids, g);
        U.toast(g ? 'Đã chuyển ' + ids.length + ' bài vào nhóm “' + g + '”' : 'Đã bỏ ' + ids.length + ' bài khỏi nhóm');
        if (g) state.group = g;
        saveState();
        setSelecting(false);
        reload();
      });
    };
    $('#selDel').onclick = function () {
      if (!picked.size) return;
      if (!confirm('Xóa ' + picked.size + ' bài đã chọn và tiến độ của chúng?')) return;
      picked.forEach(function (id) { S.remove(id); });
      setSelecting(false);
      reload();
    };

    reload();
    return { destroy: closeMenu };
  };

  /* ================= Thêm video ================= */
  V.import = function (app) {
    app.innerHTML =
      '<div class="wrap narrow">' +
      '<div class="top"><a class="back" href="#/">← Thư viện</a><h1>＋ Thêm video YouTube</h1></div>' +
      '<div class="card" id="srv"></div>' +
      '<form class="form" id="f">' +
      '<label>Link hoặc mã video YouTube<input name="url" placeholder="https://www.youtube.com/watch?v=…" autocomplete="off"></label>' +
      '<div class="row">' +
      '<label class="grow">Tên bài<input name="title" placeholder="VD: Ordering at Starbucks"></label>' +
      '<label>Chủ đề<select name="topic">' + topicOptions('general') + '</select></label>' +
      '<label>📁 Nhóm<input name="group" list="grpList" placeholder="(không bắt buộc)" autocomplete="off"><datalist id="grpList">' +
      Y.store.groups().map(function (g) { return '<option value="' + esc(g) + '">'; }).join('') + '</datalist></label>' +
      '<label>Trình độ<select name="level"><option>A1</option><option selected>A2</option><option>B1</option><option>B2</option><option>C1</option></select></label>' +
      '</div>' +
      '<div class="row"><button type="button" class="btn pri" id="fetch">⚡ Lấy phụ đề tự động</button><span class="status" id="fst"></span></div>' +
      '<label>Phụ đề tiếng Anh <span class="muted small">(SRT, VTT, văn bản copy từ “Hiện bản chép lời” của YouTube, hoặc mỗi dòng một câu)</span>' +
      '<textarea name="en" rows="8" placeholder="0:00\nHi everyone, welcome back to my channel.\n0:04\nToday we are going to talk about…"></textarea></label>' +
      '<div class="row"><label class="file">📂 Mở file .srt/.vtt/.txt/.json<input type="file" id="fileEn" accept=".srt,.vtt,.txt,.json"></label></div>' +
      '<label>Bản dịch tiếng Việt <span class="muted small">(không bắt buộc: SRT/VTT có thời gian, hoặc mỗi dòng ứng với một câu; có thể dịch tự động sau trong tab Phụ đề)</span>' +
      '<textarea name="vi" rows="4"></textarea></label>' +
      '<div class="row"><label class="file">📂 Mở file tiếng Việt<input type="file" id="fileVi" accept=".srt,.vtt,.txt"></label>' +
      '</div>' +
      '<div class="opts-col">' +
      '<label class="chk"><input type="checkbox" name="merge" checked> ✂️ Chia lại thành câu hoàn chỉnh (theo dấu câu, chỗ ngừng, chỗ đổi người nói): nên bật</label>' +
      '<label class="chk"><input type="checkbox" name="retr" checked> 🔁 Dịch tiếng Việt theo từng câu sau khi chia (nên bật nếu bản Việt là YouTube dịch máy hoặc chưa có)</label>' +
      '</div>' +
      '<div class="preview" id="pv"></div>' +
      '<div class="row"><button class="btn pri big" type="submit">💾 Tạo bài học</button>' +
      '<label class="file ghost">📥 Nhập bài đã xuất (.json)<input type="file" id="fileLesson" accept=".json"></label></div>' +
      '</form>' +
      '<details class="tips"><summary>❓ Không lấy được phụ đề tự động?</summary><ol>' +
      '<li>Mở video trên YouTube → bấm <b>…Thêm</b> dưới video → <b>Hiện bản chép lời</b> (Show transcript).</li>' +
      '<li>Bôi đen toàn bộ nội dung trong khung bản chép lời, copy và dán vào ô <b>Phụ đề tiếng Anh</b>. Mốc thời gian sẽ được giữ lại.</li>' +
      '<li>Hoặc tải file phụ đề .srt/.vtt từ nguồn khác rồi bấm <b>📂 Mở file</b>.</li>' +
      '<li>Chọn video có phụ đề do người làm (không phải tự động) sẽ chính xác hơn để luyện chính tả.</li></ol></details>' +
      '</div>';

    var f = U.$('#f', app), $ = function (s) { return U.$(s, app); };
    var lastFilter = U.load('libFilter', {});
    if (lastFilter && Y.store.groups().indexOf(lastFilter.group) >= 0) f.group.value = lastFilter.group;
    var serverOK = false;

    fetch('api/ping').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      serverOK = !!(j && j.ok);
      $('#srv').innerHTML = serverOK
        ? (j.transcriptApi ? '✅ Đã kết nối server: bấm <b>⚡ Lấy phụ đề tự động</b> để tải phụ đề Anh (và bản dịch Việt nếu YouTube có).'
          : '⚠️ Server đang chạy nhưng thiếu thư viện. Chạy: <code>pip3 install youtube-transcript-api</code> rồi khởi động lại server.')
        : noServer();
      if (j && !j.transcriptApi) serverOK = false;
    }).catch(function () { $('#srv').innerHTML = noServer(); });
    function noServer() {
      return 'ℹ️ Để <b>tự lấy phụ đề</b> từ link YouTube, chạy server nhỏ đi kèm:<pre>pip3 install youtube-transcript-api\npython3 youtube-listening/tools/server.py</pre>rồi mở <code>http://localhost:8000</code>. Không có server vẫn dùng được: dán phụ đề thủ công bên dưới.';
    }

    function readFile(input, target) {
      input.onchange = function () {
        var file = input.files[0];
        if (!file) return;
        file.text().then(function (t) {
          f[target].value = t;
          /* có bản Việt của người dùng → giữ nguyên, không dịch máy đè lên */
          if (target === 'vi') f.retr.checked = !t.trim();
          preview();
        });
      };
    }
    readFile($('#fileEn'), 'en');
    readFile($('#fileVi'), 'vi');

    $('#fileLesson').onchange = function (e) {
      var file = e.target.files[0];
      if (!file) return;
      file.text().then(function (t) {
        var r = Y.parse.auto(t);
        if (r.kind !== 'lesson') { U.toast('File không phải bài học đã xuất'); return; }
        var l = r.lesson;
        l.id = 'u-' + Date.now();
        delete l.builtin;
        Y.store.saveUser(l);
        location.hash = '#/lesson/' + l.id;
      }).catch(function () { U.toast('Không đọc được file'); });
    };

    $('#fetch').onclick = function () {
      var id = U.ytId(f.url.value);
      if (!id) { U.toast('Hãy dán link hoặc mã video YouTube trước'); f.url.focus(); return; }
      if (!serverOK) { U.toast('Chưa chạy server lấy phụ đề (xem hướng dẫn phía trên)', 4000); return; }
      var st = $('#fst');
      st.textContent = '⏳ Đang lấy phụ đề…';
      fetch('api/transcript?v=' + encodeURIComponent(id)).then(function (r) { return r.json(); }).then(function (j) {
        if (j.error) throw new Error(j.error);
        f.en.value = JSON.stringify(j.en);
        f.vi.value = j.vi ? JSON.stringify(j.vi) : '';
        if (j.title && !f.title.value) f.title.value = j.title;
        st.textContent = '✅ ' + j.en.length + ' đoạn tiếng Anh (' + (j.enKind === 'manual' ? 'phụ đề do người làm' : 'phụ đề tự động') + ')' +
          (j.vi ? ' · bản Việt: ' + (j.viKind === 'manual' ? 'có sẵn' : 'YouTube dịch máy') : ' · chưa có bản Việt');
        f.merge.checked = true;
        f.retr.checked = j.viKind !== 'manual';
        preview();
      }).catch(function (err) { st.textContent = '❌ ' + err.message; });
    };

    function build() {
      var en = Y.parse.auto(f.en.value);
      if (en.kind === 'lesson') return { lesson: en.lesson };
      var viRaw = f.vi.value.trim() ? Y.parse.auto(f.vi.value) : (en.vi ? { cues: en.vi } : null);
      var r = Y.parse.build(en.cues, viRaw ? viRaw.cues : null, { merge: f.merge.checked });
      return { cues: r.cues, note: r.note, kind: en.kind, how: r.how };
    }
    var KIND = { srt: 'SRT/VTT', transcript: 'bản chép lời YouTube', plain: 'văn bản (không có thời gian)', json: 'JSON' };
    function preview() {
      var pv = $('#pv');
      if (!f.en.value.trim()) { pv.innerHTML = ''; return; }
      var b = build();
      if (b.lesson) { pv.innerHTML = '✅ File bài học đầy đủ: “' + esc(b.lesson.title || '') + '”, ' + b.lesson.cues.length + ' câu.'; return; }
      var timed = b.cues.length && b.cues[0].start != null;
      var vid = U.ytId(f.url.value);
      pv.innerHTML = '<div><b>' + b.cues.length + '</b> câu · định dạng: ' + (KIND[b.kind] || b.kind) +
        ' · có bản Việt: ' + b.cues.filter(function (c) { return c.vi; }).length + '/' + b.cues.length + '</div>' +
        (!timed && vid ? '<div class="warn">⚠️ Phụ đề không có mốc thời gian nên không khớp được với video: bài sẽ dùng giọng đọc máy.</div>' : '') +
        (b.note ? '<div class="warn">⚠️ ' + esc(b.note) + '</div>' : '') +
        (b.how === 'order' && !b.note && f.vi.value.trim() ? '<div class="muted">ℹ️ Bản Việt không có mốc thời gian dùng được: đã ghép theo thứ tự từng đoạn với bản Anh.</div>' : '') +
        (f.retr.checked && f.vi.value.trim() ? '<div class="warn">⚠️ Ô “Dịch tiếng Việt theo từng câu” đang bật: bản Việt của bạn sẽ bị thay bằng bản dịch máy.</div>' : '') +
        '<ol class="pvl">' + b.cues.slice(0, 6).map(function (c) {
          return '<li><span class="tt">' + (c.start != null ? U.fmtTime(c.start) : '') + '</span> ' + esc(c.en) + (c.vi ? '<br><span class="muted">' + esc(c.vi) + '</span>' : '') + '</li>';
        }).join('') + (b.cues.length > 6 ? '<li class="muted">…</li>' : '') + '</ol>';
    }
    var pvTimer;
    f.addEventListener('input', function () { clearTimeout(pvTimer); pvTimer = setTimeout(preview, 300); });
    f.merge.onchange = preview;
    f.retr.onchange = preview;
    /* Người học tự dán bản dịch của mình → mặc định không dịch đè lên */
    f.vi.addEventListener('input', function () { f.retr.checked = !f.vi.value.trim(); });

    var saving = false;
    f.onsubmit = async function (e) {
      e.preventDefault();
      if (saving) return;
      var b = build();
      if (b.lesson) {
        var l0 = b.lesson;
        l0.id = 'u-' + Date.now();
        var g0 = Y.store.addGroup(f.group.value);
        if (g0) l0.group = g0;
        Y.store.saveUser(l0);
        location.hash = '#/lesson/' + l0.id;
        return;
      }
      if (!b.cues.length) { U.toast('Chưa có phụ đề tiếng Anh'); f.en.focus(); return; }
      var vid = U.ytId(f.url.value);
      var timed = b.cues[0].start != null;
      if (f.url.value.trim() && !vid) { U.toast('Link YouTube không hợp lệ'); f.url.focus(); return; }
      var lesson = {
        id: 'u-' + Date.now(),
        title: f.title.value.trim() || (vid ? 'Video ' + vid : 'Bài nghe mới'),
        topic: f.topic.value,
        level: f.level.value,
        videoId: vid && timed ? vid : null,
        created: Date.now(),
        cues: b.cues
      };
      var grp = Y.store.addGroup(f.group.value);
      if (grp) lesson.group = grp;
      if (f.retr.checked) {
        saving = true;
        var btn = U.$('button[type=submit]', f), st = $('#fst');
        btn.disabled = true;
        try {
          var out = await Y.translateMany(lesson.cues.map(function (c) { return c.en; }), function (d, n) {
            btn.textContent = '⏳ Đang dịch ' + d + '/' + n + ' câu…';
          });
          out.forEach(function (t, i) { if (t) lesson.cues[i].vi = t; });
          lesson.viSource = 'sentence';
          if (out.error) U.toast('Dịch được một phần (' + out.error + '). Bấm 🌐 Dịch câu còn thiếu trong tab Phụ đề để dịch tiếp.', 6000);
        } catch (err) {
          st.textContent = '⚠️ Chưa dịch được (' + err.message + '): vẫn tạo bài, có thể dịch sau trong tab Phụ đề.';
          await U.sleep(1500);
        }
      }
      Y.store.saveUser(lesson);
      location.hash = '#/lesson/' + lesson.id;
    };
  };

  /* ================= Sổ từ ================= */
  V.notebook = function (app) {
    var reviewing = null;
    app.innerHTML =
      '<div class="wrap">' +
      '<div class="top"><a class="back" href="#/">← Thư viện</a><h1>⭐ Sổ từ của tôi</h1></div>' +
      '<p class="hint">Từ bạn lưu khi bấm vào chữ trong phụ đề. Ôn theo hộp Leitner: nhớ → hộp cao hơn, ôn thưa dần (1, 3, 7, 14, 30 ngày); quên → về hộp 0.</p>' +
      '<div class="tbar"><button class="btn pri" id="nbRev"></button>' +
      '<input type="search" id="nbQ" placeholder="Tìm từ…">' +
      '<button class="btn sm ghost" id="nbCsv">⬇︎ CSV (Anki/Quizlet)</button></div>' +
      '<div id="nbBox"></div><div class="nbl" id="nbList"></div></div>';
    var $ = function (s) { return U.$(s, app); };

    function items() {
      var q = ($('#nbQ').value || '').toLowerCase();
      return Object.values(Y.notebook.all())
        .filter(function (e) { return !q || (e.w + ' ' + (e.vi || '')).toLowerCase().indexOf(q) >= 0; })
        .sort(function (a, b) { return b.added - a.added; });
    }
    function dueList() { return Object.values(Y.notebook.all()).filter(function (e) { return e.due <= Date.now(); }); }
    function render() {
      var all = items(), due = dueList().length;
      $('#nbRev').textContent = due ? '🃏 Ôn ' + due + ' từ đến hạn' : '🃏 Ôn tất cả';
      $('#nbRev').disabled = !Object.keys(Y.notebook.all()).length;
      $('#nbList').innerHTML = all.length ? all.map(function (e) {
        return '<div class="nbi"><div class="nbw"><b>' + esc(e.w) + '</b>' + (e.ipa ? ' <span class="ipa">' + esc(e.ipa) + '</span>' : '') +
          (e.pos ? ' <span class="pos">' + esc(e.pos) + '</span>' : '') + '<span class="sp"></span>' +
          '<span class="box" title="Hộp Leitner">hộp ' + (e.box || 0) + '</span>' +
          '<button class="ib" data-say="' + esc(e.w) + '">🔊</button><button class="ib" data-edit="' + esc(e.w) + '" title="Sửa nghĩa">✏️</button><button class="ib" data-del="' + esc(e.w) + '" title="Xóa">🗑</button></div>' +
          '<div class="vm">' + (e.vi ? esc(e.vi) : '<span class="muted">(chưa có nghĩa: bấm ✏️ để thêm)</span>') + '</div>' +
          (e.ex ? '<div class="vx">“' + esc(e.ex) + '”' + (e.lesson ? ' <a href="#/lesson/' + encodeURIComponent(e.lesson) + '" class="muted small">' + esc(e.lessonTitle || '') + ' ↗</a>' : '') + '</div>' : '') +
          '</div>';
      }).join('') : '<p class="empty">Sổ từ đang trống. Trong bài học, bấm vào một từ bất kỳ → <b>☆ Lưu sổ từ</b>.</p>';
    }
    $('#nbQ').oninput = render;
    $('#nbList').addEventListener('click', function (e) {
      var t = e.target;
      if (t.dataset.say) U.speak(t.dataset.say, { rate: 0.85 });
      if (t.dataset.del && confirm('Xóa “' + t.dataset.del + '” khỏi sổ từ?')) { Y.notebook.remove(t.dataset.del); render(); }
      if (t.dataset.edit) {
        var en = Y.notebook.get(t.dataset.edit), v = prompt('Nghĩa tiếng Việt của “' + en.w + '”:', en.vi || '');
        if (v != null) { Y.notebook.add({ w: en.w, vi: v.trim() }); render(); }
      }
    });
    $('#nbCsv').onclick = function () {
      var rows = items().map(function (e) {
        return [e.w, (e.ipa ? e.ipa + ' ' : '') + (e.vi || ''), e.ex || ''].map(function (x) { return '"' + String(x).replace(/"/g, '""') + '"'; }).join(',');
      });
      U.download('so-tu.csv', '﻿' + rows.join('\n'), 'text/csv');
    };
    $('#nbRev').onclick = function () {
      var list = dueList();
      if (!list.length) list = Object.values(Y.notebook.all());
      reviewing = { list: U.shuffle(list).slice(0, 20), k: 0, ok: 0 };
      card();
    };
    function card() {
      var r = reviewing, e = r.list[r.k], box = $('#nbBox');
      if (!e) {
        box.innerHTML = '<div class="card quiz"><h3>🎉 Xong lượt ôn: nhớ ' + r.ok + '/' + r.list.length + ' từ</h3></div>';
        reviewing = null;
        render();
        return;
      }
      box.innerHTML = '<div class="card flash">' +
        '<div class="sh-top"><span class="pill">' + (r.k + 1) + '/' + r.list.length + '</span><button class="ib" id="fcX" title="Thoát">✕</button></div>' +
        '<div class="fw">' + esc(e.w) + (e.ipa ? ' <span class="ipa">' + esc(e.ipa) + '</span>' : '') + '</div>' +
        (e.ex ? '<div class="vx">“' + esc(e.ex) + '”</div>' : '') +
        '<div class="back-side" id="fcB" hidden><div class="vm big">' + esc(e.vi || '(chưa có nghĩa)') + '</div>' + (e.exVi ? '<div class="muted">' + esc(e.exVi) + '</div>' : '') + '</div>' +
        '<div class="acts" id="fcA"><button class="btn pri" id="fcFlip">Lật thẻ (Space)</button></div></div>';
      U.speak(e.w, { rate: 0.85 });
      $('#fcX').onclick = function () { reviewing = null; box.innerHTML = ''; render(); };
      $('#fcFlip').onclick = flip;
      function flip() {
        $('#fcB').hidden = false;
        $('#fcA').innerHTML = '<button class="btn bad" id="fcNo">😕 Chưa nhớ</button><button class="btn ok" id="fcYes">😀 Nhớ rồi</button>';
        $('#fcNo').onclick = function () { grade(false); };
        $('#fcYes').onclick = function () { grade(true); };
      }
      function grade(ok) { Y.notebook.grade(e.w, ok); if (ok) r.ok++; r.k++; card(); }
      r.flip = flip;
    }
    function onKey(e) {
      if (!reviewing || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
      if (e.key === ' ') { e.preventDefault(); if ($('#fcFlip')) reviewing.flip(); }
    }
    document.addEventListener('keydown', onKey);
    render();
    return { destroy: function () { document.removeEventListener('keydown', onKey); } };
  };
})(window.YTL);
