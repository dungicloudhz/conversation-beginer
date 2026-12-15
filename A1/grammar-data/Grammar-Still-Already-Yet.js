/* Cách dùng từ thông dụng: still / already / yet (và any more / no longer). Hiển thị bởi grammar-lesson.js. */
window.A1_GRAMMAR = {
  icon: "⏳",
  short: "still / already / yet",
  hero: ["still · already · yet", "vẫn · đã … rồi · chưa / … chưa?"],
  desc: "Ba từ nhỏ này giúp bạn nói về **thời điểm so với mong đợi**: **still** = **vẫn** (chưa thay đổi), **already** = **đã … rồi** (sớm hơn mong đợi), **yet** = **chưa** / **… chưa?** (việc mong đợi chưa xảy ra). Người Việt nói “rồi”, “chưa”, “vẫn” liên tục, nên nắm vững ba từ này sẽ giúp câu tiếng Anh tự nhiên hơn rất nhiều.",
  chips: ["still = vẫn", "already = đã … rồi", "yet = chưa", "Vị trí trong câu", "not any more"],
  goal: [
    "Dùng **still** để nói việc **vẫn tiếp diễn**: “I'm **still** at work.”, “Do you **still** live in Hue?”",
    "Dùng **already** cho việc **đã xảy ra (sớm hơn dự kiến)**: “I've **already** eaten.”",
    "Dùng **yet** trong câu hỏi và phủ định: “Have you eaten **yet**?”, “I haven't finished **yet**.”",
    "Đặt ba từ ở **đúng vị trí** trong câu.",
    "Dùng **not … any more** để nói việc **không còn nữa**."
  ],
  sections: [
    { nav: "🔄 still", title: "still = vẫn (chưa thay đổi)", sub: "I'm still hungry · Do you still work there? · It's still raining",
      intro: [
        "**still** nói một việc, một trạng thái **vẫn đang tiếp diễn**, chưa kết thúc, thường **lâu hơn mong đợi**.",
        "Vị trí: **sau be / trợ động từ**, **trước động từ thường**. Trong câu phủ định, still đứng **trước** trợ động từ phủ định: I **still** don't understand."
      ],
      formulas: [
        { f: "S + be + still …   /   S + still + V   /   S + still + don't / can't + V",
          mean: "**vẫn**.",
          parts: [
            ["sau be", "I'm **still** tired. It's **still** raining."],
            ["trước động từ thường", "She **still** lives with her parents."],
            ["câu hỏi", "Are you **still** at the office? Do you **still** play football?"],
            ["phủ định", "still đứng **trước** don't / can't: I **still** don't know. He **still** hasn't called."]
          ],
          use: "khi hỏi thăm sau một thời gian (“Do you still work at the bank?”), than phiền việc kéo dài (“It's still raining!”), nói mình chưa hiểu (“I still don't understand.”).",
          note: "Phủ định với still nhấn mạnh sự **bực bội, sốt ruột**: “He **still** hasn't paid me!” (Anh ấy **vẫn** chưa trả tiền tôi!).",
          ex: [["Are you still at work? It's nine o'clock!", "Bạn vẫn ở chỗ làm à? Chín giờ rồi đấy!"], ["My grandmother is ninety, but she still cooks every day.", "Bà tôi chín mươi tuổi nhưng vẫn nấu ăn mỗi ngày."], ["Do you still live in Da Nang?", "Bạn vẫn sống ở Đà Nẵng chứ?"], ["Sorry, I still don't understand.", "Xin lỗi, tôi vẫn chưa hiểu."], ["It's still raining. Let's wait a bit.", "Trời vẫn đang mưa. Chờ một chút đi."]] }
      ],
      mistakes: [
        ["I am tired still.", "I am still tired.", "still đứng **sau be**."],
        ["She lives still with her parents.", "She still lives with her parents.", "still đứng **trước động từ thường**."],
        ["I don't still understand.", "I still don't understand.", "Phủ định: still đứng **trước** don't."]
      ],
      talk: { title: "TÌNH HUỐNG: GỌI ĐIỆN BUỔI TỐI", turns: [
        ["A", "Are you still at the office?", "Bạn vẫn ở văn phòng à?"],
        ["B", "Yes, I'm still working on the report.", "Ừ, mình vẫn đang làm báo cáo."],
        ["A", "Is the boss still there too?", "Sếp vẫn ở đó à?"],
        ["B", "Yes, and he still wants more changes!", "Ừ, và sếp vẫn muốn sửa thêm!"]
      ] },
      tip: "**still** = vẫn. Vị trí: sau **be**, trước **động từ thường**, trước **don't / can't**." },

    { nav: "✅ already", title: "already = đã … rồi (sớm hơn mong đợi)", sub: "I've already eaten · She's already left · Are you leaving already?",
      intro: [
        "**already** nói một việc **đã xảy ra rồi**, thường **sớm hơn** người nói nghĩ hoặc trước một thời điểm nào đó. Hay dùng với **thì hiện tại hoàn thành**.",
        "Vị trí: **giữa have / has và V3**, hoặc **sau be**. Đặt **cuối câu** khi muốn thể hiện **ngạc nhiên**."
      ],
      formulas: [
        { f: "S + have / has + already + V3   /   S + be + already + …",
          mean: "**đã … rồi**.",
          parts: [
            ["have + already + V3", "I've **already** eaten. She's **already** left."],
            ["sau be", "It's **already** ten o'clock! The shop is **already** closed."],
            ["cuối câu (ngạc nhiên)", "Are you leaving **already**? (Bạn về rồi à? Sớm thế!)"],
            ["kiểu Mỹ", "I **already** ate. (quá khứ đơn)"]
          ],
          use: "khi từ chối lời mời ăn (“No, thanks. I've already eaten.”), báo đã làm xong, ngạc nhiên vì thời gian trôi nhanh.",
          note: "Người Việt nói “rồi” ở cuối câu (“Tôi ăn **rồi**”), nên hay dịch “I ate already”. Tự nhiên nhất là “I've **already** eaten.” (already ở giữa).",
          ex: [["No, thanks. I've already had lunch.", "Không, cảm ơn. Tôi ăn trưa rồi."], ["Hurry up! The film has already started.", "Nhanh lên! Phim bắt đầu rồi."], ["It's already midnight. Let's go to bed.", "Đã nửa đêm rồi. Đi ngủ thôi."], ["You're leaving already? Stay for some cake!", "Bạn về rồi à? Ở lại ăn bánh đã!"], ["I've already told you three times!", "Tôi đã nói với bạn ba lần rồi!"]] }
      ],
      mistakes: [
        ["I already have eaten.", "I have already eaten.", "already đứng **giữa** have và V3."],
        ["I haven't already finished.", "I haven't finished yet.", "Phủ định dùng **yet**, không dùng already."]
      ],
      talk: { title: "TÌNH HUỐNG: ĐẾN MUỘN", turns: [
        ["A", "Sorry I'm late! Has the meeting started?", "Xin lỗi tôi đến muộn! Cuộc họp bắt đầu chưa?"],
        ["B", "Yes, it's already started. They've already discussed the budget.", "Rồi, đã bắt đầu rồi. Họ đã bàn xong ngân sách rồi."],
        ["A", "Oh no. Is it already eleven?", "Ôi không. Đã mười một giờ rồi à?"],
        ["B", "Yes! Come in quickly.", "Đúng thế! Vào nhanh đi."]
      ] },
      tip: "Khẳng định “**rồi**” → **already** (giữa have và V3)." },

    { nav: "❓ yet", title: "yet = chưa (phủ định) / … chưa? (câu hỏi)", sub: "Have you finished yet? · I haven't eaten yet · Not yet",
      intro: [
        "**yet** dùng cho việc **người nói mong đợi sẽ xảy ra** nhưng **chưa** xảy ra (hoặc hỏi xem đã xảy ra chưa). Chỉ dùng trong **câu hỏi** và **câu phủ định**.",
        "Vị trí: **cuối câu**. Trả lời ngắn: **Not yet.** (Chưa.)"
      ],
      formulas: [
        { f: "Have you + V3 + … yet?   /   S + haven't + V3 + … yet",
          mean: "**… chưa? / chưa …**",
          parts: [
            ["câu hỏi", "Have you eaten **yet**? (Bạn ăn chưa?) Has the bus come **yet**?"],
            ["phủ định", "I haven't finished **yet**. (Tôi chưa xong.)"],
            ["trả lời ngắn", "**Not yet.** (Chưa.) / Yes, I have. / No, I haven't."],
            ["kiểu Mỹ", "Did you eat **yet**? (quá khứ đơn)"]
          ],
          use: "khi hỏi thăm (“Have you eaten yet?” – câu hỏi rất Việt Nam!), hỏi tiến độ công việc, nói việc chưa làm.",
          note: "Câu chào kiểu Việt “**Ăn cơm chưa?**” dịch đúng là “**Have you eaten yet?**”. Nhớ đặt **yet** ở **cuối** câu. Không dùng yet trong câu khẳng định: không nói “I have finished yet”.",
          ex: [["Have you eaten yet?", "Bạn ăn cơm chưa?"], ["Has the parcel arrived yet? – Not yet.", "Bưu kiện đến chưa? – Chưa."], ["I haven't finished my homework yet.", "Con chưa làm xong bài tập."], ["Have you seen the new Marvel film yet?", "Bạn xem phim Marvel mới chưa?"], ["The shop isn't open yet. It opens at nine.", "Cửa hàng chưa mở. Chín giờ mới mở."]] }
      ],
      mistakes: [
        ["I have finished yet.", "I have already finished.", "Khẳng định dùng **already**; yet chỉ dùng trong câu hỏi, phủ định."],
        ["Have you yet eaten?", "Have you eaten yet?", "yet đứng **cuối câu**."],
        ["Did you eat? – Not still.", "Have you eaten? – Not yet.", "Trả lời “chưa”: **Not yet.**"]
      ],
      talk: { title: "TÌNH HUỐNG: TRƯA Ở VĂN PHÒNG", turns: [
        ["A", "Have you had lunch yet?", "Bạn ăn trưa chưa?"],
        ["B", "Not yet. I haven't finished this email yet.", "Chưa. Mình chưa viết xong cái email này."],
        ["A", "OK. I've already ordered some bánh mì. Do you want one?", "Ừ. Mình đặt bánh mì rồi. Bạn ăn một cái không?"],
        ["B", "Yes, please! Has it arrived yet?", "Có, cảm ơn! Đến chưa?"],
        ["A", "Not yet. It's still on the way.", "Chưa. Vẫn đang trên đường."]
      ] },
      tip: "Hỏi “**… chưa?**” và nói “**chưa …**” → **yet** ở **cuối câu**. Trả lời “Chưa.” → **Not yet.**" },

    { nav: "📊 So sánh", title: "Tổng kết: still · already · yet · not any more", sub: "Bốn từ chỉ thời gian so với mong đợi",
      intro: [
        "Bảng dưới đây giúp bạn so sánh nhanh. Thêm một cấu trúc nữa: **not … any more / any longer** = **không còn … nữa** (trước kia có, bây giờ không)."
      ],
      table: { head: ["Từ", "Nghĩa", "Loại câu", "Vị trí", "Ví dụ"], say: [4],
        rows: [
          ["still", "vẫn", "khẳng định, câu hỏi, (phủ định)", "giữa câu", "I'm still waiting."],
          ["already", "đã … rồi", "khẳng định, (câu hỏi ngạc nhiên)", "giữa câu / cuối câu", "I've already paid."],
          ["yet", "chưa / … chưa?", "câu hỏi, phủ định", "cuối câu", "Have you paid yet?"],
          ["not … any more", "không còn … nữa", "phủ định", "cuối câu", "I don't smoke any more."]
        ] },
      formulas: [
        { f: "S + don't / doesn't + V + … any more",
          mean: "**không còn … nữa**.",
          parts: [
            ["any more / anymore", "cuối câu: I don't live there **any more**."],
            ["no longer", "trang trọng hơn, đứng giữa câu: I **no longer** live there."],
            ["đối lập với still", "Do you **still** play tennis? – No, I don't play **any more**."]
          ],
          use: "khi nói về thay đổi trong cuộc sống: chuyển nhà, bỏ thói quen, đổi việc.",
          note: "Người Việt hay nói “I not smoke more”. Đúng: “I **don't** smoke **any more**.”",
          ex: [["I don't live in Hanoi any more. I moved to Saigon.", "Tôi không còn sống ở Hà Nội nữa. Tôi chuyển vào Sài Gòn rồi."], ["Do you still play the guitar? – Not any more.", "Bạn vẫn chơi ghi-ta chứ? – Không còn nữa."], ["He doesn't work here any more.", "Anh ấy không còn làm ở đây nữa."]] }
      ],
      mistakes: [
        ["I don't smoke more.", "I don't smoke any more.", "không còn nữa: **not … any more**."],
        ["Are you yet at home?", "Are you still at home?", "“vẫn” = **still**."],
        ["I still haven't finished already.", "I still haven't finished. / I haven't finished yet.", "Không trộn still / yet / already như vậy."]
      ],
      talk: { title: "TÌNH HUỐNG: GẶP LẠI BẠN SAU 5 NĂM", turns: [
        ["A", "Do you still work at the hotel?", "Bạn vẫn làm ở khách sạn à?"],
        ["B", "No, I don't work there any more. I've already started my own café!", "Không, mình không làm ở đó nữa. Mình đã mở quán cà phê riêng rồi!"],
        ["A", "Wow! Have you got married yet?", "Ồ! Bạn lập gia đình chưa?"],
        ["B", "Not yet! I'm still single.", "Chưa! Mình vẫn độc thân."]
      ] },
      tip: "**still** = vẫn còn · **already** = rồi · **yet** = chưa · **not any more** = không còn nữa." }
  ],
  speak: [
    { q: "Have you had breakfast yet?", vi: "Bạn ăn sáng chưa?", hint: "Trả lời bằng **Yes, I've already…** hoặc **Not yet.**",
      answers: [["Yes, I've already had breakfast. I had phở.", "Rồi, tôi ăn sáng rồi. Tôi ăn phở."], ["Not yet. I'll have something after this.", "Chưa. Lát nữa tôi sẽ ăn gì đó."]] },
    { q: "Do you still live in your hometown?", vi: "Bạn vẫn sống ở quê chứ?", hint: "Dùng **still** hoặc **not … any more**.",
      answers: [["Yes, I still live there with my parents.", "Có, tôi vẫn sống ở đó với bố mẹ."], ["No, I don't live there any more. I moved to Hanoi.", "Không, tôi không còn sống ở đó nữa. Tôi chuyển ra Hà Nội rồi."]] },
    { q: "What haven't you done yet this week?", vi: "Tuần này bạn còn việc gì chưa làm?", hint: "Dùng **I haven't + V3 + yet**.",
      answers: [["I haven't cleaned my room yet.", "Tôi chưa dọn phòng."], ["I haven't called my grandmother yet.", "Tôi chưa gọi điện cho bà."]] },
    { q: "Is there something you still can't do in English?", vi: "Có điều gì bạn vẫn chưa làm được bằng tiếng Anh?", hint: "Dùng **I still can't…**",
      answers: [["I still can't understand fast speakers.", "Tôi vẫn chưa hiểu được người nói nhanh."], ["I still can't write long emails, but I'm practising.", "Tôi vẫn chưa viết được email dài, nhưng tôi đang luyện."]] },
    { q: "What did you use to do but don't do any more?", vi: "Việc gì trước đây bạn làm mà giờ không còn làm nữa?", hint: "Dùng **I don't … any more**.",
      answers: [["I don't play video games any more.", "Tôi không còn chơi điện tử nữa."], ["I don't drink soft drinks any more.", "Tôi không còn uống nước ngọt nữa."]] }
  ],
  exercises: [
    { title: "Phần 1: Điền still / already / yet / any more", items: [
      { q: "Have you finished your homework ___?", a: ["yet"], hint: "… chưa?" },
      { q: "I've ___ seen this film. Let's watch something else.", a: ["already"], hint: "rồi" },
      { q: "It's ten o'clock and he's ___ in bed!", a: ["still"], hint: "vẫn" },
      { q: "I haven't paid the bill ___.", a: ["yet"], hint: "chưa" },
      { q: "She doesn't work here any ___.", a: ["more"], hint: "không còn nữa" },
      { q: "Sorry, I ___ don't understand.", a: ["still"], hint: "vẫn chưa" },
      { q: "Is it six o'clock ___? Time flies!", a: ["already"], hint: "đã … rồi (ngạc nhiên)" },
      { q: "Has the bus come? – Not ___.", a: ["yet"], hint: "Chưa." }
    ] },
    { title: "Phần 2: Chọn câu đúng", items: [
      { q: "“Bạn ăn cơm chưa?”", options: ["Have you eaten yet?", "Have you eaten already?", "Have you yet eaten?"], a: 0, why: "Hỏi “… chưa?” → **yet** cuối câu." },
      { q: "“Tôi đã gửi email rồi.”", options: ["I've sent the email yet.", "I've already sent the email.", "I already have sent the email."], a: 1, why: "**have + already + V3**." },
      { q: "“Cô ấy vẫn sống với bố mẹ.”", options: ["She lives still with her parents.", "She still lives with her parents.", "She yet lives with her parents."], a: 1, why: "still đứng **trước động từ thường**." },
      { q: "“Tôi không còn hút thuốc nữa.”", options: ["I don't smoke more.", "I don't smoke any more.", "I still don't smoke."], a: 1, why: "**not … any more**." },
      { q: "“Tôi vẫn chưa nhận được hàng.”", options: ["I still haven't received the parcel.", "I haven't still received the parcel.", "I haven't received the parcel still yet."], a: 0, why: "Phủ định: still đứng **trước** haven't." }
    ] }
  ],
  vocab: [["still", "vẫn"], ["I'm still waiting.", "Tôi vẫn đang đợi."], ["I still don't understand.", "Tôi vẫn chưa hiểu."], ["already", "đã … rồi"], ["I've already eaten.", "Tôi ăn rồi."], ["…already?", "… rồi à? (ngạc nhiên)"], ["yet", "chưa / … chưa?"], ["Have you eaten yet?", "Bạn ăn chưa?"], ["Not yet.", "Chưa."], ["not … any more", "không còn … nữa"], ["no longer", "không còn (trang trọng)"]],
  tips: [
    "Chào bạn bè kiểu Việt bằng tiếng Anh: “**Have you eaten yet?**”",
    "Nhớ vị trí: **still / already** ở **giữa** câu, **yet / any more** ở **cuối** câu.",
    "Mỗi tối, liệt kê ba việc **already** làm và ba việc **haven't … yet**.",
    "Khi chưa hiểu bài, đừng ngại nói “Sorry, I **still** don't understand.”"
  ]
};
