#!/usr/bin/env python3
"""Server nhỏ cho trang luyện nghe YouTube.

- Phục vụ file tĩnh của cả repo (để link ../A1 vẫn chạy), "/" chuyển tới /youtube-listening/.
- API lấy phụ đề (trình duyệt không tự lấy được vì YouTube chặn CORS):
    GET .../api/ping                    -> {"ok": true, "transcriptApi": bool}
    GET .../api/transcript?v=VIDEO_ID   -> {"en": [{start,end,text}], "vi": [...]|null, "enKind", "viKind", "title"}
- Dịch nhiều câu một lượt (Google Dịch, bản web miễn phí):
    POST   .../api/translate  body {"q": ["câu 1", "câu 2", ...]}  -> {"t": ["bản dịch 1", ...]}
- Lưu dữ liệu người học ra thư mục youtube-listening/user-data/ (song song với localStorage của trình duyệt):
    GET    .../api/data                     -> {"lessons": [...], "progress": {id: {...}}, "notebook": {...}, "settings": {...}}
    PUT    .../api/data/lesson/<id>         (body: bài học JSON)   DELETE .../api/data/lesson/<id>
    PUT    .../api/data/progress/<id>       (body: tiến độ)        DELETE .../api/data/progress/<id>
    PUT    .../api/data/notebook            PUT .../api/data/settings      PUT .../api/data/groups

Cài thư viện một lần:  pip3 install youtube-transcript-api
Chạy:                  python3 youtube-listening/tools/server.py [--port 8000]
Xuất bài ra file:      python3 youtube-listening/tools/server.py --dump <link-youtube> > bai.json
                       (rồi vào "＋ Thêm video" → "Nhập bài đã xuất (.json)")
"""
import argparse
import json
import os
import re
import sys
import threading
import urllib.parse
import urllib.request
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

APP_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(APP_DIR, "user-data")
SAFE_ID = re.compile(r"^[\w.-]{1,100}$")
MAX_BODY = 30 * 1024 * 1024
_write_lock = threading.Lock()
REPO_DIR = os.path.dirname(APP_DIR)
APP_NAME = os.path.basename(APP_DIR)

try:
    from youtube_transcript_api import YouTubeTranscriptApi
except ImportError:  # server vẫn chạy, chỉ thiếu tính năng lấy phụ đề
    YouTubeTranscriptApi = None

EN_CODES = ["en", "en-US", "en-GB", "en-CA", "en-AU", "en-IN"]


def video_id(s):
    s = (s or "").strip()
    if re.fullmatch(r"[\w-]{11}", s):
        return s
    m = re.search(r"(?:youtu\.be/|[?&]v=|/(?:embed|shorts|live|v)/)([\w-]{11})", s)
    return m.group(1) if m else None


NOISE_PAREN = re.compile(
    r"\((?=[^)]*\b(?:music|musical|singing|sings?|song|humming|hums|instrumental|applause|clapping|claps|laugh\w*|"
    r"chuckl\w*|giggl\w*|cheer\w*|whistl\w*|inaudible|indistinct|sighs?|gasps?|cough\w*|sniff\w*|silence|noise|"
    r"background|crowd|audience|beep\w*|static|upbeat|dramatic|tense|soft|gentle)\b)[^)]*\)", re.I)


def clean_text(text):
    """Bỏ ghi chú không phải lời nói: [Music], [singing and music], (laughs), ♪, >>."""
    text = re.sub(r"\[[^\]]*\]", " ", text)
    text = NOISE_PAREN.sub(" ", text)
    text = re.sub(r"[♪♫♬♩🎵🎶]+", " ", text)
    text = re.sub(r"(^|\s)>>+", " >> ", text)  # giữ dấu đổi người nói để trình duyệt chia câu đúng
    text = re.sub(r"^\s*[-–—:]\s*", "", text)
    # giữ xuống dòng: trình duyệt dùng nó làm ranh giới khi chia câu
    text = "\n".join(x for x in (re.sub(r"[ \t]+", " ", ln).strip() for ln in text.split("\n")) if x)
    if re.search(r"[A-Za-z0-9À-ỹ]", text):
        return text
    return ">>" if ">>" in text else ""


def _rows(fetched):
    """Chuẩn hóa kết quả của cả bản thư viện cũ (list dict) và mới (FetchedTranscript)."""
    out = []
    for x in fetched:
        if isinstance(x, dict):
            start, dur, text = x.get("start", 0), x.get("duration", 0), x.get("text", "")
        else:
            start, dur, text = x.start, x.duration, x.text
        text = clean_text(text)
        if text:
            out.append({"start": round(start, 2), "end": round(start + (dur or 2), 2), "text": text})
    return out


def _list(vid):
    api = YouTubeTranscriptApi()
    if hasattr(api, "list"):
        return api.list(vid)
    return YouTubeTranscriptApi.list_transcripts(vid)


def video_title(vid):
    try:
        url = "https://www.youtube.com/oembed?format=json&url=" + urllib.parse.quote(
            "https://www.youtube.com/watch?v=" + vid, safe="")
        with urllib.request.urlopen(url, timeout=8) as r:
            return json.load(r).get("title")
    except Exception:
        return None


def get_transcript(vid):
    if YouTubeTranscriptApi is None:
        raise RuntimeError("Chưa cài thư viện: pip3 install youtube-transcript-api")
    tl = _list(vid)
    en_tr, en_kind = None, None
    try:
        en_tr, en_kind = tl.find_manually_created_transcript(EN_CODES), "manual"
    except Exception:
        try:
            en_tr, en_kind = tl.find_generated_transcript(EN_CODES), "auto"
        except Exception:
            raise RuntimeError("Video này không có phụ đề tiếng Anh.")
    en = _rows(en_tr.fetch())

    vi, vi_kind = None, None
    try:
        vi, vi_kind = _rows(tl.find_manually_created_transcript(["vi"]).fetch()), "manual"
    except Exception:
        try:
            if getattr(en_tr, "is_translatable", False):
                vi, vi_kind = _rows(en_tr.translate("vi").fetch()), "translated"
        except Exception:
            vi = None  # YouTube hay giới hạn bản dịch máy: bỏ qua, người học dịch sau trong app
    return {"videoId": vid, "title": video_title(vid), "en": en, "enKind": en_kind, "vi": vi, "viKind": vi_kind}


# ---------- Dịch theo câu ----------
GTX = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t"


def _gtx(batch):
    """Dịch một nhóm câu trong một lần gọi: nối bằng xuống dòng, tách lại theo dòng."""
    q = "\n".join(re.sub(r"\s+", " ", t) for t in batch)
    req = urllib.request.Request(
        GTX, data=urllib.parse.urlencode({"q": q}).encode("utf-8"),
        headers={"User-Agent": "Mozilla/5.0", "Content-Type": "application/x-www-form-urlencoded;charset=utf-8"})
    with urllib.request.urlopen(req, timeout=25) as r:
        data = json.loads(r.read().decode("utf-8"))
    text = "".join(seg[0] for seg in (data[0] or []) if seg and seg[0])
    lines = [x.strip() for x in text.split("\n")]
    if len(lines) == len(batch):
        return lines
    if len(batch) == 1:
        return [text.strip()]
    return [x for t in batch for x in _gtx([t])]  # số dòng lệch: dịch lẻ từng câu


def translate_many(texts):
    out, batch, size = [], [], 0
    for t in texts:
        if batch and (size + len(t) > 3500 or len(batch) >= 40):
            out += _gtx(batch)
            batch, size = [], 0
        batch.append(t)
        size += len(t) + 1
    if batch:
        out += _gtx(batch)
    return out


# ---------- Lưu dữ liệu người học ra file ----------
def _path(kind, item_id=None):
    """user-data/lessons/<id>.json · user-data/progress/<id>.json · user-data/notebook.json · user-data/settings.json"""
    if kind in ("lesson", "progress"):
        if not item_id or not SAFE_ID.match(item_id):
            raise ValueError("Mã không hợp lệ")
        folder = "lessons" if kind == "lesson" else "progress"
        return os.path.join(DATA_DIR, folder, item_id + ".json")
    if kind in ("notebook", "settings", "groups") and not item_id:
        return os.path.join(DATA_DIR, kind + ".json")
    raise ValueError("Loại dữ liệu không hợp lệ")


def _read_json(path, default=None):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return default


def _read_folder(folder):
    out = {}
    d = os.path.join(DATA_DIR, folder)
    if os.path.isdir(d):
        for name in sorted(os.listdir(d)):
            if name.endswith(".json"):
                v = _read_json(os.path.join(d, name))
                if v is not None:
                    out[name[:-5]] = v
    return out


def read_all():
    lessons = list(_read_folder("lessons").values())
    lessons.sort(key=lambda l: l.get("created") or 0, reverse=True)
    return {
        "dir": os.path.relpath(DATA_DIR, REPO_DIR),
        "lessons": lessons,
        "progress": _read_folder("progress"),
        "notebook": _read_json(os.path.join(DATA_DIR, "notebook.json"), {}),
        "settings": _read_json(os.path.join(DATA_DIR, "settings.json"), {}),
        "groups": _read_json(os.path.join(DATA_DIR, "groups.json"), []),
    }


def write_json(path, value):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = path + ".tmp"
    with _write_lock:
        with open(tmp, "w", encoding="utf-8") as f:
            json.dump(value, f, ensure_ascii=False, indent=1)
        os.replace(tmp, path)  # ghi file tạm rồi thay: không bao giờ để lại file hỏng nửa chừng


def delete_file(path):
    with _write_lock:
        if os.path.exists(path):
            os.remove(path)


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        if "/api/" in (self.path or ""):
            sys.stderr.write("[api] " + (fmt % args) + "\n")

    def _json(self, code, obj):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def end_headers(self):
        # YouTube cần Referer hợp lệ để cho phép nhúng video
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        super().end_headers()

    def do_GET(self):
        url = urllib.parse.urlparse(self.path)
        if url.path in ("/", ""):
            self.send_response(302)
            self.send_header("Location", "/" + APP_NAME + "/")
            self.end_headers()
            return
        if url.path.endswith("/api/ping"):
            return self._json(200, {"ok": True, "transcriptApi": YouTubeTranscriptApi is not None, "data": True})
        if url.path.endswith("/api/data"):
            return self._json(200, read_all())
        if url.path.endswith("/api/transcript"):
            q = urllib.parse.parse_qs(url.query)
            vid = video_id((q.get("v") or [""])[0])
            if not vid:
                return self._json(400, {"error": "Thiếu hoặc sai mã video."})
            try:
                return self._json(200, get_transcript(vid))
            except Exception as e:  # trả lỗi dễ hiểu cho người học
                msg = str(e).strip().split("\n")[0] or e.__class__.__name__
                if "blocked" in msg.lower() or "IpBlocked" in e.__class__.__name__ or "RequestBlocked" in e.__class__.__name__:
                    msg = "YouTube đang chặn yêu cầu từ mạng này. Thử lại sau, hoặc dán bản chép lời thủ công."
                elif "TranscriptsDisabled" in e.__class__.__name__:
                    msg = "Video đã tắt phụ đề."
                elif "VideoUnavailable" in e.__class__.__name__:
                    msg = "Video không tồn tại hoặc không xem được."
                return self._json(502, {"error": msg})
        return super().do_GET()

    def _data_target(self):
        """.../api/data/<kind>[/<id>] -> đường dẫn file, hoặc None nếu không phải API dữ liệu"""
        path = urllib.parse.urlparse(self.path).path
        m = re.search(r"/api/data/(lesson|progress|notebook|settings|groups)(?:/([^/]+))?$", path)
        if not m:
            return None
        return _path(m.group(1), urllib.parse.unquote(m.group(2)) if m.group(2) else None)

    def do_PUT(self):
        try:
            target = self._data_target()
            if not target:
                return self._json(404, {"error": "Không có API này"})
            n = int(self.headers.get("Content-Length") or 0)
            if n <= 0 or n > MAX_BODY:
                return self._json(413, {"error": "Dữ liệu rỗng hoặc quá lớn"})
            value = json.loads(self.rfile.read(n).decode("utf-8"))
            write_json(target, value)
            return self._json(200, {"ok": True})
        except ValueError as e:
            return self._json(400, {"error": str(e)})
        except OSError as e:
            return self._json(500, {"error": "Không ghi được file: " + str(e)})

    def do_POST(self):
        if urllib.parse.urlparse(self.path).path.endswith("/api/translate"):
            try:
                n = int(self.headers.get("Content-Length") or 0)
                if n <= 0 or n > MAX_BODY:
                    return self._json(413, {"error": "Dữ liệu rỗng hoặc quá lớn"})
                q = json.loads(self.rfile.read(n).decode("utf-8")).get("q") or []
                if not isinstance(q, list) or not all(isinstance(x, str) for x in q):
                    return self._json(400, {"error": "q phải là danh sách câu"})
                return self._json(200, {"t": translate_many(q)})
            except Exception as e:
                return self._json(502, {"error": "Dịch không thành công: " + (str(e) or e.__class__.__name__)})
        return self.do_PUT()  # navigator.sendBeacon (khi đóng trang) chỉ gửi được POST

    def do_DELETE(self):
        try:
            target = self._data_target()
            if not target:
                return self._json(404, {"error": "Không có API này"})
            delete_file(target)
            return self._json(200, {"ok": True})
        except ValueError as e:
            return self._json(400, {"error": str(e)})


def main():
    ap = argparse.ArgumentParser(description="Server luyện nghe YouTube")
    ap.add_argument("--port", type=int, default=8000)
    ap.add_argument("--host", default="127.0.0.1")
    ap.add_argument("--dump", metavar="LINK", help="In bài học JSON của video ra màn hình rồi thoát")
    ap.add_argument("--topic", default="general", help="Chủ đề khi dùng --dump (daily, food, travel, work…)")
    ap.add_argument("--data", help="Thư mục lưu dữ liệu người học (mặc định: youtube-listening/user-data)")
    args = ap.parse_args()
    if args.data:
        global DATA_DIR
        DATA_DIR = os.path.abspath(args.data)

    if args.dump:
        vid = video_id(args.dump)
        if not vid:
            sys.exit("Link YouTube không hợp lệ")
        t = get_transcript(vid)
        vi = t["vi"] or []
        cues = []
        for c in t["en"]:
            c["text"] = re.sub(r"\s+", " ", c["text"].replace(">>", " ").replace("\n", " ")).strip()
            if not c["text"]:
                continue
            mid_hits = [v["text"] for v in vi if c["start"] <= (v["start"] + v["end"]) / 2 < c["end"]]
            cues.append({"start": c["start"], "end": c["end"], "en": c["text"], "vi": " ".join(mid_hits)})
        lesson = {"id": "yt-" + vid, "title": t["title"] or vid, "topic": args.topic, "videoId": vid, "cues": cues}
        print(json.dumps(lesson, ensure_ascii=False, indent=1))
        return

    handler = partial(Handler, directory=REPO_DIR)
    srv = ThreadingHTTPServer((args.host, args.port), handler)
    print("Luyện nghe YouTube: http://localhost:%d/%s/" % (args.port, APP_NAME))
    print("Dữ liệu người học lưu tại: %s" % os.path.relpath(DATA_DIR, os.getcwd()))
    if YouTubeTranscriptApi is None:
        print("! Chưa có youtube-transcript-api: chỉ phục vụ trang, chưa lấy phụ đề tự động.")
        print("  Cài: pip3 install youtube-transcript-api")
    print("Nhấn Ctrl+C để dừng.")
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
