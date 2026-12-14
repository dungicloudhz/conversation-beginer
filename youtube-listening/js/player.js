/* Hai trình phát dùng chung một giao diện:
   - YTPlayer: video YouTube qua IFrame API, phát từng câu theo mốc thời gian.
   - TTSPlayer: bài demo không có video, đọc bằng giọng máy của trình duyệt.
   Giao diện: ready · playCue(i,{loop}) → Promise · play() · pause() · toggle() · isPlaying()
              seekCue(i) · setRate(r) · cueDuration(i) · destroy()
   Sự kiện (cb): onCue(i) khi đang phát liên tục sang câu mới · onWord(i, k) từ thứ k của câu i đang được nói
                 · onState(playing) · onError(msg) */
(function (Y) {
  'use strict';
  var U = Y.util;

  var apiPromise = null;
  function loadYT() {
    if (apiPromise) return apiPromise;
    apiPromise = new Promise(function (res, rej) {
      if (window.YT && window.YT.Player) return res();
      var prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () { if (prev) prev(); res(); };
      var s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.onerror = function () { apiPromise = null; rej(new Error('Không tải được YouTube (kiểm tra mạng).')); };
      document.head.appendChild(s);
    });
    return apiPromise;
  }

  var YT_ERR = {
    2: 'Mã video không hợp lệ.',
    5: 'Trình duyệt không phát được video này.',
    100: 'Video không tồn tại hoặc đã bị xóa/để riêng tư.',
    101: 'Chủ video không cho phép nhúng vào trang khác.',
    150: 'Chủ video không cho phép nhúng vào trang khác.',
    153: 'YouTube từ chối vì trang mở trực tiếp từ file. Hãy chạy: python3 tools/server.py'
  };

  function cueAt(cues, t) {
    var lo = 0, hi = cues.length - 1, ans = -1;
    while (lo <= hi) {
      var mid = (lo + hi) >> 1;
      if (cues[mid].start <= t + 0.05) { ans = mid; lo = mid + 1; } else hi = mid - 1;
    }
    return ans;
  }

  /* ================= YouTube ================= */
  function YTPlayer(host, lesson, cb) {
    var self = this;
    this.cues = lesson.cues;
    this.cb = cb || {};
    this.rate = 1;
    this.seg = null;
    this.last = -2;
    this.starts = {};
    this.playing = false;
    var div = document.createElement('div');
    host.innerHTML = '';
    host.appendChild(div);
    this.ready = loadYT().then(function () {
      return new Promise(function (res) {
        self.p = new YT.Player(div, {
          videoId: lesson.videoId,
          width: '100%', height: '100%',
          playerVars: { playsinline: 1, rel: 0, modestbranding: 1, cc_load_policy: 0, iv_load_policy: 3, enablejsapi: 1 },
          events: {
            onReady: function () { self.p.setPlaybackRate(self.rate); res(); },
            onStateChange: function (e) {
              var on = e.data === 1;
              if (on !== self.playing) { self.playing = on; if (self.cb.onState) self.cb.onState(on); }
            },
            onError: function (e) { if (self.cb.onError) self.cb.onError(YT_ERR[e.data] || 'Lỗi YouTube ' + e.data); }
          }
        });
      });
    }).catch(function (err) { if (self.cb.onError) self.cb.onError(err.message); throw err; });
    this.timer = setInterval(function () { self._tick(); }, 100);
  }
  YTPlayer.prototype._tick = function () {
    if (!this.p || !this.p.getCurrentTime || !this.playing) return;
    var t = this.p.getCurrentTime(), s = this.seg;
    if (s) {
      if (!s.armed) { if (t >= s.start - 0.4 && t < s.end) s.armed = true; else return; }
      if (t >= s.end) {
        this._word(s.i, t);
        if (s.loop) { s.armed = false; this.p.seekTo(s.start, true); }
        else { this.p.pauseVideo(); this._endSeg('done'); }
        return;
      }
      this._word(s.i, t);
      return;
    }
    var i = cueAt(this.cues, t);
    if (i !== this.last) { this.last = i; if (i >= 0 && this.cb.onCue) this.cb.onCue(i); }
    if (i >= 0) this._word(i, t);
  };
  /* Karaoke: phụ đề YouTube chỉ có mốc theo câu, nên chia thời lượng câu cho từng từ theo độ dài từ */
  YTPlayer.prototype._word = function (i, t) {
    var c = this.cues[i];
    if (!c || !this.cb.onWord) return;
    var cache = this.starts[i];
    if (!cache || cache.t !== c.en) cache = this.starts[i] = { t: c.en, s: U.wordStarts(c.en) };
    var st = cache.s, f = (t - c.start) / Math.max(0.3, c.end - c.start), k;
    if (f < 0) k = -1;
    else if (f >= 0.98) k = st.length;
    else { k = 0; while (k + 1 < st.length && st[k + 1] <= f) k++; }
    if (i !== this.wi || k !== this.wk) { this.wi = i; this.wk = k; this.cb.onWord(i, k); }
  };
  YTPlayer.prototype._endSeg = function (why) {
    var s = this.seg;
    this.seg = null;
    if (s) s.res(why);
  };
  YTPlayer.prototype.playCue = function (i, opt) {
    var self = this, c = this.cues[i];
    opt = opt || {};
    if (!c) return Promise.resolve('none');
    this._endSeg('stopped');
    return this.ready.then(function () {
      return new Promise(function (res) {
        self.seg = { i: i, start: c.start, end: c.end + 0.15, loop: !!opt.loop, res: res, armed: false };
        self.last = i;
        self.p.seekTo(Math.max(0, c.start - 0.05), true);
        self.p.playVideo();
      });
    }).catch(function () { return 'error'; });
  };
  YTPlayer.prototype.play = function () { var self = this; this._endSeg('stopped'); this.ready.then(function () { self.p.playVideo(); }); };
  YTPlayer.prototype.pause = function () { this._endSeg('stopped'); if (this.p && this.p.pauseVideo) this.p.pauseVideo(); };
  YTPlayer.prototype.isPlaying = function () { return this.playing; };
  YTPlayer.prototype.toggle = function () { if (this.playing) this.pause(); else this.play(); };
  YTPlayer.prototype.seekCue = function (i) {
    var self = this, c = this.cues[i];
    if (!c) return;
    this.last = i;
    this.ready.then(function () { if (!self.seg) self.p.seekTo(c.start, true); });
  };
  YTPlayer.prototype.setRate = function (r) { var self = this; this.rate = r; this.ready.then(function () { self.p.setPlaybackRate(r); }); };
  YTPlayer.prototype.cueDuration = function (i) { var c = this.cues[i]; return c ? (c.end - c.start) / this.rate : 0; };
  YTPlayer.prototype.destroy = function () {
    clearInterval(this.timer);
    this._endSeg('stopped');
    try { if (this.p && this.p.destroy) this.p.destroy(); } catch (e) { /* đã hủy */ }
  };

  /* ================= Giọng máy (bài demo) ================= */
  function TTSPlayer(host, lesson, cb) {
    this.cues = lesson.cues;
    this.cb = cb || {};
    this.rate = 1;
    this.cur = 0;
    this.token = 0;
    this.playing = false;
    var speakers = lesson.speakers || {};
    this.voiceIdx = {};
    var self = this;
    Object.keys(speakers).forEach(function (k, n) { self.voiceIdx[k] = n; });
    host.innerHTML = '<div class="tts-stage"><div class="tts-ic">' + U.esc(lesson.icon || '🎧') + '</div>' +
      '<b>Bài demo: giọng đọc máy</b><span>Bài này không có video. Thêm video YouTube thật ở mục <a href="#/import">＋ Thêm video</a>.</span>' +
      '<div class="tts-who" id="ttsWho"></div></div>';
    this.whoEl = host.querySelector('#ttsWho');
    this.speakers = speakers;
    this.ready = Promise.resolve();
    if (!window.speechSynthesis && this.cb.onError) this.cb.onError('Trình duyệt không hỗ trợ giọng đọc máy.');
  }
  TTSPlayer.prototype._set = function (on) {
    if (on !== this.playing) { this.playing = on; if (this.cb.onState) this.cb.onState(on); }
  };
  TTSPlayer.prototype._speak = function (i) {
    var c = this.cues[i];
    if (this.whoEl) this.whoEl.textContent = c.s && this.speakers[c.s] ? '🗣️ ' + this.speakers[c.s] : '';
    var self = this, tok = this.token, n = U.words(c.en).length;
    var offs = U.wordOffsets(c.en), starts = U.wordStarts(c.en);
    var t0 = Date.now(), est = this.cueDuration(i) * 1000, exact = false, last = null;
    function emit(k) { if (k !== last && tok === self.token) { last = k; if (self.cb.onWord) self.cb.onWord(i, k); } }
    emit(0);
    /* Karaoke: dùng sự kiện ranh giới từ của giọng đọc; giọng nào không báo thì ước lượng theo thời gian */
    var timer = setInterval(function () {
      if (exact) return;
      var f = (Date.now() - t0) / est, k = 0;
      while (k + 1 < n && starts[k + 1] <= f) k++;
      emit(k);
    }, 120);
    return U.speak(c.en, {
      rate: 0.92 * this.rate,
      voice: U.voice(this.voiceIdx[c.s] || 0),
      onBoundary: function (e) {
        if (e.name && e.name !== 'word') return;
        exact = true;
        var k = 0;
        while (k + 1 < offs.length && offs[k + 1] <= e.charIndex) k++;
        emit(k);
      }
    }).then(function () { clearInterval(timer); emit(n); });
  };
  TTSPlayer.prototype.playCue = function (i, opt) {
    var self = this;
    opt = opt || {};
    this.pause();
    var tok = ++this.token;
    this.cur = i;
    this._set(true);
    if (this.cb.onCue) this.cb.onCue(i);
    return (async function () {
      do { await self._speak(i); if (opt.loop && tok === self.token) await U.sleep(500); }
      while (opt.loop && tok === self.token);
      if (tok !== self.token) return 'stopped';
      self._set(false);
      return 'done';
    })();
  };
  TTSPlayer.prototype.play = function () {
    var self = this;
    this.pause();
    var tok = ++this.token;
    this._set(true);
    (async function () {
      for (var i = Math.max(0, self.cur); i < self.cues.length; i++) {
        if (tok !== self.token) return;
        self.cur = i;
        if (self.cb.onCue) self.cb.onCue(i);
        await self._speak(i);
        if (tok !== self.token) return;
        await U.sleep(350);
      }
      if (tok === self.token) self._set(false);
    })();
  };
  TTSPlayer.prototype.pause = function () {
    this.token++;
    if (window.speechSynthesis) speechSynthesis.cancel();
    this._set(false);
  };
  TTSPlayer.prototype.isPlaying = function () { return this.playing; };
  TTSPlayer.prototype.toggle = function () { if (this.playing) this.pause(); else this.play(); };
  TTSPlayer.prototype.seekCue = function (i) { this.cur = i; };
  TTSPlayer.prototype.setRate = function (r) { this.rate = r; };
  TTSPlayer.prototype.cueDuration = function (i) {
    var c = this.cues[i];
    return c ? (U.words(c.en).length * 0.42 + 0.5) / this.rate : 0;
  };
  TTSPlayer.prototype.destroy = function () { this.pause(); };

  Y.createPlayer = function (host, lesson, cb) {
    return lesson.videoId ? new YTPlayer(host, lesson, cb) : new TTSPlayer(host, lesson, cb);
  };
})(window.YTL);
