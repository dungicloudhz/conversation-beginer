/* Cách dùng từ thông dụng: give (đưa, tặng, give + người + vật, cụm cố định, cụm động từ). Hiển thị bởi grammar-lesson.js. */
window.A1_GRAMMAR = {
  icon: "🎀",
  short: "Cách dùng give",
  hero: ["Cách dùng động từ give", "give me · give it to her · give a call · give up"],
  desc: "**give** nghĩa là **đưa, cho, tặng**. Điều khó nhất là **thứ tự từ**: “give **me** the book” hay “give the book **to me**”? Ngoài ra give còn đi với nhiều danh từ để thay cho động từ (give a call = gọi, give a hand = giúp) và các cụm như **give up, give back, give away**.",
  chips: ["give + người + vật", "give + vật + to + người", "Cụm cố định", "give up / back / away", "Câu bị động"],
  goal: [
    "Dùng đúng hai cấu trúc **give someone something** và **give something to someone**.",
    "Biết khi nào **bắt buộc** dùng to: “Give **it to me**.” (không nói give me it).",
    "Dùng các cụm: **give someone a call, a hand, a lift, a hug, advice**.",
    "Dùng **give up, give back, give away, give out**.",
    "Nói “được tặng”: “I **was given** a watch.”"
  ],
  sections: [
    { nav: "🎁 Hai cấu trúc", title: "give + người + vật   /   give + vật + to + người", sub: "Give me the book · Give the book to me",
      intro: [
        "Dạng: **give – gave – given**. give có **hai tân ngữ**: **người nhận** và **vật được đưa**. Có hai cách sắp xếp, nghĩa giống nhau.",
        "Quy tắc quan trọng: nếu **vật** là **đại từ** (it, them), hãy dùng cấu trúc có **to**: “Give **it to** me.”"
      ],
      formulas: [
        { f: "give + người + vật   =   give + vật + to + người",
          mean: "**đưa / cho / tặng ai cái gì**.",
          parts: [
            ["give + người + vật", "**Give me** the salt, please. I **gave my mum** some flowers."],
            ["give + vật + to + người", "**Give** the salt **to me**. I **gave** some flowers **to my mum**."],
            ["vật là it / them", "**Give it to me.** **Give them to** your teacher. (không nói “give me it”)"],
            ["nhấn mạnh người nhận", "dùng cấu trúc có to: I gave it **to Lan**, not **to Minh**."]
          ],
          use: "khi nhờ đưa đồ, kể chuyện tặng quà, giao việc.",
          note: "Người Việt hay nói “give to me the book” (theo “đưa cho tôi quyển sách”). Sai! Hoặc **give me the book**, hoặc **give the book to me**: “to” chỉ đứng **sau** vật.",
          ex: [["Can you give me the salt, please?", "Bạn đưa tôi lọ muối được không?"], ["I gave my mother some flowers on Women's Day.", "Ngày Phụ nữ tôi tặng mẹ ít hoa."], ["That's my pen! Give it to me.", "Bút của tôi đấy! Đưa nó cho tôi."], ["Please give this letter to the manager.", "Làm ơn đưa lá thư này cho quản lý."], ["What did you give him for his birthday?", "Bạn tặng anh ấy gì nhân sinh nhật?"]] }
      ],
      mistakes: [
        ["Give to me the book.", "Give me the book. / Give the book to me.", "“to” chỉ đứng **sau** vật."],
        ["Give me it.", "Give it to me.", "Vật là đại từ → dùng **to**."],
        ["Yesterday she gived me a gift.", "Yesterday she gave me a gift.", "give – **gave** – given."]
      ],
      talk: { title: "TÌNH HUỐNG: TẶNG QUÀ SINH NHẬT", turns: [
        ["A", "What are you going to give Hoa for her birthday?", "Bạn định tặng Hoa gì nhân sinh nhật?"],
        ["B", "I'm going to give her a scarf. What about you?", "Mình định tặng bạn ấy một chiếc khăn. Còn bạn?"],
        ["A", "I bought a book. Can you give it to her? I can't go to the party.", "Mình mua một cuốn sách. Bạn đưa nó cho bạn ấy được không? Mình không đi tiệc được."],
        ["B", "Sure. Give it to me.", "Được. Đưa đây cho mình."]
      ] },
      tip: "**give me the book** hoặc **give the book to me**. Gặp **it / them** thì luôn dùng **to**: give **it to** me." },

    { nav: "📞 Cụm cố định", title: "give + danh từ: thay cho động từ", sub: "give a call · give a hand · give a lift · give advice",
      intro: [
        "Trong văn nói, người bản xứ hay dùng **give + người + danh từ** thay cho một động từ đơn. Câu nghe **thân mật và tự nhiên** hơn."
      ],
      table: { head: ["Cụm", "Nghĩa", "Ví dụ"], say: [0, 2],
        rows: [
          ["give sb a call / a ring", "gọi điện cho ai", "Give me a call tomorrow."],
          ["give sb a hand", "giúp ai một tay", "Can you give me a hand?"],
          ["give sb a lift / a ride", "cho ai đi nhờ xe", "I'll give you a lift home."],
          ["give sb a hug / a kiss", "ôm / hôn ai", "She gave me a big hug."],
          ["give sb advice", "khuyên ai", "Can you give me some advice?"],
          ["give sb a chance", "cho ai một cơ hội", "Please give me another chance."],
          ["give a talk / a speech", "nói chuyện, phát biểu", "He gave a talk about Vietnam."],
          ["give sb a discount", "giảm giá cho ai", "Can you give me a discount?"]
        ] },
      formulas: [
        { f: "give + người + a call / a hand / a lift / advice",
          mean: "**gọi / giúp / chở / khuyên** ai.",
          parts: [
            ["give me a call", "= call me (gọi cho tôi)"],
            ["give me a hand", "= help me (giúp tôi một tay)"],
            ["give you a lift", "= drive you (chở bạn đi)"],
            ["give me some advice", "advice **không đếm được**: không nói “an advice”, “advices”"]
          ],
          use: "khi nhờ giúp đỡ, hẹn gọi lại, đề nghị chở ai, mặc cả giá.",
          note: "**advice** là danh từ **không đếm được**: some advice, a piece of advice. Sai: “an advice”, “two advices”.",
          ex: [["Give me a call when you get home.", "Về đến nhà thì gọi cho tôi nhé."], ["This box is heavy. Can you give me a hand?", "Thùng này nặng quá. Bạn giúp tôi một tay được không?"], ["It's raining. I'll give you a lift.", "Trời đang mưa. Tôi chở bạn đi."], ["Can you give me some advice about my CV?", "Bạn cho tôi vài lời khuyên về CV được không?"], ["If I buy two, can you give me a discount?", "Nếu tôi mua hai cái thì bạn giảm giá cho tôi được không?"]] }
      ],
      mistakes: [
        ["Can you give me an advice?", "Can you give me some advice?", "advice không đếm được."],
        ["Give a call to me tomorrow.", "Give me a call tomorrow.", "Cụm tự nhiên: **give me a call**."]
      ],
      talk: { title: "TÌNH HUỐNG: CHUYỂN NHÀ", turns: [
        ["A", "I'm moving house on Saturday. Can you give me a hand?", "Thứ Bảy mình chuyển nhà. Bạn giúp mình một tay được không?"],
        ["B", "Of course! I can give you a lift with my car too.", "Tất nhiên! Mình còn có thể chở đồ bằng ô tô nữa."],
        ["A", "That's great. I'll give you a call on Friday.", "Tuyệt quá. Thứ Sáu mình sẽ gọi cho bạn."],
        ["B", "OK. And let me give you some advice: buy lots of boxes!", "Ừ. Cho mình khuyên một câu: mua thật nhiều thùng nhé!"]
      ] },
      tip: "Muốn nghe tự nhiên: thay **call me** bằng **give me a call**, **help me** bằng **give me a hand**." },

    { nav: "🔗 Cụm động từ", title: "give up · give back · give away · give out", sub: "Bỏ cuộc · trả lại · cho đi · phát",
      intro: [
        "Bốn cụm động từ hay gặp nhất với give. **give up** là cụm quan trọng nhất, dùng hằng ngày."
      ],
      table: { head: ["Cụm", "Nghĩa", "Ví dụ"], say: [0, 2],
        rows: [
          ["give up", "bỏ cuộc", "Don't give up!"],
          ["give up + V-ing / N", "từ bỏ (thói quen)", "He gave up smoking."],
          ["give back", "trả lại (cho người)", "Can you give me back my book?"],
          ["give away", "cho đi, tặng miễn phí", "I gave away my old clothes."],
          ["give out", "phát (cho nhiều người)", "The teacher gave out the tests."]
        ] },
      formulas: [
        { f: "give up (+ V-ing / N)",
          mean: "**bỏ cuộc** / **từ bỏ** một thói quen, hoạt động.",
          parts: [
            ["give up", "không có tân ngữ: bỏ cuộc. **Don't give up!** (Đừng bỏ cuộc!)"],
            ["give up + V-ing", "bỏ làm gì: give up **smoking**, give up **eating** sugar"],
            ["give up + N", "bỏ cái gì: give up **coffee**, give up **my job**"],
            ["give it up", "đại từ đứng giữa"]
          ],
          use: "khi động viên (“Don't give up!”), kể chuyện cai thuốc, ăn kiêng, thay đổi thói quen.",
          note: "Sau give up dùng **V-ing**, không dùng to V: “give up **smoking**”, không nói “give up to smoke”.",
          ex: [["English is hard, but don't give up!", "Tiếng Anh khó, nhưng đừng bỏ cuộc!"], ["My father gave up smoking five years ago.", "Bố tôi bỏ thuốc lá năm năm trước."], ["I'm trying to give up sugar.", "Tôi đang cố bỏ đường."]] },
        { f: "give back / give away / give out",
          mean: "**trả lại / cho đi / phát ra**.",
          parts: [
            ["give back", "trả lại cho người: **give** me **back** my pen / **give** it **back** to me."],
            ["give away", "cho không, tặng: give away old toys, give away free samples."],
            ["give out", "phát cho nhiều người: give out leaflets, give out the homework."]
          ],
          use: "khi đòi lại đồ, dọn nhà cho đồ cũ, ở lớp học, sự kiện.",
          note: "**give back** (trả cho **người**) khác **put back** (để về **chỗ cũ**).",
          ex: [["Can you give me back my charger?", "Bạn trả mình cái sạc được không?"], ["We gave away all our old furniture.", "Chúng tôi cho hết đồ nội thất cũ."], ["The teacher gave out the homework.", "Cô giáo phát bài tập về nhà."]] }
      ],
      mistakes: [
        ["He gave up to smoke.", "He gave up smoking.", "give up + **V-ing**."],
        ["Give back it to me.", "Give it back to me.", "Đại từ đứng **giữa** give và back."]
      ],
      talk: { title: "TÌNH HUỐNG: LỜI HỨA NĂM MỚI", turns: [
        ["A", "What's your New Year's resolution?", "Mục tiêu năm mới của bạn là gì?"],
        ["B", "I want to give up coffee. And I'll give away my old clothes.", "Mình muốn bỏ cà phê. Và mình sẽ cho đi quần áo cũ."],
        ["A", "Giving up coffee is hard!", "Bỏ cà phê khó lắm đấy!"],
        ["B", "I know, but I won't give up.", "Mình biết, nhưng mình sẽ không bỏ cuộc."]
      ] },
      tip: "**Don't give up!** – câu động viên quen thuộc nhất. give up + **V-ing**." },

    { nav: "🎉 Được tặng", title: "be given: được tặng, được cho", sub: "I was given a watch · We were given a map",
      intro: [
        "Khi muốn nói **mình được tặng, được đưa** cái gì, dùng **bị động**: **be given + vật**. Cấu trúc này rất hay gặp ở khách sạn, sân bay, trường học."
      ],
      formulas: [
        { f: "S (người) + was / were / am / is + given + vật",
          mean: "**được tặng, được đưa, được phát**.",
          parts: [
            ["quá khứ", "I **was given** a watch for my birthday."],
            ["hiện tại", "Every guest **is given** a free drink."],
            ["by + người", "nói ai tặng: I was given this **by my grandmother**."]
          ],
          use: "khi kể về quà tặng, dịch vụ khách sạn, quy định ở trường, công ty.",
          note: "Thay vì nói “Someone gave me a watch”, câu bị động **I was given a watch** nghe tự nhiên khi không quan trọng ai tặng.",
          ex: [["I was given this watch by my grandfather.", "Tôi được ông tặng chiếc đồng hồ này."], ["Each student is given a book on the first day.", "Mỗi học sinh được phát một cuốn sách vào ngày đầu."], ["We were given a map at the hotel.", "Chúng tôi được đưa một tấm bản đồ ở khách sạn."]] }
      ],
      mistakes: [
        ["I was gave a present.", "I was given a present.", "Bị động: be + **V3 given**."],
        ["I gave a present by my friend.", "I was given a present by my friend.", "“Được tặng” dùng **bị động**."]
      ],
      talk: { title: "TÌNH HUỐNG: KHEN ĐỒNG HỒ", turns: [
        ["A", "What a nice watch!", "Đồng hồ đẹp quá!"],
        ["B", "Thanks. I was given it by my parents when I graduated.", "Cảm ơn. Mình được bố mẹ tặng khi tốt nghiệp."],
        ["A", "Lucky you! I was only given flowers.", "Bạn may thật! Mình chỉ được tặng hoa thôi."]
      ] },
      tip: "Được tặng = **was / were given**. Ai tặng thì thêm **by + người**." }
  ],
  speak: [
    { q: "What did you give your mother on her last birthday?", vi: "Sinh nhật vừa rồi bạn tặng mẹ gì?", hint: "Dùng **I gave her + vật** hoặc **I gave + vật + to her**.",
      answers: [["I gave her a new handbag.", "Tôi tặng mẹ một chiếc túi xách mới."], ["I gave her some flowers and took her out for dinner.", "Tôi tặng mẹ ít hoa và đưa mẹ đi ăn tối."]] },
    { q: "Who do you call when you need a hand?", vi: "Khi cần giúp đỡ bạn gọi ai?", hint: "Dùng **give me a hand**, **give me some advice**.",
      answers: [["I call my brother. He always gives me a hand.", "Tôi gọi anh trai. Anh ấy luôn giúp tôi."], ["My best friend. She gives me good advice.", "Bạn thân tôi. Cô ấy cho tôi những lời khuyên hay."]] },
    { q: "Have you ever given up something?", vi: "Bạn đã từng bỏ thứ gì chưa?", hint: "Dùng **give up + V-ing / N**.",
      answers: [["Yes, I gave up drinking soft drinks last year.", "Có, năm ngoái tôi bỏ uống nước ngọt."], ["I tried to give up coffee, but I couldn't!", "Tôi đã thử bỏ cà phê nhưng không được!"]] },
    { q: "What's the best present you were ever given?", vi: "Món quà tuyệt nhất bạn từng được tặng là gì?", hint: "Dùng **I was given + vật + by + người**.",
      answers: [["I was given a bike by my dad when I was ten.", "Năm mười tuổi tôi được bố tặng một chiếc xe đạp."], ["A letter from my grandmother. I still keep it.", "Một lá thư của bà. Tôi vẫn còn giữ."]] }
  ],
  exercises: [
    { title: "Phần 1: Điền từ", items: [
      { q: "Can you give ___ the remote control? (tôi)", a: ["me"], hint: "cho tôi" },
      { q: "That's my phone. Give it ___ me!", a: ["to"], hint: "đưa cho" },
      { q: "Last year I ___ my sister a bike. (give)", a: ["gave"], hint: "quá khứ" },
      { q: "Can you give me a ___? This bag is heavy.", a: ["hand"], hint: "giúp một tay" },
      { q: "I'll give you a ___ home in my car.", a: ["lift", "ride"], hint: "chở về" },
      { q: "She gave up ___ meat last year. (eat)", a: ["eating"], hint: "give up + V-ing" },
      { q: "I was ___ a free T-shirt at the event. (give)", a: ["given"], hint: "được tặng" }
    ] },
    { title: "Phần 2: Chọn câu đúng", items: [
      { q: "“Đưa nó cho tôi.”", options: ["Give me it.", "Give it to me.", "Give to me it."], a: 1, why: "Vật là đại từ → **give it to me**." },
      { q: "“Bạn cho tôi lời khuyên được không?”", options: ["Can you give me an advice?", "Can you give me some advice?", "Can you give me advices?"], a: 1, why: "advice không đếm được: **some advice**." },
      { q: "“Đừng bỏ cuộc!”", options: ["Don't give out!", "Don't give up!", "Don't give away!"], a: 1, why: "Bỏ cuộc: **give up**." },
      { q: "“Gọi cho tôi nhé.”", options: ["Give me a call.", "Give a call me.", "Give to me a call."], a: 0, why: "**give me a call**." },
      { q: "“Trả lại tôi cuốn sách.”", options: ["Put me back my book.", "Give me back my book.", "Give back me my book."], a: 1, why: "Trả lại cho người: **give me back** + vật." }
    ] }
  ],
  vocab: [["give – gave – given", "đưa, cho, tặng"], ["give sb sth", "đưa ai cái gì"], ["give sth to sb", "đưa cái gì cho ai"], ["Give it to me.", "Đưa nó cho tôi."], ["give sb a call", "gọi cho ai"], ["give sb a hand", "giúp ai một tay"], ["give sb a lift", "chở ai"], ["give sb (some) advice", "khuyên ai"], ["give sb a discount", "giảm giá cho ai"], ["give up (+ V-ing)", "bỏ cuộc, từ bỏ"], ["give back", "trả lại"], ["give away", "cho đi"], ["give out", "phát"], ["be given", "được tặng"]],
  tips: [
    "Nhớ công thức chống lỗi: **give + it / them + to + người**.",
    "Thay **help me** bằng **give me a hand**, **call me** bằng **give me a call** để nói tự nhiên hơn.",
    "Khi mặc cả: “Can you **give me a discount**?”",
    "Dán câu “**Don't give up!**” lên bàn học để tự động viên."
  ]
};
