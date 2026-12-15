/* Cách dùng từ thông dụng: say / tell / speak / talk. Hiển thị bởi grammar-lesson.js. */
window.A1_GRAMMAR = {
  icon: "🗣️",
  short: "say, tell, speak, talk",
  hero: ["Phân biệt say, tell, speak, talk", "say something · tell someone · speak English · talk to"],
  desc: "Cả bốn từ đều liên quan đến “**nói**”, và người Việt nhầm chúng rất nhiều. Tóm tắt: **say** + **lời nói** (say hello); **tell** + **người nghe** (tell me); **speak** + **ngôn ngữ** hoặc nói trang trọng (speak English); **talk** = **trò chuyện, nói chuyện** qua lại (talk to a friend). Học xong bài này bạn sẽ không còn nói “say me” hay “speak with me about”.",
  chips: ["say + lời", "tell + người", "speak + ngôn ngữ", "talk to / about", "Cụm cố định"],
  goal: [
    "Dùng **say** + lời nói: “**Say** hello.”, “What did he **say**?”",
    "Dùng **tell** + người: “**Tell me** about your trip.”, “She **told me** the news.”",
    "Dùng **speak** cho ngôn ngữ, điện thoại, nói trang trọng: “Do you **speak** English?”",
    "Dùng **talk** cho trò chuyện: “Can I **talk to** you?”, “We **talked about** the film.”",
    "Thuộc các cụm cố định: **tell the truth, tell a story, tell a lie, say sorry, say goodbye**."
  ],
  sections: [
    { nav: "💬 say", title: "say + lời nói", sub: "say hello · say sorry · What did you say?",
      intro: [
        "**say** tập trung vào **lời được nói ra**. Sau say là **chính lời nói** (hello, sorry, yes…) hoặc **mệnh đề**. Dạng: **say – said – said** (đọc /sed/).",
        "Nếu muốn thêm người nghe, dùng **say + lời + to + người**: say sorry **to** her. **Không** nói “say me”."
      ],
      formulas: [
        { f: "say + lời / say (that) + mệnh đề / say + lời + to + người",
          mean: "**nói (lời gì)**.",
          parts: [
            ["say + từ, câu", "**say** hello / goodbye / sorry / thank you / yes / no"],
            ["say (that) + S + V", "He **said (that)** he was tired."],
            ["say + lời + to + người", "**Say** hello **to** your mum for me."],
            ["câu hỏi", "**What did you say?** (Bạn vừa nói gì?) **How do you say** “cảm ơn” in English?"]
          ],
          use: "khi chào, xin lỗi, hỏi lại khi nghe không rõ, hỏi cách nói một từ.",
          note: "Câu “**How do you say … in English?**” cực kỳ hữu ích khi học. Sai: “How to say…?” như một câu hỏi hoàn chỉnh.",
          ex: [["Don't forget to say thank you.", "Đừng quên nói cảm ơn."], ["Sorry, what did you say?", "Xin lỗi, bạn vừa nói gì?"], ["How do you say “bánh chưng” in English?", "“Bánh chưng” tiếng Anh nói thế nào?"], ["She said she was busy.", "Cô ấy nói cô ấy bận."], ["Say hello to your parents for me.", "Gửi lời chào bố mẹ bạn giúp tôi nhé."]] }
      ],
      mistakes: [
        ["He said me that he was tired.", "He told me that he was tired. / He said that he was tired.", "Có người nghe ngay sau → dùng **tell**."],
        ["Say me your name.", "Tell me your name.", "Không nói “say me”."]
      ],
      talk: { title: "TÌNH HUỐNG: TRONG LỚP", turns: [
        ["A", "How do you say “quả na” in English?", "“Quả na” tiếng Anh nói thế nào ạ?"],
        ["B", "We say “custard apple”.", "Ta nói là “custard apple”."],
        ["A", "Sorry, what did you say?", "Xin lỗi, thầy nói gì ạ?"],
        ["B", "Custard apple. Can you say it?", "Custard apple. Em nói thử xem?"]
      ] },
      tip: "**say** + **lời** (say hello). Có người nghe: **say … to + người**." },

    { nav: "👂 tell", title: "tell + người (+ điều gì)", sub: "Tell me · tell her the news · tell the truth",
      intro: [
        "**tell** tập trung vào **người nghe** và **thông tin** được truyền đạt. Sau tell **thường có người nghe** ngay lập tức, **không có to**. Dạng: **tell – told – told**.",
        "tell cũng dùng với **lời dặn, yêu cầu**: tell someone **to do** something."
      ],
      formulas: [
        { f: "tell + người + (điều gì / about / that / to V)",
          mean: "**nói với ai / kể cho ai / bảo ai**.",
          parts: [
            ["tell sb sth", "**Tell me** your phone number."],
            ["tell sb about sth", "**Tell me about** your family."],
            ["tell sb (that) …", "She **told me (that)** she was moving."],
            ["tell sb to V", "bảo ai làm gì: My boss **told me to** finish it today."],
            ["không người nghe", "chỉ với cụm cố định: tell **the truth**, tell **a lie**, tell **a story**, tell **a joke**, tell **the time**."]
          ],
          use: "khi hỏi thông tin, kể chuyện, nhắn lời, chuyển lời dặn.",
          note: "Sai rất phổ biến: “tell **to** me”. Người nghe đứng **ngay sau** tell: **tell me**, **tell her**.",
          ex: [["Can you tell me the way to the station?", "Bạn chỉ đường đến ga cho tôi được không?"], ["Tell me about your weekend.", "Kể tôi nghe về cuối tuần của bạn đi."], ["He told me he was from Hue.", "Anh ấy nói với tôi anh ấy quê ở Huế."], ["The doctor told me to rest.", "Bác sĩ bảo tôi nghỉ ngơi."], ["Please tell the truth.", "Làm ơn nói sự thật."], ["My grandfather tells great stories.", "Ông tôi kể chuyện rất hay."]] }
      ],
      mistakes: [
        ["Tell to me about it.", "Tell me about it.", "Người nghe đứng ngay sau tell, không có to."],
        ["He told that he was tired.", "He said that he was tired. / He told me that…", "tell cần **người nghe**."],
        ["Don't say lies.", "Don't tell lies.", "Nói dối: **tell** a lie."]
      ],
      talk: { title: "TÌNH HUỐNG: NHẮN LỜI", turns: [
        ["A", "Did Nam call?", "Nam có gọi không?"],
        ["B", "Yes. He told me to tell you something.", "Có. Cậu ấy bảo mình nhắn bạn một chuyện."],
        ["A", "What did he say?", "Cậu ấy nói gì?"],
        ["B", "He said the party is on Saturday, not Friday.", "Cậu ấy nói bữa tiệc vào thứ Bảy, không phải thứ Sáu."]
      ] },
      tip: "**tell** + **người**: tell me, tell him. Cụm cố định: tell the truth / a lie / a story / a joke." },

    { nav: "🌐 speak vs talk", title: "speak (ngôn ngữ, trang trọng) và talk (trò chuyện)", sub: "speak English · Can I speak to…? · talk to a friend · talk about",
      intro: [
        "**speak**: nói một **ngôn ngữ**; nói chuyện **trang trọng** hoặc qua **điện thoại**; khả năng nói (speak loudly). Dạng: **speak – spoke – spoken**.",
        "**talk**: **trò chuyện, nói chuyện** qua lại giữa hai hay nhiều người, thân mật. Dạng: **talk – talked – talked**.",
        "Cả hai đi với **to / with + người** và **about + chủ đề**."
      ],
      formulas: [
        { f: "speak + ngôn ngữ   /   speak to + người (trang trọng)",
          mean: "**nói (ngôn ngữ) / nói chuyện (trang trọng)**.",
          parts: [
            ["speak + ngôn ngữ", "Do you **speak** English? I **speak** a little French. (không nói talk English)"],
            ["điện thoại", "Can I **speak to** Mr Minh, please? – **Speaking.** (Tôi đây.)"],
            ["cách nói", "**speak** slowly / loudly / clearly"]
          ],
          use: "khi nói về khả năng ngoại ngữ, gọi điện công việc, nhờ ai nói chậm lại.",
          note: "Ngôn ngữ **luôn** đi với **speak**: “speak English”. Không nói “talk English” hay “say English”.",
          ex: [["Do you speak English?", "Bạn có nói tiếng Anh không?"], ["Could you speak more slowly, please?", "Bạn nói chậm hơn được không?"], ["Hello, can I speak to the manager, please?", "Alô, cho tôi nói chuyện với quản lý được không?"]] },
        { f: "talk to / with + người   /   talk about + chủ đề",
          mean: "**nói chuyện với ai / về chuyện gì**.",
          parts: [
            ["talk to sb", "Can I **talk to** you for a minute?"],
            ["talk about sth", "We **talked about** our plans."],
            ["have a talk / a chat", "We **had a long talk**."],
            ["We need to talk.", "Chúng ta cần nói chuyện (nghiêm túc)."]
          ],
          use: "khi kể cuộc trò chuyện, muốn nói chuyện riêng với ai.",
          note: "Không nói “talk me” (thiếu to). Đúng: **talk to me**.",
          ex: [["I talked to my mum on the phone last night.", "Tối qua tôi nói chuyện điện thoại với mẹ."], ["What are you talking about?", "Bạn đang nói về chuyện gì vậy?"], ["Can I talk to you for a minute?", "Tôi nói chuyện với bạn một chút được không?"], ["We talked for hours about music.", "Chúng tôi nói chuyện hàng giờ về âm nhạc."]] }
      ],
      mistakes: [
        ["I can talk English.", "I can speak English.", "Ngôn ngữ: **speak**."],
        ["She talked me about the trip.", "She talked to me about the trip. / She told me about the trip.", "talk cần **to** trước người."],
        ["Can you speak slowlier?", "Can you speak more slowly?", "slowly → **more slowly**."]
      ],
      talk: { title: "TÌNH HUỐNG: GỌI ĐIỆN CÔNG TY", turns: [
        ["A", "Good morning. Can I speak to Ms Lan, please?", "Chào buổi sáng. Cho tôi gặp chị Lan được không?"],
        ["B", "Speaking. How can I help?", "Tôi đây. Tôi giúp gì được ạ?"],
        ["A", "I'd like to talk about the meeting tomorrow.", "Tôi muốn nói về cuộc họp ngày mai."],
        ["B", "Sure. Sorry, could you speak a bit louder?", "Vâng. Xin lỗi, anh nói to hơn chút được không?"]
      ] },
      tip: "**speak** + ngôn ngữ / điện thoại trang trọng. **talk** = trò chuyện: talk **to** sb **about** sth." },

    { nav: "📋 Tổng kết", title: "Bảng tổng kết say / tell / speak / talk", sub: "Chọn từ theo thứ đứng phía sau",
      intro: [
        "Mẹo nhanh nhất: nhìn vào **từ đứng ngay sau** động từ."
      ],
      table: { head: ["Sau động từ là…", "Dùng", "Ví dụ"], say: [2],
        rows: [
          ["lời nói cụ thể (hello, sorry)", "**say**", "Say sorry to your sister."],
          ["người nghe (me, him)", "**tell**", "Tell me the truth."],
          ["ngôn ngữ (English)", "**speak**", "I speak Vietnamese and English."],
          ["to + người / about + chủ đề (trò chuyện)", "**talk**", "Let's talk about it later."],
          ["the truth / a lie / a story / a joke", "**tell**", "He told a funny joke."],
          ["goodbye / thank you / yes / no", "**say**", "She said yes!"]
        ] },
      formulas: [
        { f: "say → lời · tell → người · speak → ngôn ngữ · talk → trò chuyện",
          mean: "**quy tắc chọn từ**.",
          parts: [
            ["say", "**what** (nói gì)"],
            ["tell", "**who** (nói với ai) + thông tin"],
            ["speak", "**language / formal** (ngôn ngữ, trang trọng)"],
            ["talk", "**conversation** (cuộc trò chuyện)"]
          ],
          use: "kiểm tra nhanh trước khi nói.",
          note: "Câu tường thuật: “He **said** (that)…” hoặc “He **told me** (that)…”. Hai cách này đều đúng, chỉ khác là tell cần người nghe.",
          ex: [["She said goodbye and left.", "Cô ấy chào tạm biệt rồi đi."], ["Can you tell me the time?", "Bạn cho tôi biết mấy giờ rồi được không?"], ["My son speaks three languages.", "Con trai tôi nói được ba thứ tiếng."], ["Let's talk about it over coffee.", "Mình vừa uống cà phê vừa nói chuyện nhé."]] }
      ],
      mistakes: [
        ["Can you say me the time?", "Can you tell me the time?", "Người nghe → **tell**."],
        ["He said a funny joke.", "He told a funny joke.", "Kể chuyện cười: **tell** a joke."],
        ["They talk Japanese.", "They speak Japanese.", "Ngôn ngữ → **speak**."]
      ],
      talk: { title: "TÌNH HUỐNG: KỂ LẠI CUỘC TRÒ CHUYỆN", turns: [
        ["A", "I talked to the new student today.", "Hôm nay mình nói chuyện với bạn học mới."],
        ["B", "Does she speak Vietnamese?", "Bạn ấy có nói tiếng Việt không?"],
        ["A", "A little. She told me she's from Korea.", "Một chút. Bạn ấy bảo mình bạn ấy đến từ Hàn Quốc."],
        ["B", "Did she say anything about the class?", "Bạn ấy có nói gì về lớp không?"],
        ["A", "She said it's fun!", "Bạn ấy nói lớp vui lắm!"]
      ] },
      tip: "Nhìn từ đứng sau: **lời** → say, **người** → tell, **ngôn ngữ** → speak, **to / about** (trò chuyện) → talk." }
  ],
  speak: [
    { q: "What languages do you speak?", vi: "Bạn nói được những thứ tiếng nào?", hint: "Dùng **I speak…**",
      answers: [["I speak Vietnamese and a little English.", "Tôi nói tiếng Việt và một chút tiếng Anh."], ["I speak Vietnamese, English, and some Chinese.", "Tôi nói tiếng Việt, tiếng Anh và một ít tiếng Trung."]] },
    { q: "Tell me about your family.", vi: "Kể tôi nghe về gia đình bạn.", hint: "Trả lời bằng câu mô tả; chú ý lời đề nghị dùng **tell me about**.",
      answers: [["There are four people in my family: my parents, my sister and me.", "Nhà tôi có bốn người: bố mẹ, chị gái và tôi."], ["I live with my wife and two kids.", "Tôi sống với vợ và hai con."]] },
    { q: "Who do you talk to when you have a problem?", vi: "Khi gặp chuyện bạn nói chuyện với ai?", hint: "Dùng **I talk to…**",
      answers: [["I usually talk to my best friend.", "Tôi thường nói chuyện với bạn thân."], ["I talk to my mum. She always gives good advice.", "Tôi nói chuyện với mẹ. Mẹ luôn cho lời khuyên hay."]] },
    { q: "How do you say “xin chào” in English?", vi: "“Xin chào” tiếng Anh nói thế nào?", hint: "Dùng **We say…**",
      answers: [["We say “hello” or “hi”.", "Ta nói “hello” hoặc “hi”."], ["You can say “hello”, or “good morning” in the morning.", "Bạn có thể nói “hello”, hoặc “good morning” vào buổi sáng."]] }
  ],
  exercises: [
    { title: "Phần 1: Điền say / tell / speak / talk (đúng dạng)", items: [
      { q: "Can you ___ me your email address?", a: ["tell"], hint: "người nghe" },
      { q: "Don't forget to ___ thank you.", a: ["say"], hint: "lời nói" },
      { q: "Do you ___ Japanese?", a: ["speak"], hint: "ngôn ngữ" },
      { q: "We ___ about the film for an hour. (quá khứ)", a: ["talked"], hint: "trò chuyện" },
      { q: "She ___ me she was tired. (quá khứ)", a: ["told"], hint: "người nghe" },
      { q: "He ___ goodbye and left. (quá khứ)", a: ["said"], hint: "lời nói" },
      { q: "My grandfather ___ us a story every night.", a: ["tells"], hint: "kể chuyện" },
      { q: "Can I ___ to you for a minute?", a: ["talk", "speak"], hint: "nói chuyện" }
    ] },
    { title: "Phần 2: Chọn câu đúng", items: [
      { q: "“Nói cho tôi biết tên bạn.”", options: ["Say me your name.", "Tell me your name.", "Tell to me your name."], a: 1, why: "Người nghe → **tell me**." },
      { q: "“Anh ấy nói tiếng Anh giỏi.”", options: ["He talks English well.", "He says English well.", "He speaks English well."], a: 2, why: "Ngôn ngữ → **speak**." },
      { q: "“Đừng nói dối.”", options: ["Don't say lies.", "Don't tell lies.", "Don't speak lies."], a: 1, why: "**tell** a lie." },
      { q: "Hỏi lại khi nghe không rõ:", options: ["What did you tell?", "What did you say?", "What did you speak?"], a: 1, why: "**What did you say?**" },
      { q: "Gọi điện công ty:", options: ["Can I talk Ms Lan?", "Can I speak to Ms Lan, please?", "Can I say to Ms Lan?"], a: 1, why: "**Can I speak to…, please?**" }
    ] }
  ],
  vocab: [["say – said – said", "nói (lời gì)"], ["What did you say?", "Bạn vừa nói gì?"], ["How do you say … in English?", "… tiếng Anh nói thế nào?"], ["tell – told – told", "nói với, kể, bảo"], ["tell me about…", "kể tôi nghe về…"], ["tell sb to V", "bảo ai làm gì"], ["tell the truth / a lie / a joke", "nói thật / nói dối / kể chuyện cười"], ["speak – spoke – spoken", "nói (ngôn ngữ), nói chuyện trang trọng"], ["Can I speak to…?", "Cho tôi gặp… (điện thoại)"], ["Speaking.", "Tôi đây. (điện thoại)"], ["talk to / with", "nói chuyện với"], ["talk about", "nói về"]],
  tips: [
    "Thuộc lòng bốn câu: “**Say** hello.”, “**Tell** me.”, “**Speak** English.”, “**Talk to** me.”",
    "Mỗi khi không biết một từ, hỏi: “**How do you say** … in English?”",
    "Khi nghe không rõ, nói: “Sorry, **what did you say**?” hoặc “Could you **speak** more slowly?”",
    "Kể lại một cuộc trò chuyện hôm nay: “I **talked to** …. She **told me** …. She **said** ….”"
  ]
};
