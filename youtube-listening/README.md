# 🎬 Luyện nghe giao tiếp qua YouTube

Dán link video YouTube, lấy phụ đề rồi luyện theo từng câu. Web tĩnh (HTML/CSS/JS thuần, không cần build), dữ liệu lưu trong trình duyệt (localStorage).

## Chạy

```bash
pip3 install youtube-transcript-api        # một lần, để tự lấy phụ đề từ link
python3 youtube-listening/tools/server.py  # từ thư mục gốc của repo
# mở http://localhost:8000  (tự chuyển tới /youtube-listening/)
```

- Không cài thư viện vẫn chạy được: chỉ không có nút **⚡ Lấy phụ đề tự động**, bạn dán phụ đề thủ công.
- Nên mở qua server thay vì nhấp đúp `index.html`: YouTube thường chặn video nhúng trong trang mở từ `file://`.
- Đổi cổng: `--port 9000`. Dùng thư mục dữ liệu khác: `--data /đường/dẫn`. Xuất một video ra file bài học: `--dump <link> --topic food > bai.json`.

## Tính năng

| Tab | Nội dung |
|---|---|
| 📜 **Phụ đề** | Phụ đề song ngữ tự cuộn theo video; bấm câu để nghe lại; bấm từ để xem nghĩa, nghe phát âm, lưu sổ từ; tìm kiếm; sửa câu (phụ đề tự động hay sai); dịch tự động các câu còn thiếu; xuất SRT song ngữ |
| 🗣️ **Shadowing** | Nghe một câu → nói theo → máy chấm từng từ (nhận dạng giọng nói của Chrome/Edge/Safari); ghi âm và nghe so sánh "Gốc → Tôi"; chế độ tự động: nghe, chờ một khoảng để bạn nhắc lại, rồi sang câu tiếp |
| 🧩 **Điền từ** | Che từ quan trọng (ưu tiên từ vựng của bài), 3 mức Dễ/Vừa/Khó; gợi ý chữ cái đầu + độ dài, mở thêm từng chữ, ngân hàng từ, xem nghĩa câu |
| ⌨️ **Chính tả** | Gõ lại cả câu; gợi ý từ khi đang gõ (Tab để chọn, 3 mức: tắt / từ cả bài / từ trong câu); khung chữ cái đầu; hiện từ tiếp theo (Ctrl+H); nghe chậm; chấm từng từ: đúng, sai chính tả nhẹ, sai, thiếu, thừa |
| 📚 **Từ vựng** | Từ và cụm từ quan trọng theo chủ đề (kho riêng ~400 từ + ~70 cụm, cộng **~1.300 từ và ~460 cụm/mẫu câu lấy từ thư mục A1**, kèm phiên âm IPA, câu ví dụ A1 và link mở bài A1 tương ứng) kèm câu ví dụ trong video; ôn nhanh bằng trắc nghiệm nghĩa / nghe chọn từ; danh sách "từ nên tra thêm" |
| 📐 **Ngữ pháp** | Tự nhận diện 43 cấu trúc (thì, modal, câu điều kiện, so sánh, câu hỏi, bị động…) có công thức, giải thích tiếng Việt, ví dụ và các câu tương ứng trong video; mỗi cấu trúc kèm phần **bài A1** (công thức, lỗi hay gặp, mẹo, nút mở đúng mục trong bài ngữ pháp A1) |

Dùng chung: **🎤 karaoke**: đang phát tới từ nào thì từ đó sáng lên (phụ đề dưới video, danh sách phụ đề, Shadowing). Với video YouTube, thời điểm từng từ được ước lượng theo độ dài từ trong câu; với giọng đọc máy thì theo đúng từ đang đọc. Video và phụ đề cố định bên trái; chọn phụ đề **Song ngữ / EN / VI / Ẩn**; tốc độ 0.5×–1.25×; lặp câu; tiến độ từng câu (ô xanh/vàng) cho từng bài; **⭐ Sổ từ** ôn theo hộp Leitner, xuất CSV cho Anki/Quizlet; xuất/nhập bài học dạng JSON.

Phím tắt trong bài: `Space` phát/dừng · `←` `→` đổi câu · `R` nghe lại · `L` lặp · `K` bật/tắt karaoke · `S` đổi phụ đề · `1`–`6` chuyển tab · `Esc` (khi đang gõ) nghe lại câu.

## Nhóm bài học

- **Thư viện**: hàng **📁 Nhóm** để lọc (Tất cả · từng nhóm · Chưa xếp nhóm · Bài demo), bên dưới lọc thêm theo chủ đề. Nhóm đang chọn có ✏️ đổi tên, 🗑 xóa nhóm (bài vẫn giữ, chỉ thành "Chưa xếp nhóm").
- **Chuyển nhóm**: rê chuột lên một bài → 📁; hoặc **☑️ Chọn nhiều** → bấm chọn các bài → **📁 Chuyển vào nhóm…** (có **＋ Nhóm mới…** ngay trong menu).
- **Thêm video**: ô **📁 Nhóm** (gợi ý nhóm có sẵn, gõ tên mới để tạo nhóm), mặc định là nhóm đang xem ở Thư viện.
- **Trong bài**: dưới tiêu đề có tên nhóm (bấm để đổi nhóm) và ◀ 2/5 ▶ để chuyển sang bài trước/sau cùng nhóm. Góc phải dưới có **nút nổi ▶** thu gọn (viền = tiến độ cả nhóm, số nhỏ = vị trí bài); rê chuột vào (điện thoại: chạm lần đầu) thì mở to hiện bài tiếp theo. Bấm nút (hoặc phím <kbd>N</kbd>) mở **trang chuyển bài**: thanh tiến độ từng bài, bài đang học, thẻ lớn **⏭ Bài tiếp theo** với nút *Học bài tiếp theo* (ở bài cuối sẽ gợi ý bài chưa xong, xong hết thì chúc mừng 🎉) và danh sách mọi bài trong nhóm. Đóng bằng ✕, <kbd>Esc</kbd> hoặc bấm ra ngoài.

## Dữ liệu được lưu ở đâu

Lưu ở **hai nơi cùng lúc**:

1. **Trình duyệt** (localStorage, khóa `ytl:*`): nhanh, dùng ngay.
2. **Thư mục `youtube-listening/user-data/`** (khi chạy qua `tools/server.py`), tự ghi sau mỗi thay đổi:

```
user-data/
├── lessons/<mã-bài>.json    # mỗi video một file: link, phụ đề Anh–Việt, chủ đề
├── progress/<mã-bài>.json   # tiến độ chính tả / điền từ / shadowing
├── notebook.json            # sổ từ
├── groups.json              # danh sách & thứ tự nhóm
└── settings.json            # tốc độ, chế độ phụ đề, karaoke…
```

Khi mở app, thứ gì trình duyệt **chưa có** sẽ được nạp từ thư mục (bài học, tiến độ, cài đặt; sổ từ thì gộp những từ còn thiếu). Nên xóa dữ liệu trình duyệt, đổi trình duyệt hay chép thư mục sang máy khác đều khôi phục lại được. Xóa bài trong app thì file cũng bị xóa. Mở app không qua server (file://) thì chỉ lưu trong trình duyệt.

## Thêm video không qua server

1. Trên YouTube: **…Thêm** dưới video → **Hiện bản chép lời** → bôi đen tất cả → copy.
2. Vào **＋ Thêm video**, dán link và bản chép lời (giữ nguyên các mốc `0:03`), hoặc mở file `.srt` / `.vtt`.
3. Bản tiếng Việt không bắt buộc: dán file có thời gian, hoặc mỗi dòng một câu, hoặc dịch sau trong tab Phụ đề.
   - **Có 2 file SRT (Anh + Việt)**: mở từng file bằng 📂. Bản Việt được ghép vào từng đoạn tiếng Anh theo thời gian; nếu file Việt không có mốc thời gian dùng được (vd. mọi dòng đều `00:00:00,000`) thì ghép **theo thứ tự đoạn** (đoạn 1 ↔ đoạn 1…). Sau đó khi chia thành câu hoàn chỉnh, bản Việt đi theo các đoạn tạo nên câu.
   - Mở file Việt sẽ tự **bỏ chọn** "Dịch tiếng Việt theo từng câu" để không dịch máy đè lên bản của bạn (ô xem trước sẽ cảnh báo nếu bạn bật lại).

## Dịch vụ online (chỉ gọi khi bạn bấm nút)

- **🇻🇳 Dịch** / **🌐 Dịch câu còn thiếu**: MyMemory (miễn phí, giới hạn ~5.000 từ/ngày).
- **📖 Từ điển**: dictionaryapi.dev (định nghĩa Anh–Anh, phiên âm, audio).
- Phụ đề lấy qua server cục bộ bằng `youtube-transcript-api`. YouTube đôi khi chặn khi gọi nhiều: chờ một lúc hoặc dán tay.

## Cấu trúc

```
youtube-listening/
├── index.html              # trang duy nhất, nạp các script theo thứ tự
├── css/app.css
├── js/
│   ├── util.js             # DOM, lưu trữ, tách từ, so khớp câu (diff), giọng đọc, dịch, từ điển
│   ├── parsers.js          # SRT/VTT/bản chép lời/JSON → câu; ghép bản Việt; gộp đoạn ngắn
│   ├── player.js           # YouTube IFrame API + giọng đọc máy, phát từng câu theo mốc thời gian
│   ├── analyzer.js         # tìm từ vựng, cụm từ, ngữ pháp trong phụ đề
│   ├── word-popup.js       # popup nghĩa từ + sổ từ (Leitner)
│   ├── lesson.js           # màn hình bài học, điều khiển chung, phím tắt
│   ├── tabs/               # transcript, shadow, cloze, dictation, vocab, grammar
│   ├── views.js            # Thư viện, Thêm video, Sổ từ
│   └── app.js              # kho bài học + điều hướng #/...
├── data/
│   ├── vocab-bank.js       # từ vựng theo chủ đề + cụm giao tiếp (thêm từ ở đây)
│   ├── grammar-patterns.js # mẫu ngữ pháp (regex + giải thích)
│   ├── a1-vocab.js         # TỰ SINH từ thư mục A1: từ vựng, cụm, IPA, ví dụ
│   ├── a1-grammar.js       # TỰ SINH từ A1/grammar-data: công thức, lỗi hay gặp, mẹo
│   └── lessons/            # bài demo (giọng đọc máy)
├── tools/build-a1-data.js  # tạo data/a1-*.js từ dữ liệu A1
└── tools/server.py         # server tĩnh + API lấy phụ đề
```

Thêm bài có sẵn: tạo file trong `data/lessons/` theo mẫu `demo-ordering-coffee.js` (thêm `videoId` và `start`/`end` cho từng câu nếu là video YouTube) rồi thêm thẻ `<script>` vào `index.html`.

## Dữ liệu từ thư mục A1

Từ vựng và ngữ pháp được bổ sung từ các bài trong `A1/`:

| Nguồn A1 | Lấy gì |
|---|---|
| `cheatsheet-data/*.js` | từ vựng + nghĩa của từng bài, mẫu câu ngắn |
| `extra-data/*.js`, `vocab-data/master-cheat-sheet-ipa.js` | phiên âm IPA, loại từ |
| `vocab-data/advanced-vocabulary.js` | từ/cụm nâng cao + câu ví dụ, thành ngữ |
| `vocab-data/master-vocabulary.js` | mục từ theo chủ đề + câu ví dụ |
| `grammar-data/*.js` | công thức, lỗi hay gặp, mẹo của từng mục ngữ pháp |

Mỗi bài A1 được xếp vào một chủ đề của app (Food & Drinks → Ăn uống, Travel → Du lịch…). Từ quá thông dụng (go, have, people…) và mục có tên riêng bị bỏ qua. Mẫu câu chấp nhận cả dạng rút gọn (I'm ↔ I am, didn't ↔ did not).

Khi sửa/thêm dữ liệu trong `A1/`, chạy lại (cần Node.js):

```bash
node youtube-listening/tools/build-a1-data.js
```

