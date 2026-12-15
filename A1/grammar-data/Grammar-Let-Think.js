/* Cách dùng từ thông dụng: let (let me, let's, let sb do) và think (I think so, think about / of). Hiển thị bởi grammar-lesson.js. */
window.A1_GRAMMAR = {
  icon: "💭",
  short: "let và think",
  hero: ["Cách dùng let và think", "let me · let's · I think so · think about · What do you think?"],
  desc: "**let** và **think** là hai động từ xuất hiện trong gần như mọi cuộc hội thoại. **let** dùng để **đề nghị giúp** (Let me help), **rủ rê** (Let's go) và **cho phép** (Let me know). **think** dùng để **nêu ý kiến** (I think…), **trả lời ngắn** (I think so / I don't think so) và **suy nghĩ về** điều gì (think about, think of).",
  chips: ["Let me…", "Let's…", "let sb do", "I think (that)…", "think about / of"],
  goal: [
    "Dùng **Let me + V** để đề nghị giúp, xin thời gian: “**Let me** help you.”, “**Let me** think.”",
    "Dùng **Let's + V** để rủ rê, gợi ý: “**Let's** go!”, “**Let's not** argue.”",
    "Dùng **let + người + V** với nghĩa **cho phép**: “My parents **let me** stay out late.”",
    "Nêu ý kiến với **I think / I don't think**: “I **don't think** it's a good idea.”",
    "Dùng đúng **think about / think of** và **What do you think of…?**"
  ],
  sections: [
    { nav: "🙋 let me / let's", title: "Let me + V và Let's + V", sub: "Let me help · Let me think · Let's go · Let's not",
      intro: [
        "**Let me + V** = **để tôi …**: đề nghị tự làm gì đó cho người khác, hoặc xin thời gian. **Let's (= let us) + V** = **chúng ta hãy … / … đi**: rủ cả nhóm cùng làm.",
        "Sau let là **động từ nguyên mẫu không to**."
      ],
      formulas: [
        { f: "Let me + V   /   Let's + V   /   Let's not + V",
          mean: "**để tôi … / chúng ta … đi / đừng … nhé**.",
          parts: [
            ["Let me + V", "đề nghị giúp: **Let me** carry that. · xin thời gian: **Let me** think. **Let me** see."],
            ["Let me know", "báo cho tôi biết: **Let me know** if you need anything."],
            ["Let's + V", "rủ rê: **Let's** have lunch. **Let's** go!"],
            ["Let's not + V", "đừng … nhé: **Let's not** talk about work."],
            ["trả lời", "Let's go! – **OK. / Good idea! / Sure!**"]
          ],
          use: "khi đề nghị giúp, khi cần suy nghĩ trước khi trả lời, khi rủ bạn bè, đồng nghiệp.",
          note: "Không nói “Let's to go” hay “Let me helping”. Và đừng nhầm **Let's** (rủ) với **Let us** (xin phép, trang trọng: “**Let us** know your answer.”).",
          ex: [["That bag looks heavy. Let me help you.", "Túi đó trông nặng. Để tôi giúp."], ["Hmm, let me think… Maybe on Friday.", "Ừm, để tôi nghĩ… Có lẽ thứ Sáu."], ["Let me know when you arrive.", "Đến nơi thì báo cho tôi biết nhé."], ["It's a sunny day. Let's go to the beach!", "Trời nắng. Đi biển đi!"], ["Let's not stay up too late tonight.", "Tối nay đừng thức khuya quá nhé."]] }
      ],
      mistakes: [
        ["Let's to go home.", "Let's go home.", "let + V **không to**."],
        ["Let me to help you.", "Let me help you.", "let + V **không to**."],
        ["Let's don't argue.", "Let's not argue.", "Phủ định: **Let's not**."]
      ],
      talk: { title: "TÌNH HUỐNG: RỦ ĐI ĂN TỐI", turns: [
        ["A", "I'm hungry. Let's get some dinner.", "Mình đói rồi. Đi ăn tối đi."],
        ["B", "Good idea. Where shall we go?", "Ý hay. Mình đi đâu?"],
        ["A", "Let me think… Let's try the new hotpot place.", "Để mình nghĩ… Thử quán lẩu mới đi."],
        ["B", "OK! Let me check if it's open.", "Được! Để mình xem nó có mở cửa không."]
      ] },
      tip: "**Let me** = để tôi (một mình). **Let's** = chúng ta cùng. Sau đó là **V nguyên mẫu**." },

    { nav: "🔓 let + người + V", title: "let + người + V: cho phép ai làm gì", sub: "My parents let me go · Don't let him drive",
      intro: [
        "**let + người + V (không to)** = **cho phép, để ai làm gì**. Dạng: **let – let – let** (ba dạng giống nhau).",
        "So sánh: **let** sb do (cho phép), **make** sb do (bắt làm), **allow** sb **to** do (cho phép, trang trọng, **có to**)."
      ],
      formulas: [
        { f: "let + người + V   /   allow + người + to V",
          mean: "**cho phép / để ai làm gì**.",
          parts: [
            ["let sb V", "My parents **let me go** to the concert."],
            ["don't let sb V", "**Don't let** the kids **eat** too much candy."],
            ["allow sb to V", "trang trọng: We don't **allow** guests **to smoke**."],
            ["be allowed to V", "được phép: Are we **allowed to** take photos here?"]
          ],
          use: "khi kể về quy định gia đình, công ty, xin phép ở nơi công cộng.",
          note: "**let** không có to; **allow** có to. Và let **không** dùng ở bị động: không nói “I was let to go”, nói “I **was allowed to** go”.",
          ex: [["My boss lets me work from home on Fridays.", "Sếp cho tôi làm ở nhà vào thứ Sáu."], ["Don't let the cat go outside.", "Đừng để con mèo ra ngoài."], ["My mum didn't let me watch TV on school nights.", "Hồi đi học, mẹ không cho tôi xem TV vào buổi tối."], ["Are we allowed to take photos in the museum?", "Chúng tôi có được chụp ảnh trong bảo tàng không?"]] }
      ],
      mistakes: [
        ["My parents let me to go out.", "My parents let me go out.", "let + người + V **không to**."],
        ["I was let to leave early.", "I was allowed to leave early.", "Bị động dùng **be allowed to**."],
        ["Yesterday he letted me drive.", "Yesterday he let me drive.", "let – **let** – let."]
      ],
      talk: { title: "TÌNH HUỐNG: QUY ĐỊNH Ở NHÀ", turns: [
        ["A", "Do your parents let you stay out late?", "Bố mẹ bạn có cho bạn đi chơi khuya không?"],
        ["B", "They let me stay out until ten. What about you?", "Bố mẹ cho mình đi đến mười giờ. Còn bạn?"],
        ["A", "My dad doesn't let me go out at all on weekdays!", "Bố mình không cho đi chơi ngày thường luôn!"],
        ["B", "That's strict!", "Nghiêm thật!"]
      ] },
      tip: "**let sb do** (không to) = **allow sb to do** (có to)." },

    { nav: "💡 I think", title: "I think (that)… / I don't think…: nêu ý kiến", sub: "I think so · I don't think so · What do you think?",
      intro: [
        "**I think (that) + mệnh đề** là cách nêu ý kiến cơ bản nhất. **that** thường được lược bỏ trong văn nói.",
        "Khi muốn nói ý kiến **phủ định**, tiếng Anh đặt **not** ở **think**: “I **don't think** it's true” (tự nhiên hơn “I think it isn't true”)."
      ],
      formulas: [
        { f: "I think (that) + S + V   /   I don't think + S + V",
          mean: "**tôi nghĩ là … / tôi không nghĩ là …**",
          parts: [
            ["I think…", "**I think** it's a good idea."],
            ["I don't think…", "**I don't think** he's coming. (= tôi nghĩ anh ấy không đến)"],
            ["I think so. / I don't think so.", "trả lời ngắn: Is it going to rain? – **I think so.** / **I don't think so.**"],
            ["What do you think?", "hỏi ý kiến: **What do you think?** **What do you think of** my new haircut?"],
            ["Do you think…?", "Do you think it will rain?"]
          ],
          use: "khi đưa ý kiến, đoán, trả lời không chắc chắn, hỏi ý người khác.",
          note: "Người Việt hay nói “I think **no**” hoặc “I don't think”. Trả lời ngắn đúng là “I **think so**” / “I **don't think so**”. Hỏi ý kiến: “What do you think **of / about**…?”, **không** nói “How do you think?”.",
          ex: [["I think English is fun but difficult.", "Tôi nghĩ tiếng Anh vui nhưng khó."], ["I don't think it's going to rain today.", "Tôi nghĩ hôm nay trời không mưa đâu."], ["Is the shop open? – I think so.", "Cửa hàng có mở không? – Tôi nghĩ là có."], ["What do you think of this restaurant?", "Bạn thấy nhà hàng này thế nào?"], ["Do you think she'll like the present?", "Bạn có nghĩ cô ấy sẽ thích món quà không?"]] }
      ],
      mistakes: [
        ["How do you think about it?", "What do you think about it?", "Hỏi ý kiến: **What do you think…?**"],
        ["Is he coming? – I think no.", "Is he coming? – I don't think so.", "Trả lời ngắn: **I don't think so.**"],
        ["I think it isn't a good idea.", "I don't think it's a good idea.", "Phủ định đặt ở **think** nghe tự nhiên hơn."]
      ],
      talk: { title: "TÌNH HUỐNG: CHỌN QUÀ", turns: [
        ["A", "What do you think of this scarf for Mum?", "Bạn thấy chiếc khăn này tặng mẹ thế nào?"],
        ["B", "I think it's lovely, but I don't think she likes red.", "Mình nghĩ nó đẹp, nhưng mình không nghĩ mẹ thích màu đỏ."],
        ["A", "Really? Do you think she'd prefer blue?", "Thật à? Bạn nghĩ mẹ thích màu xanh hơn à?"],
        ["B", "I think so.", "Mình nghĩ vậy."]
      ] },
      tip: "Trả lời ngắn: **I think so / I don't think so**. Hỏi ý kiến: **What do you think (of)…?**" },

    { nav: "🤔 think about / of", title: "think about / think of / be thinking of", sub: "I'm thinking about you · What do you think of…? · I'm thinking of moving",
      intro: [
        "**think about** = **nghĩ về, cân nhắc** (suy nghĩ một lúc). **think of** = **nghĩ ra, nhớ ra**, hoặc **đánh giá** (What do you think of…?).",
        "**be thinking of / about + V-ing** = **đang tính, đang dự định** làm gì (chưa chắc chắn)."
      ],
      formulas: [
        { f: "think about / think of + N / V-ing",
          mean: "**nghĩ về / nghĩ ra / đánh giá / dự định**.",
          parts: [
            ["think about", "nghĩ về, cân nhắc: I'll **think about** it. (Để tôi suy nghĩ đã.)"],
            ["think of", "nghĩ ra: I can't **think of** his name. (Tôi không nhớ ra tên anh ấy.)"],
            ["What do you think of…?", "đánh giá: **What do you think of** the film?"],
            ["be thinking of / about + V-ing", "đang dự định: I'm **thinking of** buying a car."]
          ],
          use: "khi chưa quyết định ngay (“I'll think about it.”), khi quên tên, khi kể dự định chưa chắc.",
          note: "“I'll think about it” là cách **từ chối lịch sự** rất hay dùng khi mua hàng hoặc nhận lời mời mà chưa muốn đồng ý.",
          ex: [["It's a good offer. I'll think about it.", "Đề nghị hay đấy. Để tôi suy nghĩ đã."], ["I'm always thinking about my family.", "Tôi luôn nghĩ về gia đình."], ["I can't think of the word in English.", "Tôi không nghĩ ra từ đó trong tiếng Anh."], ["We're thinking of moving to Da Lat.", "Chúng tôi đang tính chuyển lên Đà Lạt."], ["What do you think of my new haircut?", "Bạn thấy kiểu tóc mới của tôi thế nào?"]] }
      ],
      mistakes: [
        ["I'm thinking to buy a car.", "I'm thinking of buying a car.", "be thinking **of + V-ing**."],
        ["I'll think it.", "I'll think about it.", "Cần giới từ **about**."]
      ],
      talk: { title: "TÌNH HUỐNG: DỰ ĐỊNH THAY ĐỔI", turns: [
        ["A", "I'm thinking of changing my job.", "Mình đang tính đổi việc."],
        ["B", "Really? What do you think of your company now?", "Thật à? Bạn thấy công ty hiện tại thế nào?"],
        ["A", "It's OK, but the salary is low. A bank offered me a job.", "Cũng được, nhưng lương thấp. Một ngân hàng mời mình làm."],
        ["B", "That's great! Are you going to accept?", "Tuyệt quá! Bạn có nhận không?"],
        ["A", "I don't know yet. I need to think about it.", "Mình chưa biết. Mình cần suy nghĩ đã."]
      ] },
      tip: "Chưa muốn trả lời: **I'll think about it.** Đang dự định: **I'm thinking of + V-ing.**" }
  ],
  speak: [
    { q: "It's Saturday night. What shall we do?", vi: "Tối thứ Bảy rồi. Mình làm gì nhỉ?", hint: "Rủ rê bằng **Let's + V**.",
      answers: [["Let's go to the cinema!", "Đi xem phim đi!"], ["Let's stay home and cook something nice.", "Ở nhà nấu món gì ngon đi."]] },
    { q: "A tourist looks lost. What do you say?", vi: "Một du khách trông như bị lạc. Bạn nói gì?", hint: "Đề nghị giúp bằng **Let me + V**.",
      answers: [["Excuse me, can I help you? Let me show you the way.", "Xin lỗi, tôi giúp được gì không? Để tôi chỉ đường cho."], ["Let me look at your map.", "Để tôi xem bản đồ của bạn."]] },
    { q: "Did your parents let you do everything when you were a child?", vi: "Hồi nhỏ bố mẹ có cho bạn làm mọi thứ không?", hint: "Dùng **let me + V** / **didn't let me + V**.",
      answers: [["No. They didn't let me play video games on weekdays.", "Không. Bố mẹ không cho tôi chơi điện tử ngày thường."], ["They let me do a lot, but I had to study hard.", "Bố mẹ cho tôi làm nhiều thứ, nhưng tôi phải học chăm."]] },
    { q: "What do you think of social media?", vi: "Bạn nghĩ gì về mạng xã hội?", hint: "Dùng **I think… / I don't think…**",
      answers: [["I think it's useful, but I don't think we should use it all day.", "Tôi nghĩ nó hữu ích, nhưng tôi không nghĩ ta nên dùng cả ngày."], ["I think it's a good way to keep in touch with friends.", "Tôi nghĩ đó là cách tốt để giữ liên lạc với bạn bè."]] },
    { q: "Are you thinking of doing anything new this year?", vi: "Năm nay bạn có dự định làm gì mới không?", hint: "Dùng **I'm thinking of + V-ing**.",
      answers: [["I'm thinking of learning to swim.", "Tôi đang tính học bơi."], ["I'm thinking of taking an English exam.", "Tôi đang tính đi thi tiếng Anh."]] }
  ],
  exercises: [
    { title: "Phần 1: Điền từ", items: [
      { q: "Let's ___ a taxi. It's late. (take)", a: ["take"], hint: "let's + V" },
      { q: "Your hands are full. Let ___ open the door.", a: ["me"], hint: "để tôi" },
      { q: "Let me ___ if you need help. (biết)", a: ["know"], hint: "báo cho tôi" },
      { q: "Let's ___ talk about work tonight.", a: ["not"], hint: "đừng … nhé" },
      { q: "My boss ___ me leave early yesterday. (let)", a: ["let"], hint: "quá khứ" },
      { q: "Is it going to rain? – I don't think ___.", a: ["so"], hint: "trả lời ngắn" },
      { q: "What do you think ___ my new car?", a: ["of", "about"], hint: "đánh giá" },
      { q: "We're thinking of ___ a house. (buy)", a: ["buying"], hint: "dự định" }
    ] },
    { title: "Phần 2: Chọn câu đúng", items: [
      { q: "“Về nhà thôi.”", options: ["Let's to go home.", "Let's go home.", "Let's going home."], a: 1, why: "**Let's + V** nguyên mẫu." },
      { q: "Hỏi ý kiến về bộ phim:", options: ["How do you think of the film?", "What do you think of the film?", "What are you thinking the film?"], a: 1, why: "**What do you think of…?**" },
      { q: "“Mẹ cho tôi đi.”", options: ["My mum let me to go.", "My mum let me go.", "My mum let me going."], a: 1, why: "**let + người + V** không to." },
      { q: "“Tôi không nghĩ anh ấy biết.”", options: ["I don't think he knows.", "I think he doesn't knows.", "I not think he knows."], a: 0, why: "**I don't think + S + V**." },
      { q: "Chưa muốn quyết định ngay:", options: ["I'll think it.", "I'll think about it.", "I'll think so."], a: 1, why: "**I'll think about it.**" }
    ] }
  ],
  vocab: [["let – let – let", "để, cho phép"], ["Let me + V", "Để tôi…"], ["Let me think. / Let me see.", "Để tôi nghĩ / xem nào."], ["Let me know.", "Báo cho tôi biết nhé."], ["Let's + V", "Chúng ta … đi"], ["Let's not + V", "Đừng … nhé"], ["let sb do", "cho phép ai làm"], ["be allowed to", "được phép"], ["think – thought – thought", "nghĩ"], ["I think so. / I don't think so.", "Tôi nghĩ vậy / Tôi không nghĩ vậy."], ["What do you think (of)…?", "Bạn nghĩ gì về…?"], ["I'll think about it.", "Để tôi suy nghĩ đã."], ["I can't think of…", "Tôi không nghĩ / nhớ ra…"], ["be thinking of + V-ing", "đang dự định"]],
  tips: [
    "Khi cần thời gian suy nghĩ, thay vì im lặng hãy nói “**Let me think…**”",
    "Rủ bạn bằng **Let's…** và kết thúc tin nhắn bằng “**Let me know!**”",
    "Luyện trả lời ngắn: “**I think so.**” / “**I don't think so.**”",
    "Khi mua hàng mà chưa muốn mua: “Thanks. **I'll think about it.**”"
  ]
};
