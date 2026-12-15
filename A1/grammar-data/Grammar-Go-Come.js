/* Cách dùng từ thông dụng: go và come (đi / đến, go + V-ing, go home, cụm động từ). Hiển thị bởi grammar-lesson.js. */
window.A1_GRAMMAR = {
  icon: "🚶",
  short: "go và come",
  hero: ["Phân biệt go và come", "go to work · come here · go shopping · go out · come back"],
  desc: "**go** và **come** đều nghĩa là “đi / đến”, nhưng khác **hướng**: **go** là đi **ra xa** chỗ người nói, **come** là đến **gần** chỗ người nói hoặc người nghe. Bài này giúp bạn chọn đúng go hay come, dùng **go + V-ing** cho các hoạt động (go swimming, go shopping) và các cụm động từ hằng ngày như **go out, come back, come in**.",
  chips: ["go vs come", "go to / go home", "go + V-ing", "go for a…", "Cụm động từ"],
  goal: [
    "Chọn đúng **go** (đi xa) và **come** (đến gần): “**Come** here!”, “I'm **coming**!”",
    "Dùng **go to + nơi** và **go home / go there** (không có to).",
    "Nói hoạt động bằng **go + V-ing**: **go shopping, go swimming, go fishing**.",
    "Dùng **go for a walk / a drink / a run** để rủ rê.",
    "Dùng các cụm: **go out, go back, come in, come back, come from, come with**."
  ],
  sections: [
    { nav: "↔️ go vs come", title: "go = đi ra xa, come = đến gần", sub: "Come here! · I'm coming! · Can I come with you?",
      intro: [
        "Dạng: **go – went – gone**; **come – came – come**.",
        "**come** dùng khi chuyển động **hướng về** chỗ người nói **hoặc** chỗ người nghe. Vì vậy khi ai gọi bạn, bạn trả lời “**I'm coming!**” (không phải I'm going), vì bạn đang đi **về phía** người gọi.",
        "**go** dùng khi chuyển động **ra xa**, đến một nơi khác mà cả hai người đều không ở đó."
      ],
      formulas: [
        { f: "come = về phía người nói / người nghe   /   go = đến nơi khác",
          mean: "**chọn động từ theo hướng di chuyển**.",
          parts: [
            ["Come here!", "đến đây (chỗ tôi)."],
            ["I'm coming!", "tôi đến ngay (chỗ bạn)."],
            ["Can I come with you?", "tôi đi cùng bạn được không (tham gia chuyến đi của bạn)."],
            ["Come to my party!", "đến tiệc của tôi (nơi tôi sẽ ở)."],
            ["I'm going to the bank.", "tôi đi ngân hàng (nơi khác)."]
          ],
          use: "khi mời ai đến nhà, khi được gọi, khi xin đi cùng, khi nói mình đi đâu.",
          note: "Người Việt thường dịch “Tôi tới đây!” thành “I'm going!”. Câu này lại có nghĩa “Tôi đi đây (rời đi)”. Khi đi **về phía** người gọi phải nói **I'm coming!**",
          ex: [["Come here, I want to show you something.", "Lại đây, tôi muốn cho bạn xem cái này."], ["Dinner's ready! – I'm coming!", "Cơm xong rồi! – Con tới đây!"], ["Can you come to my birthday party?", "Bạn đến dự tiệc sinh nhật mình được không?"], ["I'm going to the supermarket. Do you want to come?", "Mình đi siêu thị. Bạn có muốn đi cùng không?"], ["I'm tired. I'm going to bed.", "Tôi mệt rồi. Tôi đi ngủ đây."]] }
      ],
      mistakes: [
        ["Dinner's ready! – I'm going!", "Dinner's ready! – I'm coming!", "Đi về phía người gọi: **coming**."],
        ["Can I go with you?", "Can I come with you?", "Xin tham gia cùng người nghe: **come with you**."],
        ["Yesterday I goed to school.", "Yesterday I went to school.", "go – **went** – gone."]
      ],
      talk: { title: "TÌNH HUỐNG: RỦ ĐI CÀ PHÊ", turns: [
        ["A", "I'm going to the café on the corner. Do you want to come?", "Mình ra quán cà phê ở góc phố. Bạn có muốn đi không?"],
        ["B", "Yes! Wait, I'm coming.", "Có! Đợi chút, mình tới đây."],
        ["A", "Can Lan come with us too?", "Lan đi cùng được không?"],
        ["B", "She went home early. She isn't coming.", "Lan về sớm rồi. Bạn ấy không đến đâu."]
      ] },
      tip: "Hướng **về** mình hoặc người nghe → **come**. Hướng **đi xa** → **go**." },

    { nav: "📍 go to / go home", title: "go to + nơi chốn, go home", sub: "go to work · go to bed · go home · go abroad",
      intro: [
        "Đi đến đâu: **go to + nơi chốn**. Nhưng với **home, there, here, abroad, downstairs** thì **không có to**.",
        "Một số nơi đi với **go to** mà **không có the** khi nói mục đích chính của nơi đó: go to **school**, go to **work**, go to **bed**, go to **church**, go to **hospital** (Anh)."
      ],
      formulas: [
        { f: "go to + nơi   /   go home / there / abroad",
          mean: "**đi đến (nơi nào)**.",
          parts: [
            ["go to + the + nơi", "go to **the** bank, go to **the** cinema, go to **the** beach"],
            ["go to + nơi (không the)", "go to work, go to school, go to bed, go to university"],
            ["không có to", "go **home**, go **there**, go **abroad** (ra nước ngoài), go **downstairs**"],
            ["come cũng vậy", "come **to** my house, come **home**, come **here**"]
          ],
          use: "khi kể thói quen hằng ngày, kế hoạch đi đâu.",
          note: "Hai lỗi kinh điển: “go **to home**” và “go to **the** bed”. Đúng: **go home**, **go to bed**.",
          ex: [["I go to work at eight.", "Tôi đi làm lúc tám giờ."], ["What time do you go to bed?", "Bạn đi ngủ lúc mấy giờ?"], ["Let's go home. It's late.", "Về nhà thôi. Muộn rồi."], ["We're going to the beach this weekend.", "Cuối tuần này chúng tôi đi biển."], ["Have you ever been abroad?", "Bạn đã bao giờ ra nước ngoài chưa?"]] }
      ],
      mistakes: [
        ["I go to home at six.", "I go home at six.", "**go home** không có to."],
        ["I go to the bed at eleven.", "I go to bed at eleven.", "Đi ngủ: **go to bed** (không the)."],
        ["I want to go to abroad.", "I want to go abroad.", "**go abroad** không có to."]
      ],
      talk: { title: "TÌNH HUỐNG: KỂ VỀ MỘT NGÀY", turns: [
        ["A", "What time do you go to work?", "Bạn đi làm lúc mấy giờ?"],
        ["B", "At half past seven. I go home at about six.", "Bảy rưỡi. Mình về nhà khoảng sáu giờ."],
        ["A", "And after dinner?", "Còn sau bữa tối?"],
        ["B", "I go to the gym, and I go to bed at eleven.", "Mình đi tập gym, và đi ngủ lúc mười một giờ."]
      ] },
      tip: "**home, there, abroad**: không to. **bed, work, school**: có to nhưng không the." },

    { nav: "🏊 go + V-ing", title: "go + V-ing: đi làm hoạt động gì", sub: "go shopping · go swimming · go fishing · go for a walk",
      intro: [
        "Với các **hoạt động giải trí, thể thao, mua sắm**, tiếng Anh dùng **go + V-ing**. Không có “to” ở giữa.",
        "Một cách khác để rủ rê: **go for a + danh từ**: go for a walk, go for a drink."
      ],
      table: { head: ["Cụm", "Nghĩa", "Ví dụ"], say: [0, 2],
        rows: [
          ["go shopping", "đi mua sắm", "Let's go shopping on Saturday."],
          ["go swimming", "đi bơi", "I go swimming twice a week."],
          ["go running / jogging", "đi chạy bộ", "He goes running every morning."],
          ["go fishing", "đi câu cá", "My dad went fishing yesterday."],
          ["go camping", "đi cắm trại", "We went camping in Ba Vi."],
          ["go dancing", "đi nhảy", "Do you want to go dancing?"],
          ["go sightseeing", "đi tham quan", "We went sightseeing in Hue."],
          ["go for a walk", "đi dạo", "Let's go for a walk."],
          ["go for a drink / a coffee", "đi uống nước / cà phê", "Shall we go for a coffee?"],
          ["go out", "đi chơi (ra ngoài)", "Are you going out tonight?"]
        ] },
      formulas: [
        { f: "go + V-ing   /   go for a + N",
          mean: "**đi (làm hoạt động gì)**.",
          parts: [
            ["go + V-ing", "go shopping, go swimming, go fishing"],
            ["quá khứ", "**went** swimming, **went** shopping"],
            ["go for a + N", "go for a walk / a run / a swim / a drink / a meal"],
            ["rủ rê", "**Let's go** shopping! **Shall we go for** a coffee?"]
          ],
          use: "khi kể sở thích, kế hoạch cuối tuần, rủ bạn đi chơi.",
          note: "Không nói “go to shopping” hay “go to swim”. Đúng: **go shopping**, **go swimming**. Nhưng đi đến **nơi** thì vẫn dùng to: go **to** the swimming pool.",
          ex: [["I love going shopping with my sister.", "Tôi thích đi mua sắm với chị gái."], ["We went swimming at the hotel pool.", "Chúng tôi đi bơi ở bể bơi khách sạn."], ["Let's go for a walk after dinner.", "Đi dạo sau bữa tối nhé."], ["Do you want to go for a coffee?", "Bạn có muốn đi uống cà phê không?"], ["Are you going out tonight?", "Tối nay bạn có đi chơi không?"]] }
      ],
      mistakes: [
        ["Let's go to shopping.", "Let's go shopping.", "**go + V-ing**, không có to."],
        ["I go to swim every day.", "I go swimming every day.", "Hoạt động: **go swimming**."],
        ["We went to a walk.", "We went for a walk.", "Đi dạo: **go for a walk**."]
      ],
      talk: { title: "TÌNH HUỐNG: KẾ HOẠCH CUỐI TUẦN", turns: [
        ["A", "What are you doing this weekend?", "Cuối tuần này bạn làm gì?"],
        ["B", "I'm going shopping on Saturday morning.", "Sáng thứ Bảy mình đi mua sắm."],
        ["A", "Do you want to go swimming on Sunday?", "Chủ nhật bạn có muốn đi bơi không?"],
        ["B", "Sure! And then we can go for a coffee.", "Được! Rồi mình đi uống cà phê luôn."]
      ] },
      tip: "Hoạt động **-ing** → **go + V-ing** (không to). Rủ nhẹ nhàng → **go for a** walk / coffee." },

    { nav: "🔗 Cụm động từ", title: "Cụm động từ với go và come", sub: "go out · go back · come in · come back · come from · come on",
      intro: [
        "go và come kết hợp với các từ nhỏ tạo thành các cụm dùng mỗi ngày. Hãy để ý **hướng** của go (đi xa) và come (về gần) vẫn giữ nguyên trong cụm."
      ],
      table: { head: ["Cụm", "Nghĩa", "Ví dụ"], say: [0, 2],
        rows: [
          ["go out", "ra ngoài, đi chơi", "We go out every Friday."],
          ["go back (to)", "quay lại (nơi khác)", "I want to go back to Hoi An."],
          ["go on", "tiếp tục; xảy ra", "Go on, I'm listening. What's going on?"],
          ["come in", "vào (chỗ người nói)", "Come in, please!"],
          ["come back", "quay về (chỗ người nói)", "When are you coming back?"],
          ["come from", "đến từ (quê)", "Where do you come from?"],
          ["come on", "Nào! / Nhanh lên!", "Come on, we're late!"],
          ["come over", "ghé chơi (nhà)", "Come over for dinner!"]
        ] },
      formulas: [
        { f: "go out / go back / go on",
          mean: "**ra ngoài / quay lại / tiếp tục**.",
          parts: [
            ["go out", "ra ngoài; đi chơi (buổi tối): I don't **go out** much."],
            ["go back to", "quay lại một nơi: **go back to** work, **go back to** my hometown."],
            ["go on", "tiếp tục: **Go on!** (Nói tiếp đi!) · **What's going on?** (Có chuyện gì vậy?)"]
          ],
          use: "khi rủ đi chơi tối, kể chuyện về quê, khuyến khích người khác nói tiếp.",
          note: "**What's going on?** là câu rất hay nghe trong phim = “Chuyện gì đang xảy ra vậy?”",
          ex: [["Do you want to go out tonight?", "Tối nay bạn muốn đi chơi không?"], ["I go back to my hometown every Tết.", "Tết nào tôi cũng về quê."], ["What's going on? Why is everyone here?", "Chuyện gì vậy? Sao mọi người ở đây?"]] },
        { f: "come in / come back / come from / come on / come over",
          mean: "**vào / quay về / đến từ / nào! / ghé chơi**.",
          parts: [
            ["come in", "mời vào: **Come in** and sit down."],
            ["come back", "trở lại chỗ người nói: I'll **come back** tomorrow."],
            ["come from", "quê ở: I **come from** Hai Phong. = I'm from Hai Phong."],
            ["come on", "giục: **Come on!** Hurry up! · động viên: **Come on**, you can do it!"],
            ["come over", "ghé nhà: Why don't you **come over** on Sunday?"]
          ],
          use: "khi đón khách, hẹn quay lại cửa hàng, giới thiệu quê quán, rủ bạn đến nhà.",
          note: "Hỏi quê: “Where **do** you **come from**?” hoặc “Where **are** you **from**?”. Không trộn: “Where are you come from?” là sai.",
          ex: [["Come in! Make yourself at home.", "Vào đi! Cứ tự nhiên như ở nhà."], ["I'll come back later.", "Lát nữa tôi quay lại."], ["Where do you come from? – I come from Hue.", "Bạn quê ở đâu? – Tôi quê ở Huế."], ["Come on! The film starts in five minutes.", "Nhanh lên! Phim bắt đầu sau năm phút nữa."], ["Do you want to come over for dinner?", "Bạn có muốn ghé nhà mình ăn tối không?"]] }
      ],
      mistakes: [
        ["Where are you come from?", "Where do you come from?", "**Where do you come from?** hoặc **Where are you from?**"],
        ["Go in, please! (mời khách vào nhà mình)", "Come in, please!", "Khách vào chỗ **mình**: **come in**."],
        ["I will come back to Hanoi next year. (khi đang ở TP.HCM, nói với người ở TP.HCM)", "I will go back to Hanoi next year.", "Quay lại nơi **khác** chỗ hai người đang ở: **go back**."]
      ],
      talk: { title: "TÌNH HUỐNG: KHÁCH ĐẾN CHƠI", turns: [
        ["A", "Hi! Come in, come in!", "Chào! Vào đi, vào đi!"],
        ["B", "Thanks. Where does your new flatmate come from?", "Cảm ơn. Bạn cùng phòng mới của bạn quê ở đâu?"],
        ["A", "From Can Tho. She went out, but she'll come back soon.", "Cần Thơ. Bạn ấy ra ngoài rồi, nhưng sắp về."],
        ["B", "Great. Can she come over to my party next week?", "Tuyệt. Tuần sau bạn ấy ghé tiệc của mình được không?"],
        ["A", "I'm sure she can. Come on, let's eat!", "Chắc chắn được. Nào, ăn thôi!"]
      ] },
      tip: "**come in / come back / come over**: về phía mình. **go out / go back**: đi xa khỏi chỗ đang ở." }
  ],
  speak: [
    { q: "Where do you come from?", vi: "Bạn quê ở đâu?", hint: "Dùng **I come from…** hoặc **I'm from…**",
      answers: [["I come from Nghe An, but I live in Hanoi now.", "Tôi quê ở Nghệ An, nhưng giờ sống ở Hà Nội."], ["I'm from Saigon. I was born there.", "Tôi là người Sài Gòn. Tôi sinh ra ở đó."]] },
    { q: "What time do you go to bed and go to work?", vi: "Bạn đi ngủ và đi làm lúc mấy giờ?", hint: "Dùng **go to bed**, **go to work** (không the).",
      answers: [["I go to bed at eleven and go to work at eight.", "Tôi đi ngủ lúc mười một giờ và đi làm lúc tám giờ."], ["I usually go to bed late, around midnight.", "Tôi thường ngủ muộn, khoảng nửa đêm."]] },
    { q: "What did you do last weekend?", vi: "Cuối tuần trước bạn làm gì?", hint: "Dùng **went + V-ing** hoặc **went for a…**",
      answers: [["I went shopping and then went for a coffee with friends.", "Tôi đi mua sắm rồi đi cà phê với bạn bè."], ["I went swimming on Saturday and went out for dinner on Sunday.", "Thứ Bảy tôi đi bơi và Chủ nhật đi ăn tối ở ngoài."]] },
    { q: "Do you often go out in the evening?", vi: "Bạn có hay đi chơi buổi tối không?", hint: "Dùng **go out**, **stay at home**.",
      answers: [["Not often. I go out on Fridays only.", "Không thường xuyên. Tôi chỉ đi chơi tối thứ Sáu."], ["Yes, I often go out with my friends after work.", "Có, tôi hay đi chơi với bạn sau giờ làm."]] },
    { q: "Invite your friend to your home this weekend.", vi: "Hãy mời bạn của bạn đến nhà chơi cuối tuần này.", hint: "Dùng **come over / come to my house**.",
      answers: [["Would you like to come over for dinner on Saturday?", "Thứ Bảy bạn có muốn ghé nhà mình ăn tối không?"], ["Why don't you come to my house this Sunday? We can watch a film.", "Chủ nhật này sao bạn không đến nhà mình? Mình xem phim."]] }
  ],
  exercises: [
    { title: "Phần 1: Điền go / come (đúng dạng) hoặc giới từ", items: [
      { q: "Mum: “Dinner's ready!” – Child: “I'm ___!”", a: ["coming"], hint: "tới ngay" },
      { q: "Yesterday I ___ to the cinema with my friends.", a: ["went"], hint: "quá khứ của go" },
      { q: "It's late. Let's go ___.", a: ["home"], hint: "về nhà" },
      { q: "I usually go ___ bed at eleven.", a: ["to"], hint: "đi ngủ" },
      { q: "We went ___ in Hoi An. (sightsee)", a: ["sightseeing"], hint: "go + V-ing" },
      { q: "Let's go ___ a walk.", a: ["for"], hint: "đi dạo" },
      { q: "Where do you come ___?", a: ["from"], hint: "quê ở đâu" },
      { q: "Come ___! The door is open.", a: ["in"], hint: "mời vào" }
    ] },
    { title: "Phần 2: Chọn câu đúng", items: [
      { q: "“Tôi đi bơi mỗi sáng.”", options: ["I go to swim every morning.", "I go swimming every morning.", "I go to swimming every morning."], a: 1, why: "**go + V-ing**." },
      { q: "Bạn hỏi xin đi cùng người đang nói chuyện:", options: ["Can I go with you?", "Can I come with you?", "Can I come to you?"], a: 1, why: "Tham gia cùng người nghe: **come with you**." },
      { q: "“Tôi muốn ra nước ngoài.”", options: ["I want to go to abroad.", "I want to go abroad.", "I want to come abroad."], a: 1, why: "**go abroad** không có to." },
      { q: "Mời khách vào nhà:", options: ["Go in, please.", "Come in, please.", "Come on, please."], a: 1, why: "Vào chỗ mình: **come in**." },
      { q: "“Có chuyện gì vậy?”", options: ["What's going on?", "What's coming on?", "What goes?"], a: 0, why: "**What's going on?**" }
    ] }
  ],
  vocab: [["go – went – gone", "đi"], ["come – came – come", "đến"], ["I'm coming!", "Tôi tới ngay!"], ["Can I come with you?", "Tôi đi cùng được không?"], ["go to work / school / bed", "đi làm / đi học / đi ngủ"], ["go home / abroad", "về nhà / ra nước ngoài"], ["go shopping / swimming", "đi mua sắm / đi bơi"], ["go for a walk / a coffee", "đi dạo / đi cà phê"], ["go out", "đi chơi, ra ngoài"], ["go back to", "quay lại"], ["What's going on?", "Chuyện gì vậy?"], ["come in", "vào"], ["come back", "quay về"], ["come from", "đến từ, quê ở"], ["Come on!", "Nhanh lên! / Cố lên!"], ["come over", "ghé chơi"]],
  tips: [
    "Tập phản xạ: mỗi khi có người gọi, trả lời ngay “**I'm coming!**”.",
    "Viết danh sách sở thích bằng **go + V-ing**: go swimming, go shopping, go camping…",
    "Nhớ ba từ **không có to**: go **home**, go **there**, go **abroad**.",
    "Rủ bạn đi chơi bằng: “Do you want to **go for a** coffee?” hoặc “Why don't you **come over**?”"
  ]
};
