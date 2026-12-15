/* Cách dùng từ thông dụng: get (nhận, mua, đến, trở nên, cụm động từ). Hiển thị bởi grammar-lesson.js. */
window.A1_GRAMMAR = {
  icon: "🎁",
  short: "Cách dùng get",
  hero: ["Cách dùng động từ get", "nhận · mua · đến nơi · trở nên · get up, get on…"],
  desc: "**get** là động từ “đa năng” nhất trong tiếng Anh giao tiếp. Người bản xứ dùng get thay cho rất nhiều động từ khác: **receive** (nhận), **buy** (mua), **arrive** (đến), **become** (trở nên)… Chỉ cần nắm chắc get, bạn sẽ nói tự nhiên hơn hẳn mà không cần học thêm nhiều từ khó.",
  chips: ["get + đồ vật", "get + nơi chốn", "get + tính từ", "Cụm động từ với get", "have got"],
  goal: [
    "Dùng **get + danh từ** với nghĩa nhận, mua, lấy, kiếm: “I **got** a message.”, “Can I **get** a coffee?”",
    "Dùng **get to / get home** để nói về việc **đến nơi**: “How do I **get to** the station?”",
    "Dùng **get + tính từ** để nói sự **thay đổi**: “It's **getting** cold.”, “I **got** lost.”",
    "Dùng đúng các cụm động từ hằng ngày: **get up, get on, get off, get in, get out, get back**.",
    "Phân biệt **have got** (có) với **got** (đã nhận / đã mua)."
  ],
  sections: [
    { nav: "📦 get + đồ vật", title: "get + danh từ: nhận, mua, lấy, kiếm được", sub: "get a message · get a coffee · get a job",
      intro: [
        "Khi đi với **danh từ chỉ đồ vật**, get có thể mang nghĩa **nhận được, mua, lấy, đi lấy, kiếm được**. Nghĩa cụ thể phụ thuộc vào ngữ cảnh.",
        "Dạng của get: **get – got – got** (Anh-Mỹ: gotten). Ngôi thứ ba số ít: **gets**. Dạng -ing: **getting** (gấp đôi chữ t)."
      ],
      table: { head: ["Câu", "get thay cho", "Nghĩa"], say: [0],
        rows: [
          ["I got your email.", "receive", "Tôi đã nhận được email của bạn."],
          ["Can I get a coffee, please?", "have / buy", "Cho tôi một ly cà phê nhé?"],
          ["I need to get some milk.", "buy", "Tôi cần mua ít sữa."],
          ["Can you get my bag, please?", "bring / fetch", "Bạn lấy giúp túi của tôi nhé?"],
          ["She got a new job.", "find / obtain", "Cô ấy có việc mới."],
          ["I'll get a taxi.", "take / catch", "Tôi sẽ bắt taxi."]
        ] },
      formulas: [
        { f: "S + get + danh từ",
          mean: "**nhận, mua, lấy, kiếm được** một thứ gì đó.",
          parts: [
            ["nhận", "get a letter / a message / a present / a call"],
            ["mua", "get some bread / a ticket / a new phone"],
            ["kiếm được", "get a job / a visa / good marks"],
            ["bắt (xe)", "get a bus / a taxi / a train"]
          ],
          use: "trong mọi tình huống hằng ngày: gọi món, mua sắm, kể chuyện nhận quà, đi lại. Dùng get nghe **thân mật, tự nhiên** hơn receive, purchase, obtain.",
          note: "Khi gọi món, “**Can I get** a coffee?” rất phổ biến (nhất là ở Mỹ). Lịch sự hơn: “**Could I have** a coffee, please?” Tránh nói “I want a coffee” vì nghe hơi cộc.",
          ex: [["Did you get my message?", "Bạn có nhận được tin nhắn của tôi không?"], ["I got a lovely present from my sister.", "Tôi nhận được một món quà dễ thương từ chị gái."], ["Can I get a large latte, please?", "Cho tôi một ly latte cỡ lớn nhé?"], ["My brother got a job in a bank.", "Anh tôi có việc làm ở ngân hàng."]] },
        { f: "S + get + người + đồ vật   /   get + đồ vật + for + người",
          mean: "**lấy / mua cái gì cho ai**.",
          parts: [
            ["get + sb + sth", "I'll **get you** a drink. (Tôi lấy đồ uống cho bạn.)"],
            ["get + sth + for + sb", "I **got** this scarf **for** my mum."],
            ["Can I get you…?", "mời: **Can I get you** anything? (Bạn có cần gì không?)"]
          ],
          use: "khi mời khách (“Can I get you a drink?”), kể chuyện mua quà (“What did you get for her birthday?”).",
          note: "Không nói “get to you a drink”. Người nhận đứng **ngay sau get** (không giới từ), hoặc đặt cuối câu với **for**.",
          ex: [["Can I get you a cup of tea?", "Tôi lấy cho bạn một tách trà nhé?"], ["I got a book for my dad.", "Tôi mua một cuốn sách cho bố."], ["What did you get her for her birthday?", "Bạn mua gì tặng cô ấy dịp sinh nhật?"]] }
      ],
      mistakes: [
        ["I getted a message.", "I got a message.", "Quá khứ của get là **got** (bất quy tắc)."],
        ["Can I get to you a drink?", "Can I get you a drink?", "Người nhận đứng ngay sau get, không có to."],
        ["She is geting a taxi.", "She is getting a taxi.", "get + -ing → **getting** (gấp đôi t)."]
      ],
      talk: { title: "TÌNH HUỐNG: KHÁCH ĐẾN NHÀ", turns: [
        ["A", "Come in! Can I get you a drink?", "Vào đi! Mình lấy đồ uống cho bạn nhé?"],
        ["B", "Just some water, please. Did you get my message?", "Cho mình ít nước thôi. Bạn có nhận tin nhắn của mình không?"],
        ["A", "Yes, I got it this morning. I got some cake for you too.", "Có, mình nhận sáng nay. Mình cũng mua ít bánh cho bạn đây."],
        ["B", "Thank you! By the way, I got a new job!", "Cảm ơn! À mà mình có việc mới rồi!"],
        ["A", "Wow, congratulations!", "Ồ, chúc mừng nhé!"]
      ] },
      tip: "Không biết dùng động từ gì cho “nhận, mua, lấy, kiếm”? Cứ dùng **get**, gần như luôn đúng trong văn nói." },

    { nav: "📍 get + nơi chốn", title: "get to / get home: đến nơi", sub: "How do I get to…? · I got home late",
      intro: [
        "Khi đi với **nơi chốn**, get nghĩa là **đến, tới nơi** (giống arrive / reach), nhấn mạnh **quá trình di chuyển**.",
        "Cần nhớ: **get to + nơi chốn**, nhưng **get home / get here / get there** thì **không có to**."
      ],
      formulas: [
        { f: "get to + nơi chốn   /   get home / here / there",
          mean: "**đến, tới (nơi nào)**.",
          parts: [
            ["get to + nơi", "get **to** work, get **to** school, get **to** the airport"],
            ["get home", "về đến nhà (không có to): What time did you **get home**?"],
            ["get here / there", "đến đây / đến đó: How long does it take to **get there**?"],
            ["How do I get to…?", "câu hỏi đường quan trọng nhất."]
          ],
          use: "khi hỏi đường (“How do I **get to** the museum?”), hỏi thời gian di chuyển (“How long does it take to **get there**?”), kể giờ về nhà.",
          note: "Người Việt hay nói “get to home” hoặc “arrive to the airport”. Đúng: **get home**, **arrive at** the airport / **get to** the airport.",
          ex: [["Excuse me, how do I get to the station?", "Xin lỗi, đi đến ga thế nào ạ?"], ["I usually get to work at eight.", "Tôi thường đến chỗ làm lúc tám giờ."], ["What time did you get home last night?", "Tối qua mấy giờ bạn về đến nhà?"], ["How long does it take to get there?", "Mất bao lâu để đến đó?"]] }
      ],
      mistakes: [
        ["I got to home at ten.", "I got home at ten.", "**get home** không có to."],
        ["How do I get the station?", "How do I get to the station?", "Đến nơi nào: **get to** + nơi chốn."]
      ],
      talk: { title: "TÌNH HUỐNG: HỎI ĐƯỜNG", turns: [
        ["A", "Excuse me, how do I get to the Opera House?", "Xin lỗi, đi đến Nhà hát Lớn thế nào ạ?"],
        ["B", "Take the number nine bus. It's the fourth stop.", "Đi xe buýt số chín. Đến điểm dừng thứ tư."],
        ["A", "How long does it take to get there?", "Mất bao lâu để đến đó?"],
        ["B", "About fifteen minutes. You'll get there before six.", "Khoảng mười lăm phút. Bạn sẽ đến trước sáu giờ."]
      ] },
      tip: "**get to** + tên nơi; còn **home, here, there** là trạng từ nên **bỏ to**: get home, get here, get there." },

    { nav: "🌡 get + tính từ", title: "get + tính từ: trở nên, bị", sub: "get cold · get tired · get lost · get married",
      intro: [
        "Khi đi với **tính từ** hoặc **quá khứ phân từ (V3)**, get nghĩa là **trở nên, bị, được**, diễn tả sự **thay đổi trạng thái**.",
        "Dạng **be getting + tính từ** (đang dần trở nên) rất hay dùng khi nói thời tiết, sức khỏe, thời gian: It's **getting** dark."
      ],
      table: { head: ["Cụm", "Nghĩa", "Ví dụ"], say: [0, 2],
        rows: [
          ["get cold / hot", "trở lạnh / nóng", "It's getting cold."],
          ["get tired / hungry", "thấy mệt / đói", "I get tired easily."],
          ["get better / worse", "khá hơn / tệ hơn", "Your English is getting better."],
          ["get lost", "bị lạc", "We got lost in the old town."],
          ["get married", "kết hôn", "They got married last year."],
          ["get ready / dressed", "chuẩn bị / mặc quần áo", "Get ready! We're late."]
        ] },
      formulas: [
        { f: "S + get + tính từ / V3",
          mean: "**trở nên / bị / được**: thay đổi từ trạng thái này sang trạng thái khác.",
          parts: [
            ["get + tính từ", "get angry, get bored, get old, get sick"],
            ["be getting + tính từ", "đang dần: It's **getting** late. Prices are **getting** higher."],
            ["get + V3", "bị / được: get lost, get married, get hurt, get paid"],
            ["get + so sánh hơn", "ngày càng: get **better**, get **bigger**, get **more expensive**"]
          ],
          use: "khi nói thời tiết, cảm xúc thay đổi, sự kiện cuộc đời: “I **got** married in 2020.”, “Don't **get** angry!”",
          note: "So sánh: “I **am** married” (tôi đã có gia đình, trạng thái) và “I **got** married in May” (tôi cưới vào tháng Năm, sự kiện). Trong văn nói, **got married** tự nhiên hơn “I married in May”.",
          ex: [["It's getting dark. Let's go home.", "Trời tối dần rồi. Về nhà thôi."], ["I always get hungry at eleven.", "Tôi lúc nào cũng thấy đói lúc mười một giờ."], ["We got lost on the way to the hotel.", "Chúng tôi bị lạc trên đường đến khách sạn."], ["My sister got married last month.", "Chị tôi kết hôn tháng trước."], ["Your English is getting better and better.", "Tiếng Anh của bạn ngày càng tốt hơn."]] }
      ],
      mistakes: [
        ["We were lost the way.", "We got lost.", "Bị lạc: **get lost**."],
        ["It's getting more cold.", "It's getting colder.", "Tính từ ngắn: **colder**, không dùng more cold."],
        ["I married last year.", "I got married last year.", "Kết hôn (sự kiện, không tân ngữ): **got married** tự nhiên hơn."]
      ],
      talk: { title: "TÌNH HUỐNG: ĐI DẠO BUỔI TỐI", turns: [
        ["A", "It's getting cold. Do you want my jacket?", "Trời lạnh dần rồi. Bạn mặc áo khoác của mình không?"],
        ["B", "Thanks. I'm also getting tired.", "Cảm ơn. Mình cũng thấy mệt rồi."],
        ["A", "Let's get a taxi. I don't want to get lost again.", "Bắt taxi đi. Mình không muốn bị lạc nữa."],
        ["B", "Good idea. It's getting late anyway.", "Ý hay. Dù sao cũng muộn rồi."]
      ] },
      tip: "Thấy sự **thay đổi** (lạnh dần, mệt dần, tốt lên) thì nghĩ ngay đến **get / be getting + tính từ**." },

    { nav: "🚌 Cụm động từ", title: "Cụm động từ với get", sub: "get up · get on / off · get in / out · get back · get on with",
      intro: [
        "get kết hợp với các giới từ, trạng từ nhỏ (**up, on, off, in, out, back**) tạo thành **cụm động từ** dùng hằng ngày. Nghĩa của cụm thường khác nghĩa từng từ, nên hãy học **cả cụm**.",
        "Quy tắc lên xuống xe: xe **lớn** (bus, train, plane, bike) dùng **get on / get off**; xe **nhỏ** (car, taxi) dùng **get in / get out of**."
      ],
      table: { head: ["Cụm", "Nghĩa", "Ví dụ"], say: [0, 2],
        rows: [
          ["get up", "thức dậy, đứng dậy", "I get up at six."],
          ["get on / get off", "lên / xuống (xe buýt, tàu, máy bay)", "Get off at the next stop."],
          ["get in / get out of", "lên / xuống (ô tô, taxi)", "Get in the car!"],
          ["get back", "trở về", "When did you get back from Japan?"],
          ["get on with", "hòa thuận với", "I get on well with my boss."],
          ["get over", "vượt qua, khỏi (bệnh)", "I'm getting over a cold."]
        ] },
      formulas: [
        { f: "get + up / on / off / in / out / back",
          mean: "**cụm động từ chỉ di chuyển**: dậy, lên xe, xuống xe, vào, ra, về.",
          parts: [
            ["get up", "thức dậy (ra khỏi giường). Khác **wake up** (tỉnh giấc)."],
            ["get on / off + bus, train", "lên / xuống phương tiện lớn, có thể đứng đi lại bên trong."],
            ["get in / out of + car, taxi", "lên / xuống xe nhỏ, phải cúi người."],
            ["get back (from)", "về lại: I **got back from** Da Nang yesterday."]
          ],
          use: "khi kể thói quen buổi sáng, chỉ đường, đi xe buýt, taxi, kể chuyện đi du lịch về.",
          note: "**wake up** = tỉnh giấc, **get up** = ra khỏi giường. “I woke up at six but got up at seven.” (Sáu giờ tôi tỉnh, bảy giờ mới dậy.)",
          ex: [["I wake up at six, but I get up at half past six.", "Tôi tỉnh lúc sáu giờ nhưng sáu rưỡi mới dậy."], ["Get off the bus at the third stop.", "Xuống xe buýt ở điểm dừng thứ ba."], ["Get in! I'll drive you home.", "Lên xe đi! Tôi chở bạn về."], ["We got back from holiday last night.", "Tối qua chúng tôi đi nghỉ về."]] },
        { f: "get on (well) with + người   /   get over + bệnh, chuyện buồn",
          mean: "**hòa hợp với ai** / **vượt qua, khỏi**.",
          parts: [
            ["get on well with", "hợp, hòa thuận: I **get on well with** my colleagues."],
            ["not get on with", "không hợp: My brother and I don't **get on**."],
            ["get over", "khỏi bệnh, vượt qua nỗi buồn: She's **getting over** the flu."]
          ],
          use: "khi nói về quan hệ đồng nghiệp, gia đình, hỏi thăm người ốm.",
          note: "Đây là cụm của Anh-Anh; Anh-Mỹ hay nói **get along with**. Cả hai đều đúng.",
          ex: [["Do you get on well with your neighbours?", "Bạn có hòa thuận với hàng xóm không?"], ["I'm getting over a bad cold.", "Tôi đang khỏi một trận cảm nặng."], ["She gets along with everyone.", "Cô ấy hòa đồng với mọi người."]] }
      ],
      mistakes: [
        ["I got in the bus.", "I got on the bus.", "Xe buýt, tàu, máy bay: **get on**."],
        ["Get out the taxi here, please.", "Get out of the taxi here, please.", "Xuống taxi: **get out of** + xe."],
        ["I get on well my boss.", "I get on well with my boss.", "Cần **with** trước người."]
      ],
      talk: { title: "TÌNH HUỐNG: ĐI LÀM NGÀY ĐẦU", turns: [
        ["A", "How do you get to the office?", "Bạn đến văn phòng bằng cách nào?"],
        ["B", "I get on the bus at seven and get off at Kim Ma.", "Mình lên xe buýt lúc bảy giờ và xuống ở Kim Mã."],
        ["A", "That's early! What time do you get up?", "Sớm thế! Bạn dậy lúc mấy giờ?"],
        ["B", "At six. But it's OK. I get on well with my new team.", "Sáu giờ. Nhưng không sao. Mình hợp với nhóm mới lắm."]
      ] },
      tip: "Xe **to** (bus, train): **on / off**. Xe **nhỏ** (car, taxi): **in / out of**. Dậy khỏi giường: **get up**." },

    { nav: "🤝 have got", title: "have got = have (có)", sub: "I've got a sister · Have you got a pen?",
      intro: [
        "Trong tiếng Anh-Anh, **have got** dùng rất nhiều với nghĩa **có** (sở hữu, quan hệ, bệnh), giống **have**. Đây **không phải** thì hiện tại hoàn thành theo nghĩa “đã nhận”.",
        "**have got** chỉ dùng ở **hiện tại**. Nói quá khứ thì dùng **had**."
      ],
      formulas: [
        { f: "S + have / has got + N   /   Have / Has + S + got + N?",
          mean: "**có**: sở hữu đồ vật, người thân, bệnh.",
          parts: [
            ["khẳng định", "I**'ve got** two brothers. She**'s got** a car."],
            ["phủ định", "I **haven't got** time. He **hasn't got** a phone."],
            ["câu hỏi", "**Have** you **got** a pen? – Yes, I have. / No, I haven't."],
            ["bệnh", "I**'ve got** a headache / a cold."]
          ],
          use: "khi hỏi mượn đồ (“Have you got a pen?”), giới thiệu gia đình, nói bệnh.",
          note: "Không dùng do / does với have got. Sai: “Do you have got…?” Đúng: “**Have you got…?**” hoặc “**Do you have…?**”",
          ex: [["I've got two sisters and a brother.", "Tôi có hai chị gái và một anh trai."], ["Have you got a pen I can borrow?", "Bạn có bút cho tôi mượn không?"], ["Sorry, I haven't got time now.", "Xin lỗi, bây giờ tôi không có thời gian."], ["She's got a bad headache.", "Cô ấy bị đau đầu nặng."]] }
      ],
      mistakes: [
        ["Do you have got a car?", "Have you got a car?", "Không dùng do với have got."],
        ["I had got a cold yesterday.", "I had a cold yesterday.", "Quá khứ dùng **had**, không dùng have got."]
      ],
      talk: { title: "TÌNH HUỐNG: TRONG LỚP HỌC", turns: [
        ["A", "Have you got a pen? I've forgotten mine.", "Bạn có bút không? Mình quên mang rồi."],
        ["B", "Yes, I've got two. Here you are.", "Có, mình có hai cái. Đây."],
        ["A", "Thanks. Have you got the homework too?", "Cảm ơn. Bạn có làm bài tập về nhà không?"],
        ["B", "Sorry, I haven't got it. I've got a cold and stayed in bed.", "Xin lỗi, mình không có. Mình bị cảm nên nằm nhà."]
      ] },
      tip: "**have got** = **have** (có), chỉ dùng ở hiện tại. Hỏi: **Have you got…?** Không thêm do." }
  ],
  speak: [
    { q: "What time do you get up on weekdays?", vi: "Ngày thường bạn dậy lúc mấy giờ?", hint: "Dùng **get up**, có thể thêm **wake up**.",
      answers: [["I get up at six thirty on weekdays.", "Ngày thường tôi dậy lúc sáu rưỡi."], ["I wake up at six, but I get up at seven.", "Tôi tỉnh lúc sáu giờ nhưng bảy giờ mới dậy."]] },
    { q: "How do you get to work or school?", vi: "Bạn đến chỗ làm hoặc trường bằng cách nào?", hint: "Dùng **get to work / school**, **get on / off the bus**.",
      answers: [["I get to work by motorbike. It takes twenty minutes.", "Tôi đến chỗ làm bằng xe máy. Mất hai mươi phút."], ["I get on the bus near my house and get off near the school.", "Tôi lên xe buýt gần nhà và xuống gần trường."]] },
    { q: "What did you get for your last birthday?", vi: "Sinh nhật vừa rồi bạn nhận được gì?", hint: "Dùng **got + đồ vật + from + người**.",
      answers: [["I got a new watch from my parents.", "Tôi được bố mẹ tặng một chiếc đồng hồ mới."], ["I got lots of messages and a cake from my friends.", "Tôi nhận được nhiều tin nhắn và một cái bánh từ bạn bè."]] },
    { q: "Do you get on well with your colleagues or classmates?", vi: "Bạn có hòa thuận với đồng nghiệp hoặc bạn cùng lớp không?", hint: "Dùng **get on well with**.",
      answers: [["Yes, I get on well with everyone in my team.", "Có, tôi hòa thuận với mọi người trong nhóm."], ["Mostly yes, but I don't get on with one person.", "Phần lớn là có, nhưng tôi không hợp với một người."]] },
    { q: "What happens to you when you don't sleep enough?", vi: "Bạn thế nào khi ngủ không đủ?", hint: "Dùng **get + tính từ**: get tired, get angry, get a headache.",
      answers: [["I get tired and I get angry easily.", "Tôi thấy mệt và dễ cáu."], ["I usually get a headache.", "Tôi thường bị đau đầu."]] },
    { q: "Have you got any brothers or sisters?", vi: "Bạn có anh chị em không?", hint: "Trả lời với **I've got / I haven't got**.",
      answers: [["Yes, I've got one older brother.", "Có, tôi có một anh trai."], ["No, I haven't got any. I'm an only child.", "Không, tôi không có. Tôi là con một."]] }
  ],
  exercises: [
    { title: "Phần 1: Điền từ", items: [
      { q: "Yesterday I ___ a letter from my grandmother. (get)", a: ["got"], hint: "quá khứ của get" },
      { q: "How do I get ___ the airport?", a: ["to"], hint: "đến nơi" },
      { q: "What time did you get ___ last night?", a: ["home"], hint: "về nhà" },
      { q: "It's getting ___. Put on your coat. (cold)", a: ["cold"], hint: "trở lạnh" },
      { q: "We got ___ in the city because we didn't have a map.", a: ["lost"], hint: "bị lạc" },
      { q: "Get ___ the bus at the next stop.", a: ["off"], hint: "xuống xe buýt" },
      { q: "I get on well ___ my neighbours.", a: ["with"], hint: "hòa thuận với" },
      { q: "___ you got a pen?", a: ["have"], hint: "bạn có… không" }
    ] },
    { title: "Phần 2: Chọn câu đúng", items: [
      { q: "“Tôi lên taxi.”", options: ["I got on the taxi.", "I got in the taxi.", "I got to the taxi."], a: 1, why: "Xe nhỏ (car, taxi) dùng **get in**." },
      { q: "“Họ cưới nhau năm ngoái.”", options: ["They got married last year.", "They got marry last year.", "They were married with last year."], a: 0, why: "Kết hôn (sự kiện): **get married**." },
      { q: "“Tôi về nhà lúc mười giờ.”", options: ["I got to home at ten.", "I got home at ten.", "I got the home at ten."], a: 1, why: "**get home** không có to." },
      { q: "“Bạn có xe ô tô không?”", options: ["Do you have got a car?", "Have you got a car?", "Have you get a car?"], a: 1, why: "**Have you got…?** – không dùng do." },
      { q: "“Tiếng Anh của bạn ngày càng tốt hơn.”", options: ["Your English is getting better.", "Your English is getting more good.", "Your English gets gooder."], a: 0, why: "good → **better**; be getting = đang dần." }
    ] }
  ],
  vocab: [["get + N", "nhận / mua / lấy / kiếm được"], ["Can I get you…?", "Tôi lấy cho bạn… nhé?"], ["get to + nơi", "đến (nơi nào)"], ["get home / here / there", "về nhà / đến đây / đến đó"], ["get + tính từ", "trở nên"], ["get lost / married / ready", "bị lạc / kết hôn / chuẩn bị"], ["get better / worse", "khá lên / tệ đi"], ["get up", "thức dậy"], ["get on / off", "lên / xuống (bus, tàu)"], ["get in / out of", "lên / xuống (ô tô, taxi)"], ["get back", "trở về"], ["get on (well) with", "hòa thuận với"], ["get over", "vượt qua, khỏi (bệnh)"], ["have got", "có"]],
  tips: [
    "Viết lại thói quen buổi sáng chỉ bằng get: **get up**, **get dressed**, **get ready**, **get to work**.",
    "Khi nghe phim, mỗi lần nghe **got / getting** hãy đoán nghĩa: nhận, mua, đến hay trở nên?",
    "Nhớ hình ảnh: xe buýt to bước **lên** (on), taxi nhỏ chui **vào** (in).",
    "Luyện câu mời khách: “**Can I get you** a drink?” và câu gọi món “**Can I get** a coffee, please?”"
  ]
};
