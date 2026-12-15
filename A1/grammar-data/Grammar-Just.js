/* Ngữ pháp nền tảng: Cách dùng từ just (vừa mới, chỉ, đúng / ngay, làm nhẹ lời nói). Hiển thị bởi grammar-lesson.js. */
window.A1_GRAMMAR = {
  icon: "⚡",
  short: "Cách dùng just",
  hero: ["Cách dùng từ just", "vừa mới · chỉ · đúng / ngay · nói nhẹ nhàng"],
  desc: "**just** là một trong những từ người bản xứ nói nhiều nhất mỗi ngày, nhưng nó có tới bốn nghĩa: “**vừa mới**” (I've **just** arrived), “**chỉ**” (**just** a coffee), “**đúng, ngay**” (**just** here) và một cách **làm câu nhẹ nhàng, lịch sự hơn** (Could I **just** ask…?). Học xong bài này, bạn sẽ hiểu ngay khi nghe và dùng just đúng chỗ trong câu.",
  chips: ["Vừa mới", "just about to", "Chỉ, thôi", "Đúng, ngay", "Nói nhẹ nhàng", "Vị trí của just"],
  goal: [
    "Kể việc **vừa mới xảy ra**: “I've **just** finished work.”, “The bus has **just** left.”",
    "Nói việc **sắp xảy ra ngay**: “I'm **just about to** leave.”, “I'm **just** coming!”",
    "Dùng just với nghĩa **chỉ, thôi** khi gọi món, mua sắm: “**Just** a coffee, please.”, “I'm **just** looking.”",
    "Dùng just với nghĩa **đúng, ngay**: “**just** here”, “**just** in time”, “**just** like you”.",
    "Làm lời nhờ, lời xin phép **mềm mại, lịch sự** hơn: “Could I **just** ask a question?”, “**Just** a moment, please.”",
    "Đặt just **đúng vị trí** trong câu: sau be, sau trợ động từ, trước động từ chính."
  ],
  sections: [
    { nav: "⏱ Vừa mới", title: "just = vừa mới (việc mới xảy ra)", sub: "I've just eaten · She has just left · I just called you",
      intro: [
        "Nghĩa phổ biến nhất của just là **vừa mới**: việc xảy ra **cách đây rất ít thời gian**. Tiếng Anh-Anh thường dùng với **thì hiện tại hoàn thành**: have / has + **just** + V3. Tiếng Anh-Mỹ hay dùng với **quá khứ đơn**: I **just** ate. Cả hai đều đúng.",
        "Ngoài ra, **just** đi với **thì tiếp diễn** hoặc **about to** để nói việc **sắp xảy ra ngay lập tức**."
      ],
      table: { head: ["Câu", "Nghĩa", "Cấu trúc"], say: [0],
        rows: [
          ["I've just eaten.", "Tôi vừa ăn xong.", "have + **just** + V3"],
          ["She has just left.", "Cô ấy vừa mới đi.", "has + **just** + V3"],
          ["I just called you.", "Tôi vừa gọi cho bạn.", "**just** + V2 (kiểu Mỹ)"],
          ["I'm just coming!", "Tôi tới ngay đây!", "am + **just** + V-ing"],
          ["The film is just about to start.", "Phim sắp bắt đầu ngay rồi.", "be + **just about to** + V"]
        ] },
      formulas: [
        { f: "S + have / has + just + V3 (quá khứ phân từ)",
          mean: "**vừa mới (làm gì)**: hành động xảy ra ngay trước lúc nói, kết quả còn thấy rõ bây giờ.",
          parts: [
            ["have / has", "I / you / we / they **have** (’ve); he / she / it **has** (’s)."],
            ["just", "đứng **giữa** have / has và V3: I've **just** finished."],
            ["V3", "động từ quy tắc thêm -ed (finish → finished); bất quy tắc phải học thuộc (eat → eaten, go → gone, leave → left)."],
            ["câu hỏi", "**Have you just** arrived? (Bạn vừa đến à?)"]
          ],
          use: "khi báo tin mới (“I've **just** got a new job!”), giải thích tình huống (“Sorry, the bus has **just** left.”), từ chối lời mời ăn uống (“No, thanks. I've **just** eaten.”).",
          note: "Người Việt hay dịch “vừa mới” bằng quá khứ đơn kèm **just now** ở cuối: “I ate just now”. Câu này dễ gây khó hiểu; nói tự nhiên nhất là “I've **just** eaten.” hoặc (kiểu Mỹ) “I **just** ate.” Không dùng just với mốc thời gian cụ thể: **không** nói “I've just eaten at 7 o'clock.”",
          ex: [["I've just finished my homework.", "Tôi vừa làm xong bài tập về nhà."], ["Sorry, the bus has just left.", "Xin lỗi, xe buýt vừa mới chạy."], ["She has just got a new job.", "Cô ấy vừa có việc mới."], ["Have you just arrived?", "Bạn vừa mới đến à?"]] },
        { f: "S + just + V2 (quá khứ đơn, kiểu Mỹ)",
          mean: "**vừa mới**: cùng nghĩa với cấu trúc trên, phổ biến trong tiếng Anh-Mỹ và văn nói thân mật.",
          parts: [
            ["just + V2", "I **just** called you. She **just** went out."],
            ["câu hỏi", "**Did** you **just** say “no”? (Bạn vừa nói “không” à?)"],
            ["phủ định", "ít dùng với just theo nghĩa “vừa mới”; thường nói “I haven't … **yet**” (tôi chưa …)."]
          ],
          use: "trong nói chuyện thân mật, nhắn tin, phim Mỹ: “I **just** saw your message.”, “Did you **just** see that?”",
          note: "Khi nghe phim Mỹ, “I just did it” thường nghĩa là “tôi **vừa** làm xong”, không phải “tôi **chỉ** làm thôi”. Hãy dựa vào ngữ cảnh.",
          ex: [["I just saw your message.", "Tôi vừa thấy tin nhắn của bạn."], ["He just went out.", "Anh ấy vừa ra ngoài."], ["Did you just call me?", "Bạn vừa gọi cho tôi à?"], ["We just got home.", "Chúng tôi vừa về đến nhà."]] },
        { f: "S + be + just + V-ing   /   S + be + just about to + V",
          mean: "**sắp làm ngay, đang chuẩn bị làm**: việc sẽ xảy ra trong vài giây, vài phút nữa.",
          parts: [
            ["be + just + V-ing", "đang / sắp làm ngay: I'm **just** coming! I'm **just** leaving."],
            ["be + just about to + V", "**sắp sửa** (ngay lúc này): I'm **just about to** call you."],
            ["was / were + just about to + V", "**vừa định** làm thì…: I **was just about to** call you when you called me."]
          ],
          use: "khi ai gọi mà bạn chưa ra kịp (“I'm **just** coming!”), khi nói mình sắp làm gì (“I'm **just about to** go out.”), khi hai người cùng nghĩ một việc (“I was **just about to** say that!”).",
          note: "Sau **about to** là **động từ nguyên mẫu**, không thêm -ing: “I'm just about to **leave**”, không nói “about to leaving”.",
          ex: [["I'm just coming! Wait a minute.", "Tôi tới ngay đây! Đợi một chút."], ["I'm just about to go out.", "Tôi sắp đi ra ngoài."], ["The film is just about to start.", "Phim sắp bắt đầu rồi."], ["I was just about to call you!", "Tôi vừa định gọi cho bạn đấy!"]] }
      ],
      mistakes: [
        ["I just have finished.", "I have just finished.", "just đứng **sau** trợ động từ have / has và **trước** V3."],
        ["She has just leave.", "She has just left.", "Sau have / has dùng **V3**: leave → left."],
        ["I've just eaten at seven o'clock.", "I ate at seven o'clock.", "Có mốc thời gian cụ thể thì dùng **quá khứ đơn**, bỏ just."],
        ["I'm just about to leaving.", "I'm just about to leave.", "Sau **about to** là động từ nguyên mẫu."]
      ],
      talk: { title: "TÌNH HUỐNG: GỌI ĐIỆN CHO BẠN", turns: [
        ["A", "Hi Lan! Are you still at the office?", "Chào Lan! Bạn vẫn ở văn phòng à?"],
        ["B", "No, I've just left. I'm just about to get on the bus.", "Không, mình vừa ra về. Mình sắp lên xe buýt."],
        ["A", "Great! Have you had dinner?", "Tuyệt! Bạn ăn tối chưa?"],
        ["B", "Not yet. I just had a coffee.", "Chưa. Mình vừa uống cà phê thôi."],
        ["A", "Let's eat together. I've just found a new phở place.", "Đi ăn cùng nhau đi. Mình vừa tìm được một quán phở mới."],
        ["B", "Sounds good! I'm just coming.", "Nghe hay đấy! Mình tới ngay đây."]
      ] },
      tip: "“Vừa mới” = **have just + V3** (kiểu Anh) hoặc **just + V2** (kiểu Mỹ). “Sắp sửa ngay” = **be just about to + V**. Just luôn kẹp **giữa** trợ động từ và động từ chính." },

    { nav: "☝️ Chỉ, thôi", title: "just = chỉ, thôi (giống only)", sub: "Just a coffee · I'm just looking · It's just me",
      intro: [
        "Nghĩa thứ hai: **just = chỉ, thôi, mỗi**, gần giống **only** nhưng thân mật và tự nhiên hơn trong giao tiếp. Đây là cách người bản xứ nói khi gọi món, mua sắm, giải thích “không có gì to tát đâu”.",
        "just đứng **ngay trước** từ mà nó giới hạn: **just** a coffee (chỉ một ly cà phê), **just** me (chỉ có tôi), **just** looking (chỉ xem thôi)."
      ],
      formulas: [
        { f: "just + danh từ / số lượng / đại từ",
          mean: "**chỉ …, mỗi …**: giới hạn số lượng hoặc người.",
          parts: [
            ["just + N", "chỉ (một thứ): **Just** water, please. **Just** a coffee for me."],
            ["just + số", "chỉ (bao nhiêu): **Just** two minutes. It's **just** five dollars."],
            ["just + đại từ", "chỉ có (ai): It's **just** me. (Có mình tôi thôi.) **Just** us two."],
            ["just + a little / a bit", "chỉ một chút: **Just** a little sugar, please."]
          ],
          use: "khi gọi món (“**Just** a coffee, please.”), trả lời “Ai đấy?” (“It's **just** me!”), nói giá rẻ, thời gian ngắn (“It's **just** ten minutes from here.”).",
          note: "Khi gọi món, “**Just** a coffee, please” nghe tự nhiên hơn “Only a coffee”. **only** trang trọng hơn và hay dùng khi muốn nhấn mạnh sự hạn chế: “We **only** have one room left.”",
          ex: [["Just a coffee, please.", "Cho tôi một ly cà phê thôi."], ["Who's there? – It's just me!", "Ai đấy? – Có mình tôi thôi!"], ["The station is just five minutes from here.", "Ga chỉ cách đây năm phút."], ["Just a little sugar, please.", "Cho tôi một chút đường thôi."]] },
        { f: "S + be / V + just + V-ing / tính từ / mệnh đề",
          mean: "**chỉ … thôi (không có gì hơn)**: nói việc mình làm không quan trọng, không có ý gì khác.",
          parts: [
            ["I'm just + V-ing", "chỉ đang …: I'm **just** looking. (Tôi chỉ xem thôi.) I'm **just** asking."],
            ["S + just + V", "chỉ …: I **just** want to sleep. We **just** need a small room."],
            ["it's just + adj / N", "chỉ là …: It's **just** a joke. It's **just** a cold."],
            ["just + to + V", "chỉ để …: I called **just** to say hello."]
          ],
          use: "khi nhân viên hỏi “Can I help you?” (“No, thanks. I'm **just** looking.”), khi trấn an ai (“Don't worry. It's **just** a cold.”), khi giải thích mục đích (“I'm **just** asking.”).",
          note: "Câu “I'm just looking” là câu **bắt buộc phải thuộc** khi đi mua sắm. Người Việt hay nói “I see only” (dịch “tôi xem thôi”) – câu này sai.",
          ex: [["No, thanks. I'm just looking.", "Không, cảm ơn. Tôi chỉ xem thôi."], ["Don't worry, it's just a cold.", "Đừng lo, chỉ là cảm thôi."], ["I just want to go home and sleep.", "Tôi chỉ muốn về nhà ngủ."], ["I called just to say hello.", "Tôi gọi chỉ để chào thôi."]] }
      ],
      mistakes: [
        ["I see only. (khi đi mua sắm)", "I'm just looking.", "Câu cố định khi chỉ xem hàng: **I'm just looking.**"],
        ["It's only me. Just me only.", "It's just me.", "Không dùng **just** và **only** cùng lúc; chọn một từ."],
        ["Just coffee one, please.", "Just one coffee, please.", "Số lượng đứng **trước** danh từ: just **one coffee**."]
      ],
      talk: { title: "TÌNH HUỐNG: Ở CỬA HÀNG QUẦN ÁO VÀ QUÁN CÀ PHÊ", turns: [
        ["A", "Hello! Can I help you?", "Xin chào! Tôi giúp gì được cho chị?"],
        ["B", "No, thanks. I'm just looking.", "Không, cảm ơn. Tôi chỉ xem thôi."],
        ["A", "OK. This T-shirt is just ten dollars today.", "Vâng. Áo phông này hôm nay chỉ mười đô."],
        ["B", "Nice! I'll take it.", "Được đấy! Tôi lấy cái này."],
        ["A", "Would you like a bag?", "Chị có lấy túi không?"],
        ["B", "No, thanks. It's just one T-shirt.", "Không cần, cảm ơn. Chỉ có một cái áo thôi."]
      ] },
      tip: "Gọi món, mua sắm thì nhớ ba câu vàng: “**Just** a coffee, please.”, “I'm **just** looking.”, “It's **just** me.” just đứng **ngay trước** thứ được giới hạn." },

    { nav: "🎯 Đúng, ngay", title: "just = đúng, ngay, vừa vặn", sub: "just here · just in time · just like · just right",
      intro: [
        "Nghĩa thứ ba: **just = đúng, ngay, chính xác**. just đứng trước **từ chỉ nơi chốn, thời gian, mức độ** để nói “đúng chỗ đó, đúng lúc đó, vừa vặn”.",
        "Nhóm này có nhiều **cụm cố định** rất hay gặp: **just in time** (vừa kịp lúc), **just like** (giống hệt), **just right** (vừa đúng), **just now** (vừa nãy / ngay bây giờ)."
      ],
      table: { head: ["Cụm từ", "Nghĩa", "Ví dụ"], say: [0, 2],
        rows: [
          ["just here / just there", "ngay đây / ngay đó", "Put it just here."],
          ["just in time", "vừa kịp lúc", "We arrived just in time."],
          ["just like", "giống hệt", "You look just like your mum."],
          ["just right", "vừa đúng, vừa vặn", "The size is just right."],
          ["just now", "vừa nãy (quá khứ) / ngay bây giờ", "He called just now."],
          ["just as + adj + as", "… y như, … bằng đúng", "It's just as good as before."]
        ] },
      formulas: [
        { f: "just + nơi chốn / thời gian",
          mean: "**ngay (chỗ đó), đúng (lúc đó)**: chỉ vị trí hoặc thời điểm chính xác.",
          parts: [
            ["just + here / there", "ngay đây / ngay đó: The bank is **just** there, on the left."],
            ["just + giới từ", "ngay …: **just** opposite the station (ngay đối diện ga), **just** behind you."],
            ["just + before / after", "ngay trước / ngay sau: **just** after lunch, **just** before the meeting."],
            ["just in time", "**vừa kịp lúc** (gần trễ): We got to the airport **just in time**."]
          ],
          use: "khi chỉ đường (“It's **just** around the corner.”), hẹn giờ (“Let's meet **just** after lunch.”), kể việc suýt trễ (“I caught the train **just in time**.”).",
          note: "**just in time** = vừa kịp, suýt trễ. **on time** = đúng giờ (theo lịch). “The train arrived **on time**” (tàu đến đúng giờ) khác “I arrived **just in time**” (tôi đến vừa kịp).",
          ex: [["The bank is just around the corner.", "Ngân hàng ở ngay góc phố."], ["Let's meet just after lunch.", "Gặp nhau ngay sau bữa trưa nhé."], ["We got to the station just in time.", "Chúng tôi đến ga vừa kịp lúc."], ["Look! He's just behind you.", "Nhìn kìa! Anh ấy ở ngay sau bạn."]] },
        { f: "just like + N   /   just right   /   just as + adj + as",
          mean: "**giống hệt, vừa đúng, … y như**: nhấn mạnh sự giống nhau hoặc mức độ hoàn hảo.",
          parts: [
            ["just like", "giống hệt: She sings **just like** her mother."],
            ["just right", "vừa vặn, vừa đúng: The water is **just right** (không nóng không lạnh)."],
            ["just as … as", "… y như, … không kém: This hotel is **just as nice as** the last one."],
            ["just what + S + V", "đúng thứ …: That's **just what** I need!"]
          ],
          use: "khi khen, so sánh trong gia đình (“You look **just like** your dad!”), khi thử đồ (“This size is **just right**.”), khi nhận quà (“It's **just what** I wanted!”).",
          note: "**just like** (giống hệt) khác **like** thường (giống, như). Thêm just để nhấn mạnh: “You look like your dad” → “You look **just like** your dad” (giống y đúc).",
          ex: [["You look just like your father.", "Bạn trông giống hệt bố bạn."], ["These shoes are just right.", "Đôi giày này vừa vặn."], ["This gift is just what I wanted!", "Món quà này đúng thứ tôi muốn!"], ["The new phone is just as good as the old one.", "Điện thoại mới tốt y như cái cũ."]] },
        { f: "just now = vừa nãy (quá khứ đơn)   /   right now = ngay bây giờ",
          mean: "**vừa nãy**: một việc xảy ra cách đây vài phút; đi với **quá khứ đơn** và đứng **cuối câu**.",
          parts: [
            ["just now + quá khứ đơn", "vừa nãy: Tom called **just now**. (Tom vừa gọi lúc nãy.)"],
            ["I'm busy just now", "(kiểu Anh) ngay lúc này: I'm busy **just now**. Can I call you back?"],
            ["right now", "ngay bây giờ (phổ biến hơn): I'm busy **right now**."]
          ],
          use: "khi báo lại một cuộc gọi, một việc vừa xảy ra: “Your mum phoned **just now**.”",
          note: "Không dùng **just now** với thì hiện tại hoàn thành. Sai: “I've seen him just now.” Đúng: “I saw him **just now**.” hoặc “I've **just** seen him.”",
          ex: [["Your mum phoned just now.", "Mẹ bạn vừa gọi lúc nãy."], ["I saw him just now in the lobby.", "Tôi vừa thấy anh ấy ở sảnh lúc nãy."], ["Sorry, I'm busy right now.", "Xin lỗi, giờ tôi đang bận."]] }
      ],
      mistakes: [
        ["You look just as your mother.", "You look just like your mother.", "“giống hệt ai” = **just like** + người."],
        ["I've seen him just now.", "I saw him just now.", "**just now** (vừa nãy) đi với **quá khứ đơn**."],
        ["We arrived in just time.", "We arrived just in time.", "Cụm cố định: **just in time** (vừa kịp lúc)."]
      ],
      talk: { title: "TÌNH HUỐNG: ĐÓN BẠN Ở GA TÀU", turns: [
        ["A", "Phew! I got here just in time. Where's the train?", "Phù! Mình đến vừa kịp. Tàu đâu rồi?"],
        ["B", "It's just arriving. Look, platform two, just there.", "Nó vừa vào ga. Nhìn kìa, sân ga số hai, ngay đó."],
        ["A", "Oh, there's Minh! He looks just like his brother.", "Ồ, Minh kia rồi! Cậu ấy trông giống hệt anh trai."],
        ["B", "Ha ha, yes! His brother called me just now.", "Ha ha, đúng thế! Anh trai cậu ấy vừa gọi cho mình lúc nãy."],
        ["A", "Let's get a taxi. The rank is just outside the station.", "Bắt taxi đi. Bến taxi ở ngay ngoài ga."]
      ] },
      tip: "Thấy just đứng trước **here / there / after / before / like / right** thì hiểu là **ngay, đúng, y như**. Nhớ cụm “**just in time**” = vừa kịp và “**just like**” = giống hệt." },

    { nav: "🪶 Nói nhẹ nhàng", title: "just làm câu nói nhẹ nhàng, lịch sự hơn", sub: "Just a moment · Could I just ask…? · I just wanted to say…",
      intro: [
        "Người bản xứ rất hay chèn **just** vào lời nhờ, lời xin phép, lời mời để câu nói **bớt nặng nề, bớt làm phiền**. Lúc này just không có nghĩa cụ thể, giống như tiếng Việt thêm “**chút**”, “**tí**”, “**thôi mà**”: “cho em hỏi **chút**”, “đợi **tí** nhé”.",
        "Dùng just theo cách này giúp bạn nghe **tự nhiên và lịch sự** hơn rất nhiều, đặc biệt khi nói với người lạ, đồng nghiệp, sếp."
      ],
      formulas: [
        { f: "Just + a moment / a minute / a second",
          mean: "**đợi một chút / tí nhé**: lời nhờ người khác chờ trong thời gian ngắn.",
          parts: [
            ["Just a moment, please.", "lịch sự, dùng trong công việc, điện thoại."],
            ["Just a minute. / Just a second.", "thân mật hơn: Đợi tí nhé."],
            ["Hang on just a second.", "thân mật: Chờ tí."]
          ],
          use: "khi nghe điện thoại cần chuyển máy, khi đang bận việc khác, khi tìm đồ cho khách.",
          note: "Đây là câu rút gọn, không cần chủ ngữ hay động từ. “**Wait!**” nghe cộc lốc; “**Just a moment, please.**” lịch sự hơn nhiều.",
          ex: [["Just a moment, please. I'll get the manager.", "Xin đợi một chút. Tôi sẽ gọi quản lý."], ["Just a minute! I'm coming.", "Đợi tí! Tôi ra ngay."], ["Can you hold on just a second?", "Bạn chờ máy một chút được không?"]] },
        { f: "Could I just + V …?   /   Can you just + V …?",
          mean: "**cho tôi … chút được không?**: xin phép hoặc nhờ việc nhỏ một cách nhẹ nhàng.",
          parts: [
            ["Could I just + V?", "xin phép: Could I **just** ask a quick question?"],
            ["Can you just + V?", "nhờ: Can you **just** sign here, please?"],
            ["Just + V (mệnh lệnh)", "hướng dẫn nhẹ nhàng: **Just** fill in this form. **Just** press this button."],
            ["Just + V (động viên)", "cứ …: Don't worry. **Just** relax. **Just** try it!"]
          ],
          use: "khi ngắt lời người khác (“Sorry, could I **just** say something?”), khi nhờ khách làm việc nhỏ (“**Just** sign here, please.”), khi khuyên bạn (“**Just** do it!”).",
          note: "just đứng **sau** Could I / Can you và **trước** động từ chính. Không nói “Could just I ask…?”.",
          ex: [["Sorry, could I just ask a quick question?", "Xin lỗi, cho tôi hỏi nhanh một câu được không?"], ["Can you just sign here, please?", "Anh ký vào đây giúp tôi nhé?"], ["Just press the green button.", "Chỉ cần bấm nút màu xanh."], ["Don't worry. Just relax and try again.", "Đừng lo. Cứ thư giãn và thử lại."]] },
        { f: "I just wanted to + V …   /   I'm just + V-ing",
          mean: "**tôi chỉ muốn …**: mở đầu lời cảm ơn, xin lỗi, nhắc nhở, giải thích một cách mềm mại.",
          parts: [
            ["I just wanted to say …", "mở lời cảm ơn, xin lỗi: I **just wanted to** say thank you."],
            ["I just wanted to check …", "nhắc nhẹ, hỏi lại: I **just wanted to** check the time of the meeting."],
            ["I'm just calling to …", "gọi điện: I'm **just** calling to confirm my booking."],
            ["Just kidding! / Just joking!", "Đùa thôi mà!"]
          ],
          use: "trong email, tin nhắn, điện thoại công việc: “Hi, I **just wanted to** remind you about tomorrow.” Câu này lịch sự hơn “Don't forget tomorrow!”.",
          note: "Dùng **wanted** (quá khứ) để câu nghe **nhẹ nhàng, khiêm tốn** hơn, dù việc diễn ra bây giờ. Đây là cách nói rất tự nhiên, không phải lỗi chia thì.",
          ex: [["I just wanted to say thank you for your help.", "Tôi chỉ muốn cảm ơn bạn đã giúp đỡ."], ["I'm just calling to confirm my booking.", "Tôi gọi để xác nhận đặt chỗ."], ["I just wanted to check the time of the meeting.", "Tôi muốn hỏi lại giờ họp."], ["You're late again! Just kidding.", "Bạn lại đến muộn! Đùa thôi."]] }
      ],
      mistakes: [
        ["Could just I ask a question?", "Could I just ask a question?", "Thứ tự: **Could I** + **just** + động từ."],
        ["Wait! (với khách hàng)", "Just a moment, please.", "Với khách, người lạ dùng câu lịch sự **Just a moment, please.**"],
        ["I just want say thank you.", "I just wanted to say thank you.", "Sau want cần **to** + V; dùng **wanted** để lịch sự hơn."]
      ],
      talk: { title: "TÌNH HUỐNG: GỌI ĐIỆN ĐẾN KHÁCH SẠN", turns: [
        ["A", "Good morning, Sunrise Hotel. How can I help you?", "Chào buổi sáng, khách sạn Sunrise. Tôi giúp gì được cho anh?"],
        ["B", "Hi, I'm just calling to confirm my booking for Friday.", "Chào chị, tôi gọi để xác nhận đặt phòng ngày thứ Sáu."],
        ["A", "Of course. Just a moment, please. Can I just have your name?", "Vâng. Xin đợi một chút. Cho tôi xin tên anh được không?"],
        ["B", "It's Nguyen Van Nam.", "Nguyễn Văn Nam."],
        ["A", "Yes, a double room for two nights. Is that right?", "Vâng, một phòng đôi hai đêm. Đúng không ạ?"],
        ["B", "That's just right. Could I just ask, is breakfast included?", "Đúng rồi. Cho tôi hỏi chút, có bao gồm bữa sáng không?"],
        ["A", "Yes, it is.", "Có ạ."],
        ["B", "Great. I just wanted to check. Thank you!", "Tuyệt. Tôi chỉ muốn hỏi lại thôi. Cảm ơn chị!"]
      ] },
      tip: "Muốn nói lịch sự như người bản xứ? Thêm **just** vào giữa câu nhờ vả: “Could I **just** …?”, “Can you **just** …?”, “I **just** wanted to …”. Giống như thêm “chút / tí” trong tiếng Việt." },

    { nav: "📍 Vị trí của just", title: "Tổng kết: just đứng ở đâu trong câu?", sub: "Sau be và trợ động từ, trước động từ chính, trước từ được giới hạn",
      intro: [
        "just là trạng từ, nên vị trí của nó giống **always, never, already**: đứng **sau be / trợ động từ** và **trước động từ chính**. Khi mang nghĩa “chỉ, đúng, ngay”, just đứng **ngay trước từ mà nó bổ nghĩa**.",
        "Đổi vị trí just có thể **đổi nghĩa câu**. So sánh: “**Just** Lan called.” (Chỉ có Lan gọi thôi.) và “Lan **just** called.” (Lan vừa gọi.)"
      ],
      table: { head: ["Vị trí", "Ví dụ", "Nghĩa"], say: [1],
        rows: [
          ["have / has + **just** + V3", "I've just finished.", "Tôi vừa xong."],
          ["be + **just** + V-ing / adj", "I'm just looking.", "Tôi chỉ xem thôi."],
          ["**just** + động từ thường", "I just want some water.", "Tôi chỉ muốn ít nước."],
          ["modal + S + **just** + V", "Could I just ask something?", "Cho tôi hỏi chút."],
          ["**just** + N / số / đại từ", "It's just me.", "Có mình tôi thôi."],
          ["**just** + nơi chốn / like / in time", "It's just here.", "Nó ở ngay đây."]
        ] },
      formulas: [
        { f: "trợ động từ / be + just + động từ chính",
          mean: "**vị trí giữa câu**: just kẹp giữa phần “trợ” và động từ chính, giống always, already, never.",
          parts: [
            ["có trợ động từ", "I **have just** eaten. She **is just** leaving. Could I **just** ask?"],
            ["không có trợ động từ", "just đứng **trước** động từ thường: I **just** need a minute."],
            ["câu hỏi", "trợ động từ đảo lên đầu, just vẫn đứng trước động từ chính: **Have** you **just** arrived?"]
          ],
          use: "áp dụng cho các nghĩa “vừa mới” và “nói nhẹ nhàng”.",
          note: "Không đặt just ở đầu câu khi muốn nói “vừa mới”: “**Just** I finished” là sai; phải nói “I've **just** finished” / “I **just** finished”.",
          ex: [["I have just eaten.", "Tôi vừa ăn xong."], ["She is just leaving.", "Cô ấy đang chuẩn bị đi."], ["We just need one more chair.", "Chúng tôi chỉ cần thêm một cái ghế."], ["Have you just woken up?", "Bạn vừa ngủ dậy à?"]] },
        { f: "Đổi vị trí just → đổi nghĩa",
          mean: "**cùng các từ nhưng nghĩa khác**: hãy để ý just đứng trước từ nào.",
          parts: [
            ["Lan just called.", "Lan **vừa** gọi."],
            ["Just Lan called.", "**Chỉ có** Lan gọi (không ai khác)."],
            ["I just had one coffee.", "Tôi **vừa** uống một ly cà phê / tôi **chỉ** uống một ly (tùy ngữ cảnh)."],
            ["I had just one coffee.", "Tôi uống **chỉ một** ly cà phê (rõ nghĩa “chỉ”)."]
          ],
          use: "khi nghe hiểu: xác định just đứng cạnh từ nào để đoán nghĩa “vừa mới” hay “chỉ”.",
          note: "Nếu câu có thể hiểu hai nghĩa, hãy dựa vào ngữ cảnh hoặc dùng **only** cho rõ nghĩa “chỉ”: “I **only** had one coffee.”",
          ex: [["Lan just called.", "Lan vừa gọi."], ["Just Lan called. Nobody else.", "Chỉ có Lan gọi thôi. Không ai khác."], ["I had just one coffee today.", "Hôm nay tôi chỉ uống một ly cà phê."]] }
      ],
      mistakes: [
        ["Just I have finished.", "I have just finished.", "Nghĩa “vừa mới”: just đứng **sau have**, không đứng đầu câu."],
        ["She just is leaving.", "She is just leaving.", "just đứng **sau be**."],
        ["I need just to rest.", "I just need to rest.", "just đứng **trước động từ chính** need."]
      ],
      talk: { title: "TÌNH HUỐNG: ĐỒNG NGHIỆP HỎI THĂM", turns: [
        ["A", "Have you just arrived?", "Anh vừa đến à?"],
        ["B", "Yes, I've just got here. The traffic was terrible.", "Ừ, tôi vừa tới. Tắc đường kinh khủng."],
        ["A", "Did anyone call me this morning?", "Sáng nay có ai gọi cho tôi không?"],
        ["B", "Just your wife. She called just after nine.", "Chỉ có vợ anh thôi. Chị ấy gọi ngay sau chín giờ."],
        ["A", "OK, I'll call her back. I just need a coffee first.", "Được, tôi sẽ gọi lại. Tôi chỉ cần một ly cà phê trước đã."]
      ] },
      tip: "Công thức chung: **[trợ động từ / be] + just + [động từ chính]**. Khi just nghĩa là “chỉ / ngay / đúng”, đặt nó **ngay trước** từ bạn muốn nhấn mạnh." }
  ],
  speak: [
    { q: "Have you just eaten? Would you like some cake?", vi: "Bạn vừa ăn xong à? Bạn ăn chút bánh không?", hint: "Dùng **I've just + V3** để từ chối, hoặc **just a little** để nhận một chút.",
      answers: [["No, thanks. I've just had lunch.", "Không, cảm ơn. Tôi vừa ăn trưa xong."], ["Yes, please. Just a little piece.", "Có, cho tôi một miếng nhỏ thôi."]] },
    { q: "What have you just done before this lesson?", vi: "Trước buổi học này bạn vừa làm gì?", hint: "Dùng **I've just + V3** hoặc **I just + V2**.",
      answers: [["I've just finished work and had a quick dinner.", "Tôi vừa tan làm và ăn tối nhanh."], ["I just got home from the gym.", "Tôi vừa ở phòng tập về."]] },
    { q: "Can I help you? Are you looking for anything?", vi: "Tôi giúp gì được cho bạn? Bạn đang tìm gì à?", hint: "Câu cố định khi mua sắm: **I'm just looking.**",
      answers: [["No, thanks. I'm just looking.", "Không, cảm ơn. Tôi chỉ xem thôi."], ["Yes, I just need a phone charger.", "Có, tôi chỉ cần một cái sạc điện thoại."]] },
    { q: "What would you like to drink?", vi: "Bạn muốn uống gì?", hint: "Gọi món ngắn gọn bằng **Just + đồ uống, please.**",
      answers: [["Just a glass of water, please.", "Cho tôi một ly nước thôi."], ["Just a black coffee, please. No sugar.", "Cho tôi một ly cà phê đen thôi. Không đường."]] },
    { q: "Who do you look like in your family?", vi: "Bạn giống ai trong gia đình?", hint: "Dùng **I look just like + người**.",
      answers: [["I look just like my mother.", "Tôi giống hệt mẹ tôi."], ["People say I look just like my grandfather.", "Mọi người bảo tôi giống hệt ông nội."]] },
    { q: "Are you ready to go?", vi: "Bạn sẵn sàng đi chưa?", hint: "Dùng **I'm just coming** hoặc **just a minute**, **just about to**.",
      answers: [["Just a minute! I'm just putting on my shoes.", "Đợi tí! Tôi đang đi giày."], ["Yes, I was just about to call you.", "Rồi, tôi vừa định gọi cho bạn."]] },
    { q: "You need to ask your teacher something during the class. What do you say?", vi: "Bạn cần hỏi giáo viên điều gì trong giờ học. Bạn nói gì?", hint: "Xin phép nhẹ nhàng: **Sorry, could I just ask…?**",
      answers: [["Sorry, could I just ask a quick question?", "Xin lỗi, cho em hỏi nhanh một câu được không ạ?"], ["Excuse me, can you just say that again, please?", "Xin lỗi, thầy nói lại câu đó giúp em được không ạ?"]] },
    { q: "Did you catch your train this morning?", vi: "Sáng nay bạn có kịp chuyến tàu không?", hint: "Dùng **just in time** hoặc **has just left**.",
      answers: [["Yes, I caught it just in time!", "Có, tôi kịp vừa sát giờ!"], ["No, it had just left when I got there.", "Không, lúc tôi đến thì nó vừa chạy mất."]] }
  ],
  exercises: [
    { title: "Phần 1: Điền từ (just, just about to, just in time, just like…)", items: [
      { q: "I've ___ finished my homework. Can I watch TV now?", a: ["just"], hint: "vừa mới" },
      { q: "Sorry, the bus has just ___. (leave)", a: ["left"], hint: "V3 của leave" },
      { q: "We got to the cinema just ___ time.", a: ["in"], hint: "vừa kịp lúc" },
      { q: "You look just ___ your sister!", a: ["like"], hint: "giống hệt" },
      { q: "I'm just about ___ call you.", a: ["to"], hint: "sắp sửa" },
      { q: "No, thanks. I'm just ___. (look)", a: ["looking"], hint: "chỉ xem thôi" },
      { q: "___ a moment, please. I'll check for you.", a: ["just"], hint: "đợi một chút" },
      { q: "I ___ wanted to say thank you.", a: ["just"], hint: "chỉ muốn" }
    ] },
    { title: "Phần 2: Viết lại câu với just", items: [
      { q: "Tôi vừa ăn xong. → I've ___ eaten.", a: ["just"], hint: "have + just + V3" },
      { q: "Có mình tôi thôi. → It's ___ me.", a: ["just"], hint: "chỉ" },
      { q: "Ngân hàng ở ngay đó. → The bank is just ___.", a: ["there"], hint: "ngay đó" },
      { q: "Cô ấy vừa ra ngoài. → She has just ___ out. (go)", a: ["gone"], hint: "V3 của go" },
      { q: "Size này vừa vặn. → This size is just ___.", a: ["right"], hint: "vừa đúng" }
    ] },
    { title: "Phần 3: Chọn câu đúng", items: [
      { q: "“Tôi vừa xong việc.”", options: ["I just have finished work.", "I have just finished work.", "Just I have finished work."], a: 1, why: "just đứng **giữa** have và V3." },
      { q: "Ở cửa hàng, khi nhân viên hỏi “Can I help you?”:", options: ["No, thanks. I see only.", "No, thanks. I'm only see.", "No, thanks. I'm just looking."], a: 2, why: "Câu cố định: **I'm just looking.**" },
      { q: "“Mẹ bạn vừa gọi lúc nãy.”", options: ["Your mum has phoned just now.", "Your mum phoned just now.", "Your mum just now phoned."], a: 1, why: "**just now** (vừa nãy) đi với **quá khứ đơn**, đứng cuối câu." },
      { q: "Xin phép hỏi một cách lịch sự:", options: ["Could I just ask a question?", "Could just I ask a question?", "Just could I ask a question?"], a: 0, why: "Thứ tự: **Could I + just + V**." },
      { q: "“Tôi sắp ra ngoài.”", options: ["I'm just about to going out.", "I'm just about to go out.", "I'm about just to go out."], a: 1, why: "**be just about to + V nguyên mẫu**." },
      { q: "“Chỉ có Lan gọi thôi.”", options: ["Lan just called.", "Just Lan called.", "Lan called just."], a: 1, why: "just đứng **ngay trước** từ được giới hạn (Lan). “Lan just called” = Lan vừa gọi." }
    ] }
  ],
  vocab: [["have / has + just + V3", "vừa mới (kiểu Anh)"], ["just + V2", "vừa mới (kiểu Mỹ)"], ["be just about to + V", "sắp sửa (ngay)"], ["I'm just coming!", "Tôi tới ngay!"], ["just + N / số", "chỉ …"], ["I'm just looking.", "Tôi chỉ xem thôi."], ["It's just me.", "Có mình tôi thôi."], ["just here / just there", "ngay đây / ngay đó"], ["just in time", "vừa kịp lúc"], ["just like", "giống hệt"], ["just right", "vừa vặn, vừa đúng"], ["just now", "vừa nãy"], ["Just a moment, please.", "Xin đợi một chút."], ["Could I just …?", "Cho tôi … chút được không?"], ["I just wanted to …", "Tôi chỉ muốn …"], ["Just kidding!", "Đùa thôi!"]],
  tips: [
    "Mỗi tối, nói ba câu về việc bạn **vừa làm**: “I've **just** had dinner.”, “I've **just** called my mum.”, “I've **just** finished work.”",
    "Khi đi mua sắm hoặc gọi đồ, luyện ngay: “I'm **just** looking.”, “**Just** a coffee, please.”",
    "Thay “Wait!” bằng “**Just a moment, please.**” và thay “I want to ask…” bằng “Could I **just** ask…?” để nói lịch sự như người bản xứ.",
    "Khi nghe, nhìn xem just đứng cạnh từ nào: cạnh **động từ** thường là “vừa mới / nói nhẹ”, cạnh **danh từ, số** là “chỉ”, cạnh **here, like, in time** là “đúng, ngay”.",
    "Học thuộc năm cụm cố định: **just in time, just like, just right, just now, just kidding**."
  ]
};
