/* Bài demo: dùng giọng đọc máy (không có videoId), để thử mọi tính năng khi chưa nhập video YouTube.
   Bài từ YouTube có thêm videoId và mốc thời gian start/end (giây) cho từng câu. */
(window.YTL.LESSONS = window.YTL.LESSONS || []).push({
  id: 'demo-ordering-coffee',
  title: 'Ordering Coffee',
  vi: 'Gọi cà phê buổi sáng',
  topic: 'food',
  level: 'A1–A2',
  icon: '☕',
  speakers: { B: 'Barista', M: 'Minh' },
  cues: [
    { s: 'B', en: 'Good morning! What can I get for you today?', vi: 'Chào buổi sáng! Hôm nay anh dùng gì ạ?' },
    { s: 'M', en: "Hi! I'd like a medium latte, please.", vi: 'Chào bạn! Cho mình một ly latte cỡ vừa nhé.' },
    { s: 'B', en: 'Sure. Would you like that hot or iced?', vi: 'Vâng. Anh muốn uống nóng hay đá ạ?' },
    { s: 'M', en: "Iced, please. It's really hot outside today.", vi: 'Đá nhé. Hôm nay ngoài trời nóng quá.' },
    { s: 'B', en: 'It is! Do you want any syrup in it? We have vanilla and caramel.', vi: 'Đúng vậy! Anh có muốn thêm siro không? Bên em có vani và caramel.' },
    { s: 'M', en: "Hmm, I'll try caramel. Is it very sweet?", vi: 'Ừm, mình thử caramel. Nó có ngọt lắm không?' },
    { s: 'B', en: 'Not too sweet. I can add just one pump if you like.', vi: 'Không ngọt lắm đâu. Nếu anh thích, em chỉ cho một lần bơm thôi.' },
    { s: 'M', en: 'Perfect. And could I get one of those croissants as well?', vi: 'Tuyệt. Cho mình thêm một cái bánh sừng bò kia nữa được không?' },
    { s: 'B', en: 'Of course. Is that for here or to go?', vi: 'Tất nhiên rồi. Anh dùng ở đây hay mang đi ạ?' },
    { s: 'M', en: "To go, please. I'm running a bit late for work.", vi: 'Mang đi nhé. Mình đang hơi trễ giờ làm.' },
    { s: 'B', en: "No problem. That'll be seven fifty.", vi: 'Không sao ạ. Của anh hết bảy đô năm mươi.' },
    { s: 'M', en: 'Can I pay by card?', vi: 'Mình trả bằng thẻ được không?' },
    { s: 'B', en: 'Yes, just tap it here. Would you like a receipt?', vi: 'Được ạ, anh chạm thẻ vào đây. Anh có lấy hóa đơn không ạ?' },
    { s: 'M', en: 'No, thanks. Have a nice day!', vi: 'Không cần đâu, cảm ơn. Chúc bạn một ngày tốt lành!' },
    { s: 'B', en: 'You too! Your order will be ready in a few minutes.', vi: 'Anh cũng vậy! Đồ của anh sẽ xong trong vài phút nữa.' }
  ],
  vocab: [
    { w: 'latte', ipa: '/ˈlɑːteɪ/', pos: 'n', vi: 'cà phê latte (espresso + nhiều sữa nóng)' },
    { w: 'iced', ipa: '/aɪst/', pos: 'adj', vi: 'có đá, ướp lạnh' },
    { w: 'syrup', ipa: '/ˈsɪrəp/', pos: 'n', vi: 'siro (vani, caramel…)' },
    { w: 'pump', ipa: '/pʌmp/', pos: 'n', vi: 'một lần bơm (siro)' },
    { w: 'croissant', ipa: '/krəˈsɑːnt/', pos: 'n', vi: 'bánh sừng bò' },
    { w: 'receipt', ipa: '/rɪˈsiːt/', pos: 'n', vi: 'hóa đơn, biên lai (chữ p câm)' },
    { w: 'tap', ipa: '/tæp/', pos: 'v', vi: 'chạm (thẻ vào máy để trả tiền)' },
    { w: 'for here or to go', pos: 'cụm', vi: 'dùng tại chỗ hay mang đi?' },
    { w: 'running late', pos: 'cụm', vi: 'đang bị muộn' },
    { w: "that'll be", pos: 'cụm', vi: 'tổng cộng là… (khi tính tiền)' }
  ],
  grammar: [
    {
      t: 'Gọi món lịch sự: I\'d like… / Could I get…?',
      form: "I'd like + món  ·  Could I get + món?  ·  I'll have / I'll try + món",
      note: '**I\'d like** và **Could I get** lịch sự hơn **I want**. **I\'ll have / I\'ll try** dùng khi vừa chọn xong món.',
      ex: [["I'd like a medium latte, please.", 'Cho tôi một latte cỡ vừa.'], ['Could I get a croissant?', 'Cho tôi một bánh sừng bò được không?']],
      re: "I'd like|could I get|I'll (?:have|try)"
    }
  ]
});
