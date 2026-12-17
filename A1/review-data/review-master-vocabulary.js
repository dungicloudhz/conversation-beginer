/* Dữ liệu trang Review-Master-Vocabulary.html – ôn luyện từ vựng theo chủ đề.
   Sinh tự động từ vocab-data/master-vocabulary.js. Dạng JSON gán vào window để mở bằng file:// vẫn chạy.
   topics[]: {id, e (emoji), n (tên), g (nhóm), f (bài học), items[], fixes[]}
   items[]: {id, k (word | phrase | grammar | pattern | upgrade), w (tiếng Anh), vi (nghĩa), ipa, ex (câu ví dụ), exvi (nghĩa câu ví dụ), g (ghi chú ngữ pháp)}
   fixes[]: {bad (câu sai), good (câu đúng), goodvi (nghĩa câu đúng), why (lý do)} */
window.A1_REVIEW = {
 "meta": {
  "page": "Review-Master-Vocabulary.html",
  "key": "a1-review-master-v1",
  "icon": "📖",
  "title": "Ôn luyện Từ vựng A1",
  "sub": "Từ, mẫu câu và cấu trúc của 31 chủ đề trong trang Từ vựng A1",
  "source": "Master-Vocabulary.html",
  "sourceName": "Từ vựng A1 theo chủ đề",
  "sourceFile": "vocab-data/master-vocabulary.js"
 },
 "topics": [
  {
   "id": "t1",
   "e": "👋",
   "n": "Giới thiệu bản thân",
   "g": "📌 Nhóm 1 – Bắt đầu",
   "f": "introduce-yourself-beginer.html",
   "items": [
    {
     "id": "0.v0",
     "k": "word",
     "w": "Hello / Hi / Hey",
     "vi": "Xin chào / Chào bạn / Chào (thân mật)",
     "ipa": "/həˈloʊ/ · /haɪ/ · /heɪ/",
     "ex": "Hi, I'm Linh. Nice to meet you!",
     "exvi": "Chào, mình là Linh. Rất vui được gặp bạn!",
     "g": "Hello là chào chung, Hi thân thiện, Hey rất thân mật (chỉ dùng với bạn bè). Chào xong thường nói tên: I'm + tên."
    },
    {
     "id": "0.v1",
     "k": "word",
     "w": "My name is…",
     "vi": "Tên tôi là…",
     "ipa": "/maɪ neɪm ɪz/",
     "g": "“My name is + tên” = tính từ sở hữu “My” + danh từ name + is. Có thể rút gọn I'm + tên khi nói nhanh."
    },
    {
     "id": "0.v2",
     "k": "word",
     "w": "I'm from Vietnam",
     "vi": "Tôi đến từ Việt Nam",
     "ipa": "/aɪm frʌm ˌviːetˈnɑːm/",
     "g": "I'm = I am. “be from + nơi” = đến từ đâu. Tên nước viết hoa (Vietnam), không có mạo từ."
    },
    {
     "id": "0.v3",
     "k": "word",
     "w": "I'm a student / teacher",
     "vi": "Tôi là học sinh / giáo viên",
     "ipa": "/aɪm ə ˈstjuːdənt/ · /ˈtiːtʃər/",
     "g": "I'm = I am. Nghề nghiệp cần a/an: a student, a teacher. Dấu “/” nghĩa là chọn một trong hai."
    },
    {
     "id": "0.v4",
     "k": "word",
     "w": "I live in Hanoi",
     "vi": "Tôi sống ở Hà Nội",
     "ipa": "/aɪ lɪv ɪn hɑːˈnɔɪ/",
     "g": "Hiện tại đơn: I live (không -s). “in + thành phố” = ở thành phố nào; Hanoi viết hoa."
    },
    {
     "id": "0.v5",
     "k": "word",
     "w": "I'm 25 years old",
     "vi": "Tôi 25 tuổi",
     "ipa": "/aɪm ˌtwenti ˈfaɪv jɪərz oʊld/",
     "g": "Tuổi dùng be + số + years old, không dùng have. “years” số nhiều vì số lớn hơn một."
    },
    {
     "id": "0.v6",
     "k": "word",
     "w": "Nice to meet you",
     "vi": "Rất vui được gặp bạn",
     "ipa": "/naɪs tuː miːt juː/",
     "g": "Rút gọn của It's nice to meet you. “Nice to + V” = rất vui khi làm gì. Đáp lại: Nice to meet you too."
    },
    {
     "id": "0.v7",
     "k": "word",
     "w": "Goodbye / See you later",
     "vi": "Tạm biệt / Gặp sau",
     "ipa": "/ˌɡʊdˈbaɪ/ · /siː juː ˈleɪtər/",
     "ex": "Goodbye! See you later.",
     "exvi": "Tạm biệt! Hẹn gặp lại sau nhé.",
     "g": "“See you later” là rút gọn của I'll see you later, dùng khi sẽ gặp lại. Goodbye trang trọng hơn."
    },
    {
     "id": "0.p0",
     "k": "phrase",
     "w": "Hi, I'm Linh. What's your name?",
     "vi": "Chào, mình là Linh. Bạn tên gì?",
     "ipa": "/haɪ aɪm lɪŋ wɒts jɔːr neɪm/",
     "g": "Câu 1: I'm = I am. Câu 2: What's = What is, dùng hỏi thông tin. “your” là tính từ sở hữu của you."
    },
    {
     "id": "0.p1",
     "k": "phrase",
     "w": "I'm from Hue, but I live in Hanoi now.",
     "vi": "Tôi quê Huế, nhưng hiện sống ở Hà Nội.",
     "ipa": "/aɪm frəm hweɪ bʌt aɪ laɪv ɪn hæˈnɔɪ naʊ/",
     "g": "“but” nối hai ý đối lập. “from + quê”, “live in + nơi ở hiện tại”. “now” = trạng từ thời gian, cuối câu."
    },
    {
     "id": "0.p2",
     "k": "phrase",
     "w": "I work for a software company.",
     "vi": "Tôi làm cho một công ty phần mềm.",
     "ipa": "/aɪ wɜːrk fɔːr ə ˈsɒftweər ˈkʌmpəni/",
     "g": "Hiện tại đơn: I work (không -s). “work for + công ty” = làm cho; “a software company” dùng a vì software bắt đầu phụ âm."
    },
    {
     "id": "0.p3",
     "k": "phrase",
     "w": "In my free time I like reading and cooking.",
     "vi": "Lúc rảnh tôi thích đọc sách và nấu ăn.",
     "ipa": "/ɪn maɪ friː taɪm aɪ laɪk ˈriːdɪŋ ənd ˈkʊkɪŋ/",
     "g": "“In my free time” = trạng ngữ đầu câu. “like + V-ing” = thích làm gì; reading and cooking = hai V-ing nối bằng and."
    }
   ],
   "fixes": []
  },
  {
   "id": "t2",
   "e": "🤝",
   "n": "Làm quen người mới",
   "g": "📌 Nhóm 1 – Bắt đầu",
   "f": "Meeting-New-People.html",
   "items": [
    {
     "id": "1.v0",
     "k": "word",
     "w": "How are you? / How's it going?",
     "vi": "Bạn khoẻ không? / Dạo này sao?",
     "ipa": "/haʊ ɑːr juː/ · /haʊz ɪt ˈɡoʊɪŋ/",
     "ex": "How are you? – I'm fine, thanks.",
     "exvi": "Bạn khỏe không? – Mình khỏe, cảm ơn.",
     "g": "“How are you?” dùng be, đảo are lên trước chủ ngữ. “How's it going?” (How is it going) thân mật hơn. Câu trả lời thường là I'm fine / good, thanks."
    },
    {
     "id": "1.v1",
     "k": "word",
     "w": "Not bad, thanks!",
     "vi": "Cũng ổn, cảm ơn!",
     "ipa": "/nɒt bæd θæŋks/",
     "g": "Câu trả lời ngắn, rút gọn từ I'm not bad. “thanks” = cảm ơn (thân mật hơn thank you)."
    },
    {
     "id": "1.v2",
     "k": "word",
     "w": "Where are you from?",
     "vi": "Bạn đến từ đâu?",
     "ipa": "/weər ɑːr juː frəm/",
     "g": "Câu hỏi với be: Where + are + you + from? Giới từ from đứng cuối câu. Không nói “Where you are from?”."
    },
    {
     "id": "1.v3",
     "k": "word",
     "w": "What do you do?",
     "vi": "Bạn làm nghề gì?",
     "ipa": "/wɒt duː juː duː/",
     "g": "Dùng trợ động từ do: What + do + you + do? Từ “do” thứ hai là động từ chính (làm nghề). Hỏi về nghề nghiệp."
    },
    {
     "id": "1.v4",
     "k": "word",
     "w": "What are you studying?",
     "vi": "Bạn đang học ngành gì?",
     "ipa": "/wɒt ɑːr juː ˈstʌdiɪŋ/",
     "g": "Hiện tại tiếp diễn: are + studying (đang học). Hỏi ngành học hiện tại. Không có “the” trước tên ngành."
    },
    {
     "id": "1.v5",
     "k": "word",
     "w": "This is my friend Tom.",
     "vi": "Đây là bạn tôi, Tom.",
     "ipa": "/ðɪs ɪz maɪ frend tɒm/",
     "g": "Giới thiệu người: This is + tên/người. “my friend Tom” = my + danh từ + tên. Không nói “He is Tom” để giới thiệu lần đầu."
    },
    {
     "id": "1.v6",
     "k": "word",
     "w": "Have you met before?",
     "vi": "Hai bạn gặp nhau chưa?",
     "ipa": "/hæv juː met bɪˈfɔːr/",
     "g": "Hiện tại hoàn thành: Have you + V3 (met)? “before” = trước đây. Hỏi trải nghiệm đã từng xảy ra."
    },
    {
     "id": "1.v7",
     "k": "word",
     "w": "Me too! / Me neither.",
     "vi": "Mình cũng vậy! / Mình cũng không.",
     "ipa": "/miː tuː/ · /miː ˈniːðər/",
     "g": "Hưởng ứng ngắn: Me too = tôi cũng vậy (với câu khẳng định), Me neither = tôi cũng không (với câu phủ định)."
    }
   ],
   "fixes": []
  },
  {
   "id": "t3",
   "e": "🫶",
   "n": "Kết bạn & Bạn bè",
   "g": "📌 Nhóm 1 – Bắt đầu",
   "f": "Making-Friends.html",
   "items": [
    {
     "id": "2.v0",
     "k": "word",
     "w": "funny",
     "vi": "vui tính",
     "ipa": "/ˈfʌni/",
     "ex": "My brother is funny. He makes everyone laugh.",
     "exvi": "Anh trai tôi rất vui tính. Anh ấy làm mọi người cười.",
     "g": "Tính từ đứng sau be (is funny). Chủ ngữ số ít My brother nên “is”, động từ makes có -s."
    },
    {
     "id": "2.v1",
     "k": "word",
     "w": "kind",
     "vi": "tốt bụng",
     "ipa": "/kaɪnd/",
     "ex": "She is kind to everyone.",
     "exvi": "Cô ấy tốt bụng với mọi người.",
     "g": "“kind to + người” = tốt với ai (giới từ to). Chủ ngữ She số ít nên is."
    },
    {
     "id": "2.v2",
     "k": "word",
     "w": "reliable",
     "vi": "đáng tin",
     "ipa": "/rɪˈlaɪəbl/",
     "ex": "You can count on him. He's reliable.",
     "exvi": "Bạn có thể trông cậy vào anh ấy. Anh ấy đáng tin cậy.",
     "g": "“He's” = He is. “reliable” (đáng tin) nói về người hoặc vật. “count on” = tin cậy."
    },
    {
     "id": "2.v3",
     "k": "word",
     "w": "honest",
     "vi": "thẳng thắn",
     "ipa": "/ˈɒnɪst/",
     "ex": "I like honest people.",
     "exvi": "Tôi thích những người trung thực.",
     "g": "Tính từ đứng trước danh từ: honest people. Danh từ people luôn số nhiều. Chữ h trong honest không đọc nên mạo từ là an: an honest man."
    },
    {
     "id": "2.v4",
     "k": "word",
     "w": "generous",
     "vi": "hào phóng",
     "ipa": "/ˈdʒenərəs/",
     "ex": "My uncle is generous.",
     "exvi": "Chú tôi rất hào phóng.",
     "g": "“is generous” = hào phóng. Thường đi với giới từ with: generous with money."
    },
    {
     "id": "2.v5",
     "k": "word",
     "w": "outgoing",
     "vi": "hoạt bát",
     "ipa": "/ˌaʊtˈɡəʊɪŋ/",
     "ex": "My sister is outgoing. She makes friends easily.",
     "exvi": "Em gái tôi rất cởi mở. Em ấy dễ kết bạn.",
     "g": "Tính từ đứng sau be. “easily” là trạng từ (adj + ly) bổ nghĩa cho động từ makes. Chủ ngữ She số ít nên makes."
    },
    {
     "id": "2.v6",
     "k": "word",
     "w": "shy",
     "vi": "nhút nhát",
     "ipa": "/ʃaɪ/",
     "ex": "He is shy at first.",
     "exvi": "Lúc đầu anh ấy hơi nhút nhát.",
     "g": "“at first” = lúc đầu, trạng từ cuối câu. Shy ngại người lạ; không dùng “shy” như danh từ."
    },
    {
     "id": "2.v7",
     "k": "word",
     "w": "talkative",
     "vi": "nói nhiều",
     "ipa": "/ˈtɔːkətɪv/",
     "ex": "My friend is very talkative.",
     "exvi": "Bạn tôi rất nói nhiều.",
     "g": "“very” + tính từ. Chủ ngữ số ít nên is. Talkative có thể là lời khen nhẹ hoặc chê nhẹ tùy giọng điệu."
    },
    {
     "id": "2.p0",
     "k": "phrase",
     "w": "Do you want to grab a coffee?",
     "vi": "Đi uống cà phê không?",
     "ipa": "/duː juː wɒnt tuː ɡræb ə ˈkɒfi/",
     "g": "“Do you want to + V?” là câu rủ thân mật. “grab a coffee” = đi uống cà phê, dùng grab thay buy cho tự nhiên."
    },
    {
     "id": "2.p1",
     "k": "phrase",
     "w": "Let's go to the night market!",
     "vi": "Đi chợ đêm đi!",
     "ipa": "/lets ɡoʊ tuː ðə naɪt ˈmɑːrkɪt/",
     "g": "“Let's + V” = rủ cùng làm. “the night market” = chợ đêm cụ thể trong thành phố nên có the."
    },
    {
     "id": "2.p2",
     "k": "phrase",
     "w": "I'd love to!",
     "vi": "Mình rất muốn đi!",
     "ipa": "/aɪd lʌv tuː/",
     "g": "Câu nhận lời ngắn: I'd love to = I would love to (dư từ go/come ở cuối đã bỏ vì hiểu ngầm)."
    },
    {
     "id": "2.p3",
     "k": "phrase",
     "w": "I'd love to, but I have to work late.",
     "vi": "Rất muốn, nhưng phải làm muộn.",
     "ipa": "/aɪd lʌv tuː bʌt aɪ hæv tuː wɜːrk leɪt/",
     "g": "“but” nối từ chối khéo với lý do. “have to + V” = phải làm. “late” = trạng từ ở đây, nghĩa là muộn (làm việc muộn)."
    },
    {
     "id": "2.p4",
     "k": "phrase",
     "w": "Maybe another time?",
     "vi": "Để lần khác nhé?",
     "ipa": "/ˈmeɪbi əˈnʌðər taɪm/",
     "g": "Câu rút gọn của Maybe we can meet another time? “Maybe” = có lẽ, “another time” = lúc khác (another + danh từ số ít)."
    },
    {
     "id": "2.t0",
     "k": "pattern",
     "w": "Do you want to + V?",
     "vi": "mức độ: thân mật",
     "ipa": "/duː juː wɒnt tuː viː/",
     "ex": "Do you want to hang out?",
     "exvi": "Bạn có muốn đi chơi không?",
     "g": "“Do you want to + V?” = bạn có muốn… không? Dùng với bạn bè. Động từ sau to ở dạng nguyên mẫu (hang out)."
    },
    {
     "id": "2.t1",
     "k": "pattern",
     "w": "Would you like to + V?",
     "vi": "mức độ: lịch sự",
     "ipa": "/wʊd juː laɪk tuː viː/",
     "ex": "Would you like to join us?",
     "exvi": "Bạn có muốn đi cùng chúng tôi không?",
     "g": "“Would you like to + V?” lịch sự hơn Do you want to. “join us” = tham gia cùng chúng tôi (us là tân ngữ)."
    },
    {
     "id": "2.t2",
     "k": "pattern",
     "w": "Let's + V",
     "vi": "mức độ: rủ cùng",
     "ipa": "/lets viː/",
     "ex": "Let's go for a walk.",
     "exvi": "Mình đi dạo đi.",
     "g": "“Let's + V” = chúng ta hãy. Let's = Let us, sau đó là động từ nguyên mẫu (go)."
    },
    {
     "id": "2.t3",
     "k": "pattern",
     "w": "How about + V-ing?",
     "vi": "mức độ: gợi ý",
     "ipa": "/haʊ əˈbaʊt viː ˈɪŋ/",
     "ex": "How about having lunch?",
     "exvi": "Đi ăn trưa thì sao?",
     "g": "“How about + V-ing?” = còn việc… thì sao? Sau about dùng V-ing (having), không dùng to + V."
    }
   ],
   "fixes": []
  },
  {
   "id": "t4",
   "e": "🎭",
   "n": "Cảm xúc & Cảm giác",
   "g": "📌 Nhóm 1 – Bắt đầu",
   "f": "Feelings-and-Emotions.html",
   "items": [
    {
     "id": "3.v0",
     "k": "word",
     "w": "tired / sleepy",
     "vi": "mệt / buồn ngủ",
     "ipa": "/ˈtaɪərd/ · /ˈsliːpi/",
     "ex": "I'm tired. I need to sleep.",
     "exvi": "Tôi mệt. Tôi cần ngủ.",
     "g": "Be + tính từ: I'm tired. sleepy = buồn ngủ, tired = mệt. Hai từ khác nhau: sleepy chỉ cảm giác muốn ngủ."
    },
    {
     "id": "3.v1",
     "k": "word",
     "w": "hungry / thirsty",
     "vi": "đói / khát",
     "ipa": "/ˈhʌŋɡri/ · /ˈθɜːrsti/",
     "ex": "I'm hungry. Let's have lunch.",
     "exvi": "Tôi đói. Mình đi ăn trưa nhé.",
     "g": "Phải có be: I'm hungry (không nói I hungry). Dùng I'm thirsty khi khát."
    },
    {
     "id": "3.v2",
     "k": "word",
     "w": "happy / excited",
     "vi": "vui / háo hức",
     "ipa": "/ˈhæpi/ · /ɪkˈsaɪtɪd/",
     "ex": "I'm excited about the trip.",
     "exvi": "Tôi háo hức về chuyến đi.",
     "g": "“excited about + danh từ” = háo hức về. -ed mô tả cảm xúc của người."
    },
    {
     "id": "3.v3",
     "k": "word",
     "w": "relaxed / surprised",
     "vi": "thư thái / ngạc nhiên",
     "ipa": "/rɪˈlækst/ · /səˈpraɪzd/",
     "ex": "I'm surprised to see you here.",
     "exvi": "Tôi ngạc nhiên khi gặp bạn ở đây.",
     "g": "“surprised to + V” = ngạc nhiên khi làm gì. relaxed = thư giãn, cả hai đều là tính từ có -ed."
    },
    {
     "id": "3.v4",
     "k": "word",
     "w": "sad / bored",
     "vi": "buồn / chán",
     "ipa": "/sæd/ · /bɔːrd/",
     "ex": "I'm bored with this movie.",
     "exvi": "Tôi chán bộ phim này.",
     "g": "“bored with + danh từ” = chán thứ gì. -ed nói về cảm xúc của người, không dùng boring cho mình."
    },
    {
     "id": "3.v5",
     "k": "word",
     "w": "angry / nervous",
     "vi": "tức / hồi hộp",
     "ipa": "/ˈæŋɡri/ · /ˈnɜːrvəs/",
     "ex": "I'm nervous about the exam.",
     "exvi": "Tôi lo lắng về kỳ thi.",
     "g": "“nervous about + danh từ” = hồi hộp về. angry thường đi với with/at người."
    },
    {
     "id": "3.v6",
     "k": "word",
     "w": "worried / scared",
     "vi": "lo / sợ",
     "ipa": "/ˈwɜːrid/ · /skɛrd/",
     "ex": "I'm worried about my mom.",
     "exvi": "Tôi lo cho mẹ tôi.",
     "g": "“worried about + danh từ/người” = lo lắng về. scared of + danh từ = sợ."
    },
    {
     "id": "3.v7",
     "k": "word",
     "w": "lonely / sick",
     "vi": "cô đơn / ốm",
     "ipa": "/ˈloʊnli/ · /sɪk/",
     "ex": "I feel lonely and sick.",
     "exvi": "Tôi thấy cô đơn và mệt mỏi.",
     "g": "Dùng feel + tính từ thay be. Hai tính từ nối bằng and, đều sau feel."
    },
    {
     "id": "3.t0",
     "k": "pattern",
     "w": "excited / worried / happy about",
     "vi": "háo hức / lo / vui về",
     "ipa": "/ɪkˈsaɪtɪd/ · /ˈwɜːrid/ · /ˈhæpi əˈbaʊt/",
     "ex": "I'm excited about the trip.",
     "exvi": "Tôi háo hức về chuyến đi.",
     "g": "“be + tính từ + about + danh từ” = cảm xúc về việc gì. Giới từ about cố định, sau đó dùng danh từ hoặc V-ing."
    },
    {
     "id": "3.t1",
     "k": "pattern",
     "w": "scared of / afraid of",
     "vi": "sợ",
     "ipa": "/skɛrd əv/ · /əˈfreɪd əv/",
     "ex": "I'm scared of dogs.",
     "exvi": "Tôi sợ chó.",
     "g": "“scared of / afraid of + danh từ” = sợ. dogs số nhiều vì nói chung. Sau of có thể dùng V-ing: scared of flying."
    },
    {
     "id": "3.t2",
     "k": "pattern",
     "w": "angry with + người",
     "vi": "giận ai",
     "ipa": "/ˈæŋɡri wɪð/",
     "ex": "He's angry with me.",
     "exvi": "Anh ấy đang giận tôi.",
     "g": "“angry with + người” = giận ai. Đại từ sau giới từ là tân ngữ (me), không dùng I. “He's” = He is."
    },
    {
     "id": "3.t3",
     "k": "pattern",
     "w": "proud of / tired of",
     "vi": "tự hào về / chán ngấy",
     "ipa": "/praʊd əv/ · /ˈtaɪərd əv/",
     "ex": "I'm proud of you.",
     "exvi": "Tôi tự hào về bạn.",
     "g": "“proud of + người/việc” và “tired of + danh từ/V-ing”. Tân ngữ you đứng sau giới từ."
    },
    {
     "id": "3.t4",
     "k": "pattern",
     "w": "bored with / good at",
     "vi": "chán với / giỏi về",
     "ipa": "/bɔːrd wɪð/ · /ɡʊd æt/",
     "ex": "I'm bored with this game.",
     "exvi": "Tôi chán trò chơi này rồi.",
     "g": "“bored with + danh từ” = chán thứ gì. “good at + danh từ/V-ing” = giỏi về. this game = trò chơi này."
    }
   ],
   "fixes": []
  },
  {
   "id": "t5",
   "e": "👨‍👩‍👧",
   "n": "Gia đình",
   "g": "📌 Nhóm 1 – Bắt đầu",
   "f": "family-english-beginner.html",
   "items": [
    {
     "id": "4.v0",
     "k": "word",
     "w": "parents",
     "vi": "bố mẹ",
     "ipa": "/ˈpeərənts/",
     "ex": "My parents live in Hue.",
     "exvi": "Bố mẹ tôi sống ở Huế.",
     "g": "“parents” luôn số nhiều, động từ không -s (live). Dùng cho cả bố và mẹ."
    },
    {
     "id": "4.v1",
     "k": "word",
     "w": "father / mother",
     "vi": "bố / mẹ",
     "ipa": "/ˈfɑːðər/ · /ˈmʌðər/",
     "ex": "My father is a doctor, and my mother is a teacher.",
     "exvi": "Bố tôi là bác sĩ, còn mẹ tôi là giáo viên.",
     "g": "Hai mệnh đề nối bằng and. Nghề nghiệp có a/an. Chủ ngữ số ít nên is."
    },
    {
     "id": "4.v2",
     "k": "word",
     "w": "brother / sister",
     "vi": "anh/em trai / chị/em gái",
     "ipa": "/ˈbrʌðər/ · /ˈsɪstər/",
     "ex": "I have one brother and two sisters.",
     "exvi": "Tôi có một anh trai và hai chị gái.",
     "g": "Sau số đếm lớn hơn 1 dùng danh từ số nhiều (two sisters). have = có trong gia đình."
    },
    {
     "id": "4.v3",
     "k": "word",
     "w": "husband / wife",
     "vi": "chồng / vợ",
     "ipa": "/ˈhʌzbənd/ · /waɪf/",
     "ex": "My husband is a teacher.",
     "exvi": "Chồng tôi là giáo viên.",
     "g": "“husband / wife” đi với my. Chủ ngữ số ít nên is; không nói “my wife is teach”."
    },
    {
     "id": "4.v4",
     "k": "word",
     "w": "son / daughter",
     "vi": "con trai / con gái",
     "ipa": "/sʌn/ · /ˈdɔːtər/",
     "ex": "I have a son and a daughter.",
     "exvi": "Tôi có một con trai và một con gái.",
     "g": "a + danh từ số ít đếm được. Hai danh từ nối bằng and, mỗi danh từ cần a/an riêng."
    },
    {
     "id": "4.v5",
     "k": "word",
     "w": "grandparents",
     "vi": "ông bà",
     "ipa": "/ˈɡrændpeərənts/",
     "ex": "My grandparents live in the countryside.",
     "exvi": "Ông bà tôi sống ở quê.",
     "g": "“grandparents” luôn số nhiều nên live không -s. “in the countryside” = ở vùng quê."
    },
    {
     "id": "4.v6",
     "k": "word",
     "w": "uncle / aunt",
     "vi": "chú/bác / cô/dì",
     "ipa": "/ˈʌŋkl/ · /ɑːnt/",
     "ex": "My uncle lives in Da Nang.",
     "exvi": "Chú tôi sống ở Đà Nẵng.",
     "g": "Chủ ngữ số ít nên lives có -s. uncle gồm cả chú/bác/cậu/dượng; aunt gồm cô/dì/mợ/thím."
    },
    {
     "id": "4.v7",
     "k": "word",
     "w": "cousin",
     "vi": "anh/em họ",
     "ipa": "/ˈkʌzn/",
     "ex": "My cousin is the same age as me.",
     "exvi": "Anh họ tôi bằng tuổi tôi.",
     "g": "“the same + danh từ + as + tân ngữ” = cùng tuổi như. “me” là tân ngữ sau as."
    },
    {
     "id": "4.v8",
     "k": "word",
     "w": "only child",
     "vi": "con một",
     "ipa": "/ˈoʊnli tʃaɪld/",
     "ex": "I'm an only child.",
     "exvi": "Tôi là con một.",
     "g": "an + only (bắt đầu nguyên âm). “only child” = con một, luôn có an và child ở số ít."
    },
    {
     "id": "4.v9",
     "k": "word",
     "w": "eldest / youngest",
     "vi": "con cả / con út",
     "ipa": "/ˈeldɪst/ · /ˈjʌŋɡɪst/",
     "ex": "I'm the eldest in my family.",
     "exvi": "Tôi là con cả trong nhà.",
     "g": "So sánh nhất dùng the: the eldest / the youngest. “in my family” = trong gia đình."
    },
    {
     "id": "4.p0",
     "k": "phrase",
     "w": "I have one older brother and one younger sister.",
     "vi": "Tôi có một anh trai và một em gái.",
     "ipa": "/aɪ hæv wʌn ˈəʊldər ˈbrʌðər ənd wʌn ˈjʌŋɡər ˈsɪstər/",
     "g": "“one older brother and one younger sister”: số + tính từ so sánh hơn + danh từ số ít. have = có (người thân)."
    },
    {
     "id": "4.p1",
     "k": "phrase",
     "w": "My parents live in Hue. My dad is a doctor.",
     "vi": "Bố mẹ tôi sống ở Huế. Bố tôi là bác sĩ.",
     "ipa": "/maɪ ˈpeərənts laɪv ɪn hweɪ maɪ dæd ɪz ə ˈdɒktər/",
     "g": "Hai câu hiện tại đơn. “My parents live” (số nhiều, không -s), “My dad is” (số ít). “a doctor” = nghề có a."
    },
    {
     "id": "4.p2",
     "k": "phrase",
     "w": "I'm the eldest of three children.",
     "vi": "Tôi là con cả trong gia đình ba anh chị em.",
     "ipa": "/aɪm ðə ˈeldɪst əv θriː ˈtʃɪldrən/",
     "g": "“the eldest of + số nhiều” = lớn nhất trong. “three children”: children là số nhiều bất quy tắc của child."
    },
    {
     "id": "4.p3",
     "k": "phrase",
     "w": "We get together every Tết.",
     "vi": "Cả nhà tụ họp mỗi dịp Tết.",
     "ipa": "/wiː ɡet təˈɡeðər ˈevri/",
     "g": "“get together” = tụ họp, cụm động từ. “every Tết” = mỗi dịp Tết, trạng từ tần suất, hiện tại đơn (We get)."
    }
   ],
   "fixes": []
  },
  {
   "id": "t6",
   "e": "🙏",
   "n": "Cảm ơn & Xin lỗi",
   "g": "📌 Nhóm 1 – Bắt đầu",
   "f": "thank-you-sorry.html",
   "items": [
    {
     "id": "5.p0",
     "k": "phrase",
     "w": "Thank you so much!",
     "vi": "Cảm ơn rất nhiều!",
     "ipa": "/θæŋk juː səʊ mʌtʃ/",
     "g": "“Thank you so much!” = cảm ơn rất nhiều. “so much” nhấn mạnh, đứng sau Thank you. Câu cảm thán ngắn."
    },
    {
     "id": "5.p1",
     "k": "phrase",
     "w": "Thanks for your help.",
     "vi": "Cảm ơn vì đã giúp đỡ.",
     "ipa": "/θæŋks fɔːr jɔːr help/",
     "g": "“Thanks for + danh từ” = cảm ơn vì. “for” + danh từ (your help); “your” = tính từ sở hữu."
    },
    {
     "id": "5.p2",
     "k": "phrase",
     "w": "I really appreciate it.",
     "vi": "Tôi thực sự trân trọng điều đó.",
     "ipa": "/aɪ ˈrɪəli əˈpriːʃieɪt ɪt/",
     "g": "“I really appreciate it” = tôi rất trân trọng. “really” đứng trước động từ; appreciate là động từ thường, “it” là tân ngữ."
    },
    {
     "id": "5.p3",
     "k": "phrase",
     "w": "You're welcome. / No problem.",
     "vi": "Không có gì. / Không sao đâu.",
     "ipa": "/jʊər ˈwelkəm/ · /nəʊ ˈprɒbləm/",
     "g": "“You're welcome” = đáp lại lời cảm ơn. “No problem” thân mật hơn. Dấu / nghĩa là dùng một trong hai."
    },
    {
     "id": "5.p4",
     "k": "phrase",
     "w": "Don't mention it!",
     "vi": "Đừng bận tâm!",
     "ipa": "/dəʊnt ˈmenʃn ɪt/",
     "g": "Câu mệnh lệnh phủ định: Don't + V. “mention it” = nhắc đến. Cách đáp “không có gì”."
    },
    {
     "id": "5.p5",
     "k": "phrase",
     "w": "I'm sorry. / I apologize.",
     "vi": "Tôi xin lỗi.",
     "ipa": "/aɪm ˈsɒri/ · /aɪ əˈpɒlədʒaɪz/",
     "g": "“I'm sorry” dùng khi xin lỗi chung; “I apologize” trang trọng hơn. I'm = I am; apologize là động từ thường."
    },
    {
     "id": "5.p6",
     "k": "phrase",
     "w": "I'm so sorry about that.",
     "vi": "Tôi thực sự xin lỗi về điều đó.",
     "ipa": "/aɪm səʊ ˈsɒri əˈbaʊt ðæt/",
     "g": "“so sorry about + danh từ” = rất xin lỗi về. “that” = đại từ chỉ điều vừa xảy ra."
    },
    {
     "id": "5.p7",
     "k": "phrase",
     "w": "Excuse me. (nhờ qua đường/hỏi)",
     "vi": "Xin lỗi / Làm ơn.",
     "ipa": "/ɪkˈskjuːz miː/",
     "g": "“Excuse me” dùng trước khi hỏi hoặc xin đi qua, không dùng khi đã làm sai. Là câu mệnh lệnh rút gọn."
    },
    {
     "id": "5.p8",
     "k": "phrase",
     "w": "That's okay. / No worries.",
     "vi": "Không sao. / Không có gì đâu.",
     "ipa": "/ðæts əʊˈkeɪ/ · /nəʊ ˈwʌriz/",
     "g": "Đáp lời xin lỗi. “That's okay” = That is okay. “No worries” = không sao đâu, thân mật."
    },
    {
     "id": "5.p9",
     "k": "phrase",
     "w": "It's my fault.",
     "vi": "Lỗi của tôi.",
     "ipa": "/ɪts maɪ fɔːlt/",
     "g": "“It's my fault” = It is + tính từ sở hữu + danh từ. Nhận lỗi trực tiếp, không cần động từ khác."
    }
   ],
   "fixes": []
  },
  {
   "id": "t7",
   "e": "⏰",
   "n": "Hoạt động hằng ngày",
   "g": "📌 Nhóm 2 – Cuộc sống hằng ngày",
   "f": "daily-routine.html",
   "items": [
    {
     "id": "6.v0",
     "k": "word",
     "w": "wake up / get up",
     "vi": "thức dậy / ra khỏi giường",
     "ipa": "/weɪk ʌp/ · /ɡet ʌp/",
     "ex": "I wake up at six and get up at six fifteen.",
     "exvi": "Tôi thức dậy lúc 6 giờ và ra khỏi giường lúc 6 giờ 15.",
     "g": "“wake up” = tỉnh giấc, “get up” = rời giường. Hiện tại đơn, thói quen. “at + giờ”."
    },
    {
     "id": "6.v1",
     "k": "word",
     "w": "have breakfast / have lunch / have dinner",
     "vi": "ăn sáng / ăn trưa / ăn tối",
     "ipa": "/hæv ˈbrekfəst/ · /hæv lʌntʃ/ · /hæv ˈdɪnər/",
     "ex": "I have breakfast at seven.",
     "exvi": "Tôi ăn sáng lúc 7 giờ.",
     "g": "“have + bữa ăn” = ăn bữa nào; không dùng mạo từ trước breakfast/lunch/dinner. “at seven” = lúc 7 giờ."
    },
    {
     "id": "6.v2",
     "k": "word",
     "w": "go to work / go to school",
     "vi": "đi làm / đi học",
     "ipa": "/ɡoʊ tə wɜːrk/ · /ɡoʊ tuː skuːl/",
     "ex": "I go to work by bus.",
     "exvi": "Tôi đi làm bằng xe buýt.",
     "g": "“go to + nơi” (work, school). Không có the trước work/school khi nói đi làm, đi học. “by bus” = bằng xe buýt."
    },
    {
     "id": "6.v3",
     "k": "word",
     "w": "come home",
     "vi": "về nhà",
     "ipa": "/kʌm hoʊm/",
     "ex": "I come home at six.",
     "exvi": "Tôi về nhà lúc 6 giờ.",
     "g": "“home” là trạng từ nên không cần giới từ to. come home = về nhà."
    },
    {
     "id": "6.v4",
     "k": "word",
     "w": "take a shower / take a bath",
     "vi": "tắm vòi hoa sen / tắm bồn",
     "ipa": "/teɪk ə ˈʃaʊər/ · /teɪk ə bæθ/",
     "ex": "I take a shower every morning.",
     "exvi": "Tôi tắm mỗi sáng.",
     "g": "“take a shower” = tắm; a + shower. “every morning” = mỗi sáng (thói quen, hiện tại đơn)."
    },
    {
     "id": "6.v5",
     "k": "word",
     "w": "go to bed",
     "vi": "đi ngủ",
     "ipa": "/ɡoʊ tə bed/",
     "ex": "I go to bed at eleven.",
     "exvi": "Tôi đi ngủ lúc 11 giờ.",
     "g": "“go to bed” là cụm cố định, không có a/the trước bed. “at eleven” = lúc 11 giờ."
    },
    {
     "id": "6.v6",
     "k": "word",
     "w": "cook / clean",
     "vi": "nấu ăn / dọn dẹp",
     "ipa": "/kʊk/ · /kliːn/",
     "ex": "I cook dinner and clean the kitchen.",
     "exvi": "Tôi nấu bữa tối và dọn bếp.",
     "g": "Hai động từ nối bằng and, cùng chia hiện tại đơn. “cook dinner” = nấu bữa tối; “the kitchen” = nhà bếp của mình."
    },
    {
     "id": "6.v7",
     "k": "word",
     "w": "exercise / work out",
     "vi": "tập thể dục / tập gym",
     "ipa": "/ˈeksərsaɪz/ · /wɜːrk aʊt/",
     "ex": "I exercise three times a week.",
     "exvi": "Tôi tập thể dục ba lần một tuần.",
     "g": "“three times a week” = ba lần một tuần, trạng từ tần suất. exercise là động từ ở đây (không thêm -s với I)."
    },
    {
     "id": "6.v8",
     "k": "word",
     "w": "always / usually / often",
     "vi": "luôn / thường / hay",
     "ipa": "/ˈɔːlweɪz/ · /ˈjuːʒuəli/ · /ˈɔːfn/",
     "ex": "I always have coffee in the morning.",
     "exvi": "Tôi luôn uống cà phê vào buổi sáng.",
     "g": "Trạng từ tần suất đứng trước động từ chính (always have), nhưng sau động từ be (I'm always late)."
    },
    {
     "id": "6.v9",
     "k": "word",
     "w": "sometimes / rarely / never",
     "vi": "đôi khi / hiếm / không bao giờ",
     "ipa": "/ˈsʌmtaɪmz/ · /ˈrerli/ · /ˈnevər/",
     "ex": "I sometimes go out. I never eat late.",
     "exvi": "Thỉnh thoảng tôi đi chơi. Tôi không bao giờ ăn khuya.",
     "g": "“never” đã có nghĩa phủ định nên động từ ở dạng khẳng định (eat). “sometimes” đứng trước động từ chính."
    },
    {
     "id": "6.p0",
     "k": "phrase",
     "w": "I usually wake up at 6:30 and go for a run.",
     "vi": "Tôi thường dậy lúc 6:30 rồi đi chạy bộ.",
     "ipa": "/aɪ ˈjuːʒuəli weɪk ʌp æt sɪks ˈθɜːrti ənd ɡoʊ fɔːr ə rʌn/",
     "g": "Hai hành động nối bằng and. “wake up at 6:30” = lúc 6:30. “usually” trước động từ chính. “go for a run” = đi chạy bộ."
    },
    {
     "id": "6.p1",
     "k": "phrase",
     "w": "I always have coffee before work.",
     "vi": "Tôi luôn uống cà phê trước khi đi làm.",
     "ipa": "/aɪ ˈɔːlweɪz hæv ˈkɒfi bɪˈfɔːr wɜːrk/",
     "g": "“always” đứng trước have. “before work” = trước giờ làm, không có the. coffee không đếm được nên không có a."
    },
    {
     "id": "6.p2",
     "k": "phrase",
     "w": "I rarely stay up past midnight.",
     "vi": "Tôi hiếm khi thức quá nửa đêm.",
     "ipa": "/aɪ ˈrerli steɪ ʌp pɑːst ˈmɪdnaɪt/",
     "g": "“rarely” nghĩa là hiếm khi, đã mang nghĩa phủ định nên động từ khẳng định. “stay up” = thức khuya; “past midnight” = quá nửa đêm."
    }
   ],
   "fixes": []
  },
  {
   "id": "t8",
   "e": "📅",
   "n": "Thời gian & Ngày tháng",
   "g": "📌 Nhóm 2 – Cuộc sống hằng ngày",
   "f": "Time-and-Date.html",
   "items": [
    {
     "id": "7.v0",
     "k": "word",
     "w": "Monday – Sunday",
     "vi": "Thứ 2 – Chủ Nhật",
     "ipa": "/ˈmʌndeɪ – ˈsʌndeɪ/",
     "ex": "My day off is Sunday.",
     "exvi": "Ngày nghỉ của tôi là Chủ nhật.",
     "g": "Thứ và tháng luôn viết hoa. “on Monday” = vào thứ Hai (dùng on với thứ). “Monday – Sunday” chỉ dải từ thứ Hai đến Chủ Nhật."
    },
    {
     "id": "7.v1",
     "k": "word",
     "w": "January – December",
     "vi": "Tháng 1 – Tháng 12",
     "ipa": "/ˈdʒænjueri – dɪˈsembər/",
     "ex": "My birthday is in December.",
     "exvi": "Sinh nhật tôi vào tháng Mười Hai.",
     "g": "“in + tháng” = vào tháng. Tên tháng viết hoa. “January – December” = từ tháng 1 đến tháng 12."
    },
    {
     "id": "7.v2",
     "k": "word",
     "w": "morning / afternoon / evening / night",
     "vi": "sáng / chiều / tối / đêm",
     "ipa": "/ˈmɔːrnɪŋ/ · /ˌɑːftərˈnuːn/ · /ˈiːvnɪŋ/ · /naɪt/",
     "ex": "I study in the morning and rest at night.",
     "exvi": "Tôi học vào buổi sáng và nghỉ ngơi vào buổi tối.",
     "g": "Buổi trong ngày dùng in the (morning/afternoon/evening), riêng “at night” = ban đêm, không có the."
    },
    {
     "id": "7.v3",
     "k": "word",
     "w": "yesterday / today / tomorrow",
     "vi": "hôm qua / hôm nay / ngày mai",
     "ipa": "/ˈjestərdeɪ/ · /təˈdeɪ/ · /təˈmɒrəʊ/",
     "ex": "I'm busy today, but I'm free tomorrow.",
     "exvi": "Hôm nay tôi bận, nhưng ngày mai tôi rảnh.",
     "g": "today / tomorrow / yesterday là trạng từ thời gian, không cần giới từ. “but” nối hai ý đối lập."
    },
    {
     "id": "7.v4",
     "k": "word",
     "w": "last week / next month",
     "vi": "tuần trước / tháng sau",
     "ipa": "/læst wiːk/ · /nekst mʌnθ/",
     "ex": "I'll see you next month.",
     "exvi": "Tháng sau tôi sẽ gặp bạn.",
     "g": "“next” và “last” không dùng với giới từ: last week, next month. I'll = I will."
    },
    {
     "id": "7.v5",
     "k": "word",
     "w": "What time is it?",
     "vi": "Mấy giờ rồi?",
     "ipa": "/wɒt taɪm ɪz ɪt/",
     "g": "Hỏi giờ chuẩn: What time is it? What time + be + it? (it là chủ ngữ giả). Có thể nói What's the time? (Anh)."
    },
    {
     "id": "7.v6",
     "k": "word",
     "w": "on time / early / late",
     "vi": "đúng giờ / sớm / muộn",
     "ipa": "/ɑːn taɪm/ · /ˈɜːrli/ · /leɪt/",
     "ex": "Please arrive on time, not late.",
     "exvi": "Vui lòng đến đúng giờ, đừng đến muộn.",
     "g": "“on time” = đúng giờ, “early” = sớm, “late” = muộn. on time khác in time (kịp lúc)."
    },
    {
     "id": "7.p0",
     "k": "phrase",
     "w": "It's half past seven. / It's a quarter to eight.",
     "vi": "7 giờ 30. / 7 giờ 45.",
     "ipa": "/ɪts hɑːf pɑːst ˈsevn/ · /ɪts ə ˈkwɔːrtər tuː eɪt/",
     "g": "“half past seven” = 7:30, “a quarter to eight” = 7:45. “It's” = It is, chủ ngữ giả khi nói giờ."
    },
    {
     "id": "7.p1",
     "k": "phrase",
     "w": "I have a meeting on Monday at 9 a.m.",
     "vi": "Tôi có cuộc họp vào thứ Hai lúc 9 giờ sáng.",
     "ipa": "/aɪ hæv ə ˈmiːtɪŋ ɑːn ˈmʌndeɪ æt naɪn ə em/",
     "g": "“have a meeting” = có cuộc họp. “on Monday” + “at 9 a.m.”: thứ dùng on, giờ dùng at; a.m. = buổi sáng."
    },
    {
     "id": "7.t0",
     "k": "pattern",
     "w": "at",
     "vi": "dùng với: giờ cụ thể, at night/noon",
     "ipa": "/æt/",
     "ex": "at 7 p.m. / at night",
     "exvi": "lúc 7 giờ tối / vào ban đêm",
     "g": "“at” dùng cho giờ cụ thể (at 7 p.m.) và “at night”. Thứ tự giới từ thời gian: at (giờ), on (ngày), in (tháng/mùa/năm)."
    },
    {
     "id": "7.t1",
     "k": "pattern",
     "w": "on",
     "vi": "dùng với: ngày trong tuần, ngày tháng",
     "ipa": "/ɑːn/",
     "ex": "on Monday / on July 4th",
     "exvi": "vào thứ Hai / vào ngày 4 tháng 7",
     "g": "“on” dùng cho thứ và ngày tháng: on Monday, on July 4th. Ngày tháng đọc là July fourth."
    },
    {
     "id": "7.t2",
     "k": "pattern",
     "w": "in",
     "vi": "dùng với: tháng, năm, mùa, in the morning",
     "ipa": "/ɪn/",
     "ex": "in January / in summer",
     "exvi": "vào tháng Một / vào mùa hè",
     "g": "“in” dùng cho tháng, mùa, năm, buổi: in January, in summer. Mùa thường không có the khi nói chung."
    }
   ],
   "fixes": []
  },
  {
   "id": "t9",
   "e": "🎁",
   "n": "Sinh nhật & Lễ tết",
   "g": "📌 Nhóm 2 – Cuộc sống hằng ngày",
   "f": "Birthdays-and-Holidays.html",
   "items": [
    {
     "id": "8.v0",
     "k": "word",
     "w": "Happy Birthday!",
     "vi": "Chúc mừng sinh nhật!",
     "ipa": "/ˈhæpi ˈbɜːrθdeɪ/",
     "ex": "Happy Birthday! This is for you.",
     "exvi": "Chúc mừng sinh nhật! Cái này dành cho bạn.",
     "g": "Câu chúc rút gọn, không có động từ. Chữ cái đầu viết hoa trong lời chúc. Có thể thêm tên: Happy Birthday, Mai!"
    },
    {
     "id": "8.v1",
     "k": "word",
     "w": "Happy New Year!",
     "vi": "Chúc mừng năm mới!",
     "ipa": "/ˈhæpi nuː jɪr/",
     "ex": "Happy New Year! Wishing you all the best.",
     "exvi": "Chúc mừng năm mới! Chúc bạn mọi điều tốt đẹp nhất.",
     "g": "Lời chúc theo mẫu Happy + dịp. “Wishing you + điều tốt” = chúc bạn, dùng V-ing cho lời chúc ngắn."
    },
    {
     "id": "8.v2",
     "k": "word",
     "w": "Congratulations!",
     "vi": "Chúc mừng!",
     "ipa": "/kənˌɡrætʃʊˈleɪʃənz/",
     "ex": "Congratulations on your new job!",
     "exvi": "Chúc mừng bạn có công việc mới!",
     "g": "“Congratulations on + danh từ” = chúc mừng về. Luôn có -s, Congratulations! dùng khi ai đó đạt thành tích."
    },
    {
     "id": "8.v3",
     "k": "word",
     "w": "party / celebration",
     "vi": "tiệc / lễ kỷ niệm",
     "ipa": "/ˈpɑːrti/ · /ˌselɪˈbreɪʃn/",
     "ex": "We're having a party tonight.",
     "exvi": "Tối nay chúng tôi tổ chức một bữa tiệc.",
     "g": "Hiện tại tiếp diễn chỉ kế hoạch gần. “have a party” = tổ chức tiệc; a + party."
    },
    {
     "id": "8.v4",
     "k": "word",
     "w": "gift / present / card",
     "vi": "quà / quà tặng / thiệp",
     "ipa": "/ɡɪft/ · /ˈpreznt/ · /kɑːrd/",
     "ex": "I bought a present for my mom.",
     "exvi": "Tôi đã mua một món quà cho mẹ.",
     "g": "Quá khứ đơn: bought (buy → bought). “a present for + người” = quà cho ai."
    },
    {
     "id": "8.v5",
     "k": "word",
     "w": "candles / cake",
     "vi": "nến / bánh",
     "ipa": "/ˈkændlz/ · /keɪk/",
     "ex": "The cake has ten candles on it.",
     "exvi": "Chiếc bánh có mười cây nến.",
     "g": "“has” vì chủ ngữ The cake số ít. “ten candles” = số + danh từ số nhiều; “on it” = ở trên nó."
    },
    {
     "id": "8.v6",
     "k": "word",
     "w": "national holiday",
     "vi": "ngày lễ quốc gia",
     "ipa": "/ˈnæʃənl ˈhɒlɪdeɪ/",
     "ex": "Tomorrow is a national holiday.",
     "exvi": "Ngày mai là ngày lễ quốc gia.",
     "g": "a + national holiday (national bắt đầu phụ âm). “a holiday” là ngày lễ, đếm được."
    },
    {
     "id": "8.v7",
     "k": "word",
     "w": "Tết / Lunar New Year",
     "vi": "Tết Nguyên Đán / Tết Âm lịch",
     "ipa": "/ˈluːnər nuː jɪr/",
     "ex": "We celebrate Tết with our family.",
     "exvi": "Chúng tôi đón Tết cùng gia đình.",
     "g": "“celebrate + lễ” (không có giới từ). “with our family” = cùng gia đình. Tết viết hoa."
    },
    {
     "id": "8.p0",
     "k": "phrase",
     "w": "When is your birthday?",
     "vi": "Sinh nhật bạn vào ngày nào?",
     "ipa": "/wen ɪz jɔːr ˈbɜːrθdeɪ/",
     "g": "Câu hỏi Wh- với be: When + is + your birthday? Trả lời bằng My birthday is + ngày."
    },
    {
     "id": "8.p1",
     "k": "phrase",
     "w": "My birthday is on the 15th of March.",
     "vi": "Sinh nhật tôi ngày 15 tháng 3.",
     "ipa": "/maɪ ˈbɜːrθdeɪ ɪz ɑːn ðə fɪfˈtiːnθ əv mɑːrtʃ/",
     "g": "Ngày tháng: on + the + số thứ tự + of + tháng: on the 15th of March. Viết cách đọc: the fifteenth of March."
    },
    {
     "id": "8.p2",
     "k": "phrase",
     "w": "What do you usually do at Tết?",
     "vi": "Bạn thường làm gì dịp Tết?",
     "ipa": "/wɒt duː juː ˈjuːʒuəli duː æt/",
     "g": "Câu hỏi hiện tại đơn: What + do + you + usually do? “at Tết” = vào dịp Tết (at + dịp lễ)."
    },
    {
     "id": "8.p3",
     "k": "phrase",
     "w": "We get together as a family and eat traditional food.",
     "vi": "Cả gia đình tụ họp và ăn những món truyền thống.",
     "ipa": "/wiː ɡet təˈɡeðər æz ə ˈfæməli ənd iːt trəˈdɪʃənl fuːd/",
     "g": "“get together” = tụ họp, “as a family” = như một gia đình. Hai động từ nối bằng and: get together and eat. “traditional food” không đếm được."
    }
   ],
   "fixes": []
  },
  {
   "id": "t10",
   "e": "🌤️",
   "n": "Thời tiết & Mùa",
   "g": "📌 Nhóm 2 – Cuộc sống hằng ngày",
   "f": "Weather.html",
   "items": [
    {
     "id": "9.v0",
     "k": "word",
     "w": "sunny / cloudy / rainy",
     "vi": "nắng / nhiều mây / mưa",
     "ipa": "/ˈsʌni/ · /ˈklaʊdi/ · /ˈreɪni/",
     "ex": "It's sunny today, but it was rainy yesterday.",
     "exvi": "Hôm nay trời nắng, nhưng hôm qua trời mưa.",
     "g": "“It's” = It is, “it” là chủ ngữ giả khi nói thời tiết. Thêm -y vào danh từ để thành tính từ: sun → sunny (gấp đôi n), rain → rainy."
    },
    {
     "id": "9.v1",
     "k": "word",
     "w": "windy / foggy / stormy",
     "vi": "nhiều gió / sương mù / bão",
     "ipa": "/ˈwɪndi/ · /ˈfɒɡi/ · /ˈstɔːrmi/",
     "ex": "It's windy and foggy this morning.",
     "exvi": "Sáng nay trời có gió và sương mù.",
     "g": "be + tính từ. “windy” (wind + y), “foggy” (fog + g + y gấp đôi phụ âm). Hai tính từ nối bằng and."
    },
    {
     "id": "9.v2",
     "k": "word",
     "w": "hot / warm / cool / cold",
     "vi": "nóng / ấm / mát / lạnh",
     "ipa": "/hɒt/ · /wɔːrm/ · /kuːl/ · /koʊld/",
     "ex": "It's cool in the evening.",
     "exvi": "Buổi tối trời mát.",
     "g": "Dùng it + be + tính từ để nói thời tiết. “in the evening” = vào buổi tối. cool = mát, cold = lạnh."
    },
    {
     "id": "9.v3",
     "k": "word",
     "w": "freezing / boiling",
     "vi": "lạnh cóng / nóng như thiêu",
     "ipa": "/ˈfriːzɪŋ/ · /ˈbɔɪlɪŋ/",
     "ex": "It's freezing outside! It's boiling in here.",
     "exvi": "Ngoài trời lạnh cóng! Trong này thì nóng như thiêu.",
     "g": "freezing, boiling là tính từ cực đoan nên không dùng very (không nói very freezing). “outside / in here” = trạng từ chỉ nơi chốn."
    },
    {
     "id": "9.v4",
     "k": "word",
     "w": "spring / summer / autumn / winter",
     "vi": "xuân / hè / thu / đông",
     "ipa": "/sprɪŋ/ · /ˈsʌmər/ · /ˈɔːtəm/ · /ˈwɪntər/",
     "ex": "I love spring, but I hate winter.",
     "exvi": "Tôi yêu mùa xuân, nhưng ghét mùa đông.",
     "g": "Mùa thường viết thường, không có the khi nói chung. “I love + danh từ”. “in spring” = vào mùa xuân."
    },
    {
     "id": "9.v5",
     "k": "word",
     "w": "dry season / rainy season",
     "vi": "mùa khô / mùa mưa",
     "ipa": "/draɪ ˈsiːzn/ · /ˈreɪni ˈsiːzn/",
     "ex": "The dry season starts in November.",
     "exvi": "Mùa khô bắt đầu vào tháng Mười Một.",
     "g": "Chủ ngữ số ít nên starts có -s. “the” vì mùa cụ thể. “in + tháng”."
    },
    {
     "id": "9.v6",
     "k": "word",
     "w": "temperature / degree",
     "vi": "nhiệt độ / độ (°C)",
     "ipa": "/ˈtemprɪtʃər/ · /dɪˈɡriː/",
     "ex": "The temperature is thirty degrees.",
     "exvi": "Nhiệt độ là 30 độ.",
     "g": "temperature không đếm được. “thirty degrees” = số + degrees (số nhiều). Chủ ngữ số ít nên is."
    },
    {
     "id": "9.v7",
     "k": "word",
     "w": "forecast / drizzle",
     "vi": "dự báo / mưa phùn",
     "ipa": "/ˈfɔːrkɑːst/ · /ˈdrɪzl/",
     "ex": "Let's check the forecast. It's only drizzling.",
     "exvi": "Xem dự báo thời tiết đi. Trời chỉ mưa phùn thôi.",
     "g": "“forecast” = dự báo, danh từ đếm được. “drizzle” = mưa phùn vừa là danh từ vừa là động từ. Hiện tại tiếp diễn: is drizzling."
    },
    {
     "id": "9.p0",
     "k": "phrase",
     "w": "What's the weather like today?",
     "vi": "Hôm nay thời tiết thế nào?",
     "ipa": "/wɒts ðə ˈweðər laɪk təˈdeɪ/",
     "g": "Hỏi thời tiết: What's the weather like? (like = giống như, không phải “thích”). “today” trạng từ cuối câu."
    },
    {
     "id": "9.p1",
     "k": "phrase",
     "w": "It's thirty-two degrees. It's boiling!",
     "vi": "Hôm nay 32 độ. Nóng kinh khủng!",
     "ipa": "/ɪts ˌθɜːrti ˈtuː dɪˈɡriːz ɪts ˈbɔɪlɪŋ/",
     "g": "“It's thirty-two degrees.” = nhiệt độ; số ghép có gạch nối. “It's boiling!” = nóng như thiêu, câu cảm thán."
    },
    {
     "id": "9.p2",
     "k": "phrase",
     "w": "It's going to rain this afternoon.",
     "vi": "Chiều nay trời sẽ mưa.",
     "ipa": "/ɪts ˈɡoʊɪŋ tuː reɪn ðɪs ˌɑːftərˈnuːn/",
     "g": "“be going to + V” diễn tả dự đoán dựa trên dấu hiệu. “rain” ở đây là động từ. “this afternoon” = chiều nay."
    },
    {
     "id": "9.p3",
     "k": "phrase",
     "w": "Today is hotter than yesterday.",
     "vi": "Hôm nay nóng hơn hôm qua.",
     "ipa": "/təˈdeɪ ɪz ˈhɒtər ðæn ˈjestərdeɪ/",
     "g": "So sánh hơn của tính từ ngắn: hot → hotter (gấp đôi t) + than. “Today is hotter than yesterday”: today và yesterday là hai mốc."
    }
   ],
   "fixes": []
  },
  {
   "id": "t11",
   "e": "🏠",
   "n": "Nhà cửa & Nội thất",
   "g": "📌 Nhóm 2 – Cuộc sống hằng ngày",
   "f": "At-Home.html · House-and-Furniture.html",
   "items": [
    {
     "id": "10.v0",
     "k": "word",
     "w": "living room / bedroom",
     "vi": "phòng khách / phòng ngủ",
     "ipa": "/ˈlɪvɪŋ ruːm/ · /ˈbedruːm/",
     "ex": "I'm in the living room. My bedroom is upstairs.",
     "exvi": "Tôi đang ở phòng khách. Phòng ngủ của tôi ở trên lầu.",
     "g": "“in the + phòng” = ở trong phòng. “living room” là danh từ ghép. “upstairs” = trạng từ, lầu trên."
    },
    {
     "id": "10.v1",
     "k": "word",
     "w": "kitchen / bathroom",
     "vi": "bếp / phòng tắm",
     "ipa": "/ˈkɪtʃɪn/ · /ˈbɑːθruːm/",
     "ex": "The kitchen is next to the bathroom.",
     "exvi": "Nhà bếp ở cạnh phòng tắm.",
     "g": "“next to + danh từ” = bên cạnh. Chủ ngữ số ít nên is. kitchen và bathroom đều có the khi nói về phòng cụ thể."
    },
    {
     "id": "10.v2",
     "k": "word",
     "w": "balcony / garden",
     "vi": "ban công / sân vườn",
     "ipa": "/ˈbælkəni/ · /ˈɡɑːrdn/",
     "ex": "There's a small balcony and a garden.",
     "exvi": "Có một ban công nhỏ và một khu vườn.",
     "g": "“There's” = There is + danh từ số ít; hai danh từ có a riêng. small = tính từ đứng trước danh từ."
    },
    {
     "id": "10.v3",
     "k": "word",
     "w": "sofa / armchair",
     "vi": "ghế sofa / ghế bành",
     "ipa": "/ˈsoʊfə/ · /ˈɑːrmtʃeər/",
     "ex": "The sofa is comfortable.",
     "exvi": "Ghế sofa rất thoải mái.",
     "g": "sofa số ít nên is. “comfortable” = thoải mái. Armchair là ghế có tay vịn cho một người."
    },
    {
     "id": "10.v4",
     "k": "word",
     "w": "wardrobe / bookshelf",
     "vi": "tủ quần áo / kệ sách",
     "ipa": "/ˈwɔːrdroʊb/ · /ˈbʊkʃelf/",
     "ex": "My wardrobe is next to the bookshelf.",
     "exvi": "Tủ quần áo của tôi ở cạnh giá sách.",
     "g": "Hai danh từ số ít, động từ is. “next to” là giới từ chỉ vị trí. Dùng “my” khi là đồ của mình."
    },
    {
     "id": "10.v5",
     "k": "word",
     "w": "fridge / washing machine",
     "vi": "tủ lạnh / máy giặt",
     "ipa": "/frɪdʒ/ · /ˈwɒʃɪŋ məˈʃiːn/",
     "ex": "The fridge is full of food.",
     "exvi": "Tủ lạnh đầy đồ ăn.",
     "g": "“be full of + danh từ” = đầy. food không đếm được. “washing machine” = danh từ ghép: V-ing + danh từ."
    },
    {
     "id": "10.v6",
     "k": "word",
     "w": "air conditioner (A/C)",
     "vi": "điều hoà",
     "ipa": "/er kənˈdɪʃənər/",
     "ex": "Please turn on the air conditioner.",
     "exvi": "Làm ơn bật điều hòa lên.",
     "g": "“turn on” = bật; “turn it on” khi tân ngữ là đại từ. A/C là viết tắt. “the” vì thiết bị cụ thể."
    },
    {
     "id": "10.v7",
     "k": "word",
     "w": "sink / tap",
     "vi": "chậu rửa / vòi nước",
     "ipa": "/sɪŋk/ · /tæp/",
     "ex": "The sink is full of dishes. Turn off the tap.",
     "exvi": "Bồn rửa đầy bát đĩa. Khóa vòi nước lại đi.",
     "g": "“sink” (chậu rửa) và “tap” (vòi). Câu mệnh lệnh: Turn off + vật. dishes = số nhiều (bát đĩa)."
    },
    {
     "id": "10.v8",
     "k": "word",
     "w": "microwave / oven",
     "vi": "lò vi sóng / lò nướng",
     "ipa": "/ˈmaɪkrəweɪv/ · /ˈʌvn/",
     "ex": "I heat my lunch in the microwave.",
     "exvi": "Tôi hâm bữa trưa bằng lò vi sóng.",
     "g": "“in the microwave” = trong lò vi sóng. Hiện tại đơn, thói quen. oven dùng bake / roast."
    },
    {
     "id": "10.v9",
     "k": "word",
     "w": "curtains / carpet",
     "vi": "rèm cửa / thảm",
     "ipa": "/ˈkɜːrtnz/ · /ˈkɑːrpɪt/",
     "ex": "The curtains are blue and the carpet is grey.",
     "exvi": "Rèm cửa màu xanh dương còn thảm màu xám.",
     "g": "curtains số nhiều nên are, carpet số ít nên is. Hai mệnh đề nối bằng and."
    },
    {
     "id": "10.p0",
     "k": "phrase",
     "w": "My apartment has two bedrooms and a small balcony.",
     "vi": "Căn hộ tôi có hai phòng ngủ và một ban công nhỏ.",
     "ipa": "/maɪ əˈpɑːrtmənt hæz tuː ˈbedruːmz ənd ə smɔːl ˈbælkəni/",
     "g": "“has” vì chủ ngữ My apartment số ít. “two bedrooms” = số nhiều; “a small balcony” = a + tính từ + danh từ."
    },
    {
     "id": "10.p1",
     "k": "phrase",
     "w": "The sofa is next to the window.",
     "vi": "Ghế sofa ở bên cạnh cửa sổ.",
     "ipa": "/ðə ˈsoʊfə ɪz nekst tuː ðə ˈwɪndəʊ/",
     "g": "“next to + danh từ” = bên cạnh. “by the window” cũng đúng. “the window” = cửa sổ trong phòng."
    },
    {
     "id": "10.t0",
     "k": "pattern",
     "w": "in",
     "vi": "dùng khi: bên trong",
     "ipa": "/ɪn/",
     "ex": "The books are in the drawer.",
     "exvi": "Mấy quyển sách ở trong ngăn kéo.",
     "g": "“in” dùng cho vật nằm bên trong không gian kín: in the drawer, in the box. The books are = số nhiều nên are."
    },
    {
     "id": "10.t1",
     "k": "pattern",
     "w": "on",
     "vi": "dùng khi: trên bề mặt",
     "ipa": "/ɑːn/",
     "ex": "The remote is on the table.",
     "exvi": "Cái điều khiển ở trên bàn.",
     "g": "“on” = ở trên bề mặt: on the table, on the wall. The remote is = số ít nên is."
    },
    {
     "id": "10.t2",
     "k": "pattern",
     "w": "next to / beside",
     "vi": "dùng khi: bên cạnh",
     "ipa": "/nekst tuː/ · /bɪˈsaɪd/",
     "ex": "The lamp is next to the bed.",
     "exvi": "Cái đèn ở cạnh giường.",
     "g": "“next to / beside” = bên cạnh. The lamp is next to the bed. Hai giới từ có nghĩa giống nhau."
    },
    {
     "id": "10.t3",
     "k": "pattern",
     "w": "between",
     "vi": "dùng khi: ở giữa hai vật",
     "ipa": "/bɪˈtwiːn/",
     "ex": "The sofa is between the windows.",
     "exvi": "Ghế sofa ở giữa hai cửa sổ.",
     "g": "“between + A and B” = ở giữa hai vật. The sofa is between the windows: between + danh từ số nhiều."
    },
    {
     "id": "10.t4",
     "k": "pattern",
     "w": "opposite / across from",
     "vi": "dùng khi: đối diện",
     "ipa": "/ˈɒpəzɪt/ · /əˈkrɒs frəm/",
     "ex": "The bathroom is opposite the bedroom.",
     "exvi": "Phòng tắm ở đối diện phòng ngủ.",
     "g": "“opposite” (Anh) = “across from” (Mỹ) = đối diện. The bathroom is opposite the bedroom: không cần giới từ to hay of."
    }
   ],
   "fixes": []
  },
  {
   "id": "t12",
   "e": "👗",
   "n": "Quần áo & Trang phục",
   "g": "📌 Nhóm 2 – Cuộc sống hằng ngày",
   "f": "Clothes.html",
   "items": [
    {
     "id": "11.v0",
     "k": "word",
     "w": "T-shirt / shirt / blouse",
     "vi": "áo phông / áo sơ mi / áo kiểu nữ",
     "ipa": "/ˈtiːʃɜːrt/ · /ʃɜːrt/ · /blaʊz/",
     "ex": "I'm wearing a white T-shirt.",
     "exvi": "Tôi đang mặc áo phông trắng.",
     "g": "“wear” = mặc (hiện tại tiếp diễn khi đang mặc). a + T-shirt (đọc /ti/ phụ âm). “white” đứng trước danh từ."
    },
    {
     "id": "11.v1",
     "k": "word",
     "w": "dress / skirt",
     "vi": "váy liền / chân váy",
     "ipa": "/dres/ · /skɜːrt/",
     "ex": "She's wearing a blue dress.",
     "exvi": "Cô ấy đang mặc một chiếc váy xanh dương.",
     "g": "“dress” (váy liền) đếm được: a dress. “skirt” (chân váy) cũng đếm được. “She's” = She is."
    },
    {
     "id": "11.v2",
     "k": "word",
     "w": "jeans / trousers / shorts",
     "vi": "quần bò / quần âu / quần đùi",
     "ipa": "/dʒiːnz/ · /ˈtraʊzərz/ · /ʃɔːrts/",
     "ex": "These jeans are too tight.",
     "exvi": "Cái quần jean này chật quá.",
     "g": "jeans, trousers, shorts luôn số nhiều, nên dùng these / are. Để nói một cái: a pair of jeans."
    },
    {
     "id": "11.v3",
     "k": "word",
     "w": "jacket / coat / hoodie",
     "vi": "áo khoác / áo khoác dài / áo hoodie",
     "ipa": "/ˈdʒækɪt/ · /koʊt/ · /ˈhʊdi/",
     "ex": "Take a jacket. It's cold outside.",
     "exvi": "Mang áo khoác theo đi. Ngoài trời lạnh đấy.",
     "g": "Câu mệnh lệnh: Take + vật. “jacket” (áo khoác mỏng), “coat” (áo khoác dài). cold = tính từ chỉ thời tiết."
    },
    {
     "id": "11.v4",
     "k": "word",
     "w": "sneakers / boots / sandals",
     "vi": "giày thể thao / bốt / dép",
     "ipa": "/ˈsniːkərz/ · /buːts/ · /ˈsændlz/",
     "ex": "I wear sneakers every day.",
     "exvi": "Ngày nào tôi cũng đi giày thể thao.",
     "g": "sneakers, boots, sandals là danh từ số nhiều (đi theo đôi). “every day” = mỗi ngày, hiện tại đơn."
    },
    {
     "id": "11.v5",
     "k": "word",
     "w": "hat / cap / scarf",
     "vi": "mũ / mũ lưỡi trai / khăn quàng",
     "ipa": "/hæt/ · /kæp/ · /skɑːrf/",
     "ex": "I wear a cap in summer.",
     "exvi": "Mùa hè tôi đội mũ lưỡi trai.",
     "g": "cap là mũ lưỡi trai. “in summer” = vào mùa hè, không có the khi nói chung."
    },
    {
     "id": "11.v6",
     "k": "word",
     "w": "plain / striped / floral / checked",
     "vi": "trơn / sọc / hoa / ca rô",
     "ipa": "/pleɪn/ · /straɪpt/ · /ˈflɔːrəl/ · /tʃekt/",
     "ex": "I like plain shirts, not striped ones.",
     "exvi": "Tôi thích áo sơ mi trơn, không thích áo kẻ sọc.",
     "g": "plain / striped / floral / checked là tính từ họa tiết, đứng trước danh từ. “ones” thay cho shirts."
    },
    {
     "id": "11.v7",
     "k": "word",
     "w": "cotton / wool / denim / silk",
     "vi": "cotton / len / vải bò / lụa",
     "ipa": "/ˈkɒtn/ · /wʊl/ · /ˈdenɪm/ · /sɪlk/",
     "ex": "This shirt is made of cotton.",
     "exvi": "Chiếc áo sơ mi này làm bằng cotton.",
     "g": "“be made of + chất liệu” = làm bằng. Cấu trúc bị động: is + made. cotton không đếm được."
    },
    {
     "id": "11.v8",
     "k": "word",
     "w": "casual / smart / formal / sporty",
     "vi": "thường ngày / lịch sự / trang trọng / thể thao",
     "ipa": "/ˈkæʒuəl/ · /smɑːrt/ · /ˈfɔːrml/ · /ˈspɔːrti/",
     "ex": "The dress code is smart casual.",
     "exvi": "Quy định trang phục là lịch sự nhưng thoải mái.",
     "g": "Tính từ phong cách: casual, smart, formal, sporty. “smart casual” = lịch sự nhưng thoải mái; smart ở Anh nghĩa là gọn gàng."
    },
    {
     "id": "11.p0",
     "k": "phrase",
     "w": "I'm wearing a white shirt and black trousers today.",
     "vi": "Hôm nay tôi mặc áo sơ mi trắng và quần âu đen.",
     "ipa": "/aɪm ˈweərɪŋ ə waɪt ʃɜːrt ənd blæk ˈtraʊzərz təˈdeɪ/",
     "g": "Hiện tại tiếp diễn: I'm wearing (mặc lúc này). “white shirt and black trousers” = màu đứng trước danh từ; trousers số nhiều."
    },
    {
     "id": "11.p1",
     "k": "phrase",
     "w": "She's the woman in the red dress.",
     "vi": "Cô ấy là người phụ nữ mặc váy đỏ.",
     "ipa": "/ʃiːz ðə ˈwʊmən ɪn ðə red dres/",
     "g": "“in the red dress” = giới từ in dùng khi nói người mặc gì (the woman in the red dress). “She's” = She is."
    },
    {
     "id": "11.p2",
     "k": "phrase",
     "w": "You should wear something smart for the interview.",
     "vi": "Bạn nên mặc đồ lịch sự cho buổi phỏng vấn.",
     "ipa": "/juː ʃʊd weər ˈsʌmθɪŋ smɑːrt fɔːr ðə ˈɪntərvjuː/",
     "g": "“should + V” = nên. “something smart” = something + tính từ, tính từ đứng sau. “for the interview” = cho buổi phỏng vấn."
    }
   ],
   "fixes": []
  },
  {
   "id": "t13",
   "e": "💼",
   "n": "Nghề nghiệp & Công việc",
   "g": "📌 Nhóm 2 – Cuộc sống hằng ngày",
   "f": "accupation.html · At-Work.html",
   "items": [
    {
     "id": "12.v0",
     "k": "word",
     "w": "doctor / nurse",
     "vi": "bác sĩ / y tá",
     "ipa": "/ˈdɒktər/ · /nɜːrs/",
     "ex": "My sister is a nurse. My dad is a doctor.",
     "exvi": "Chị tôi là y tá. Bố tôi là bác sĩ.",
     "g": "Nghề nghiệp có a/an: a nurse, a doctor. Chủ ngữ số ít nên is."
    },
    {
     "id": "12.v1",
     "k": "word",
     "w": "teacher / lecturer",
     "vi": "giáo viên / giảng viên",
     "ipa": "/ˈtiːtʃər/ · /ˈlektʃərər/",
     "ex": "She is a teacher at a high school.",
     "exvi": "Cô ấy là giáo viên ở một trường cấp ba.",
     "g": "“a teacher” (giáo viên). “lecturer” = giảng viên đại học. Chủ ngữ số ít nên is."
    },
    {
     "id": "12.v2",
     "k": "word",
     "w": "engineer / programmer",
     "vi": "kỹ sư / lập trình viên",
     "ipa": "/ˌendʒɪˈnɪər/ · /ˈproʊɡræmər/",
     "ex": "I'm a software engineer.",
     "exvi": "Tôi là kỹ sư phần mềm.",
     "g": "an hoặc a: a software engineer (software bắt đầu phụ âm). “engineer” = kỹ sư, “programmer” = lập trình viên."
    },
    {
     "id": "12.v3",
     "k": "word",
     "w": "accountant / lawyer",
     "vi": "kế toán / luật sư",
     "ipa": "/əˈkaʊntənt/ · /ˈlɔːjər/",
     "ex": "My brother is an accountant.",
     "exvi": "Anh trai tôi là kế toán.",
     "g": "“an” vì accountant bắt đầu bằng nguyên âm. “lawyer” = a lawyer."
    },
    {
     "id": "12.v4",
     "k": "word",
     "w": "manager / CEO",
     "vi": "quản lý / giám đốc",
     "ipa": "/ˈmænɪdʒər/ · /ˌsiːiːˈoʊ/",
     "ex": "My manager is very kind.",
     "exvi": "Quản lý của tôi rất tốt bụng.",
     "g": "“My manager” số ít nên is. “CEO” đọc từng chữ cái, dùng a CEO (âm /si/)."
    },
    {
     "id": "12.v5",
     "k": "word",
     "w": "designer / photographer",
     "vi": "nhà thiết kế / nhiếp ảnh",
     "ipa": "/dɪˈzaɪnər/ · /fəˈtɒɡrəfər/",
     "ex": "She is a photographer.",
     "exvi": "Cô ấy là nhiếp ảnh gia.",
     "g": "a + danh từ chỉ nghề. “designer” có thể nói a graphic designer. Dấu / nghĩa là chọn một trong hai."
    },
    {
     "id": "12.v6",
     "k": "word",
     "w": "chef / waiter",
     "vi": "đầu bếp / phục vụ",
     "ipa": "/ʃef/ · /ˈweɪtər/",
     "ex": "He works as a chef in a restaurant.",
     "exvi": "Anh ấy làm đầu bếp ở một nhà hàng.",
     "g": "“work as + nghề” = làm nghề. “in a restaurant” = ở nhà hàng. Chủ ngữ He số ít nên works."
    },
    {
     "id": "12.v7",
     "k": "word",
     "w": "freelancer / self-employed",
     "vi": "người làm tự do / tự kinh doanh",
     "ipa": "/ˈfriːlɑːnsər/ · /selfɪmˈplɔɪd/",
     "ex": "I'm a freelancer, so I choose my own hours.",
     "exvi": "Tôi làm tự do nên tôi tự chọn giờ làm.",
     "g": "“so” = vì vậy. “my own hours” = giờ làm của riêng tôi. freelancer = a freelancer. self-employed = tự kinh doanh (tính từ)."
    },
    {
     "id": "12.v8",
     "k": "word",
     "w": "full-time / part-time",
     "vi": "toàn thời gian / bán thời gian",
     "ipa": "/fʊltaɪm/ · /pɑːrttaɪm/",
     "ex": "I have a full-time job.",
     "exvi": "Tôi có một công việc toàn thời gian.",
     "g": "“a full-time job”: tính từ ghép + danh từ, không có -s. part-time = bán thời gian."
    },
    {
     "id": "12.v9",
     "k": "word",
     "w": "salary / deadline / meeting",
     "vi": "lương / hạn chót / cuộc họp",
     "ipa": "/ˈsæləri/ · /ˈdedlaɪn/ · /ˈmiːtɪŋ/",
     "ex": "The meeting is at ten. The deadline is Friday.",
     "exvi": "Cuộc họp lúc 10 giờ. Hạn chót là thứ Sáu.",
     "g": "meeting, salary, deadline là danh từ. “deadline” = hạn chót; “The deadline is + ngày”. “at ten” = lúc 10 giờ."
    },
    {
     "id": "12.p0",
     "k": "phrase",
     "w": "What do you do for a living?",
     "vi": "Bạn làm nghề gì?",
     "ipa": "/wɒt duː juː duː fɔːr ə ˈlɪvɪŋ/",
     "g": "“What do you do for a living?” = bạn kiếm sống bằng nghề gì. do là trợ động từ; “for a living” = để kiếm sống."
    },
    {
     "id": "12.p1",
     "k": "phrase",
     "w": "I work for a tech company in Hanoi.",
     "vi": "Tôi làm cho một công ty công nghệ ở Hà Nội.",
     "ipa": "/aɪ wɜːrk fɔːr ə tek ˈkʌmpəni ɪn hæˈnɔɪ/",
     "g": "“work for + công ty” = làm cho. “a tech company in Hanoi” = a + danh từ ghép + in + thành phố."
    },
    {
     "id": "12.p2",
     "k": "phrase",
     "w": "I'm in charge of the marketing team.",
     "vi": "Tôi phụ trách nhóm marketing.",
     "ipa": "/aɪm ɪn tʃɑːrdʒ əv ðə ˈmɑːrkɪtɪŋ tiːm/",
     "g": "“be in charge of + danh từ” = phụ trách. “the marketing team” = marketing đóng vai tính từ, không có -s."
    },
    {
     "id": "12.p3",
     "k": "phrase",
     "w": "I work from home three days a week.",
     "vi": "Tôi làm việc ở nhà ba ngày một tuần.",
     "ipa": "/aɪ wɜːrk frəm həʊm θriː deɪz ə wiːk/",
     "g": "“work from home” = làm việc ở nhà. “three days a week” = ba ngày một tuần, trạng từ tần suất."
    }
   ],
   "fixes": []
  },
  {
   "id": "t14",
   "e": "📚",
   "n": "Học tập & Trường học",
   "g": "📌 Nhóm 2 – Cuộc sống hằng ngày",
   "f": "School-and-Study.html",
   "items": [
    {
     "id": "13.v0",
     "k": "word",
     "w": "primary school / secondary school",
     "vi": "tiểu học / THCS",
     "ipa": "/ˈpraɪmeri skuːl/ · /ˈsekənderi skuːl/",
     "ex": "My sister goes to primary school.",
     "exvi": "Em gái tôi học tiểu học.",
     "g": "“go to + school” không có the khi nói đi học. “primary school” (Anh) = tiểu học; “secondary school” = THCS/THPT."
    },
    {
     "id": "13.v1",
     "k": "word",
     "w": "high school / university",
     "vi": "THPT / đại học",
     "ipa": "/haɪ skuːl/ · /ˌjuːnɪˈvɜːrsɪti/",
     "ex": "I'm in high school. I want to go to university.",
     "exvi": "Tôi đang học cấp ba. Tôi muốn vào đại học.",
     "g": "“in high school” = đang học THPT, không có a/the. “go to university” cũng không có the (Anh)."
    },
    {
     "id": "13.v2",
     "k": "word",
     "w": "subject / major",
     "vi": "môn học / ngành học",
     "ipa": "/ˈsʌbdʒɪkt/ · /ˈmeɪdʒər/",
     "ex": "My favourite subject is math. My major is IT.",
     "exvi": "Môn học yêu thích của tôi là toán. Chuyên ngành của tôi là CNTT.",
     "g": "subject = môn học, major = chuyên ngành đại học. “My major is + ngành”. Hai danh từ khác nhau."
    },
    {
     "id": "13.v3",
     "k": "word",
     "w": "homework / assignment",
     "vi": "bài tập về nhà / bài tập",
     "ipa": "/ˈhoʊmwɜːrk/ · /əˈsaɪnmənt/",
     "ex": "I have a lot of homework today.",
     "exvi": "Hôm nay tôi có rất nhiều bài tập về nhà.",
     "g": "homework không đếm được nên dùng a lot of, không dùng many. “assignment” là bài tập lớn, đếm được."
    },
    {
     "id": "13.v4",
     "k": "word",
     "w": "exam / test / quiz",
     "vi": "kỳ thi / bài kiểm tra / bài quiz",
     "ipa": "/ɪɡˈzæm/ · /test/ · /kwɪz/",
     "ex": "I have an exam tomorrow.",
     "exvi": "Ngày mai tôi có bài thi.",
     "g": "“an exam”: an vì exam bắt đầu nguyên âm. “take an exam” = làm bài thi. test và quiz là bài ngắn hơn."
    },
    {
     "id": "13.v5",
     "k": "word",
     "w": "pass / fail / grade",
     "vi": "đậu / rớt / điểm",
     "ipa": "/pæs/ · /feɪl/ · /ɡreɪd/",
     "ex": "I passed the exam. I got a good grade.",
     "exvi": "Tôi đã đỗ kỳ thi. Tôi được điểm cao.",
     "g": "Quá khứ đơn: passed, got (get → got). “pass” = đậu; “fail” = rớt; “grade” = điểm (Mỹ)."
    },
    {
     "id": "13.v6",
     "k": "word",
     "w": "classmate / professor",
     "vi": "bạn cùng lớp / giáo sư",
     "ipa": "/ˈklɑːsmeɪt/ · /prəˈfesər/",
     "ex": "My classmate is very helpful.",
     "exvi": "Bạn cùng lớp của tôi rất hay giúp đỡ.",
     "g": "“classmate” = bạn cùng lớp. “professor” viết hoa khi đứng trước tên: Professor Smith."
    },
    {
     "id": "13.v7",
     "k": "word",
     "w": "scholarship / tuition fee",
     "vi": "học bổng / học phí",
     "ipa": "/ˈskɒlərʃɪp/ · /tjuːˈɪʃn fiː/",
     "ex": "She got a scholarship to study abroad.",
     "exvi": "Cô ấy được học bổng đi du học.",
     "g": "Quá khứ đơn: got. “scholarship to + V” hoặc “to + nơi”; “study abroad” = du học (abroad là trạng từ). “tuition fee” = học phí."
    },
    {
     "id": "13.p0",
     "k": "phrase",
     "w": "I'm studying computer science at HUST.",
     "vi": "Tôi đang học ngành khoa học máy tính tại BKHN.",
     "ipa": "/aɪm ˈstʌdiɪŋ kəmˈpjuːtər ˈsaɪəns æt eɪtʃ juː es tiː/",
     "g": "Hiện tại tiếp diễn: I'm studying (đang học). “study + ngành”, “at + trường” (at HUST). Tên viết tắt viết hoa."
    },
    {
     "id": "13.p1",
     "k": "phrase",
     "w": "I have a big exam next week. I need to study harder.",
     "vi": "Tuần sau tôi có kỳ thi lớn. Tôi cần học chăm hơn.",
     "ipa": "/aɪ hæv ə bɪɡ ɪɡˈzæm nekst wiːk aɪ niːd tuː ˈstʌdi ˈhɑːrdər/",
     "g": "“a big exam” = a + tính từ + danh từ. “next week” = tuần sau. “need to + V” = cần; “harder” = so sánh hơn của hard."
    },
    {
     "id": "13.p2",
     "k": "phrase",
     "w": "My favourite subject is English because it's useful.",
     "vi": "Môn tôi thích nhất là tiếng Anh vì nó rất hữu ích.",
     "ipa": "/maɪ ˈfeɪvərɪt ˈsʌbdʒɪkt ɪz ˈɪŋɡlɪʃ bɪˈkɒz ɪts ˈjuːsfl/",
     "g": "“because” nối nguyên nhân: My favourite subject is English because it's useful. “it's” = it is."
    }
   ],
   "fixes": []
  },
  {
   "id": "t15",
   "e": "🗓️",
   "n": "Kế hoạch tương lai",
   "g": "📌 Nhóm 2 – Cuộc sống hằng ngày",
   "f": "Plans-for-Tomorrow.html",
   "items": [
    {
     "id": "14.v0",
     "k": "word",
     "w": "plan / intention",
     "vi": "kế hoạch / ý định",
     "ipa": "/plæn/ · /ɪnˈtenʃn/",
     "ex": "I have a plan for tomorrow.",
     "exvi": "Tôi có kế hoạch cho ngày mai.",
     "g": "“have a plan” = có kế hoạch. “plan” và “intention” là danh từ; “intention” trang trọng hơn."
    },
    {
     "id": "14.v1",
     "k": "word",
     "w": "appointment / meeting",
     "vi": "cuộc hẹn / cuộc họp",
     "ipa": "/əˈpɔɪntmənt/ · /ˈmiːtɪŋ/",
     "ex": "I have an appointment at three.",
     "exvi": "Tôi có cuộc hẹn lúc 3 giờ.",
     "g": "“an appointment” (hẹn khám, hẹn gặp); “a meeting” (họp). at three = lúc 3 giờ."
    },
    {
     "id": "14.v2",
     "k": "word",
     "w": "this weekend / next week",
     "vi": "cuối tuần này / tuần sau",
     "ipa": "/ðɪs ˈwiːkend/ · /nekst wiːk/",
     "ex": "I'm free this weekend. Let's meet next week.",
     "exvi": "Cuối tuần này tôi rảnh. Tuần sau mình gặp nhau nhé.",
     "g": "“this / next + thời gian” không dùng giới từ: this weekend, next week. “free” = rảnh, be + tính từ. “Let's + V” = rủ làm cùng."
    },
    {
     "id": "14.v3",
     "k": "word",
     "w": "Are you free…?",
     "vi": "Bạn có rảnh…?",
     "ipa": "/ɑːr juː friː/",
     "g": "“Are you free + thời gian?” = bạn có rảnh không? be + tính từ (free). Dùng khi đang mời."
    },
    {
     "id": "14.p0",
     "k": "phrase",
     "w": "What are you doing tonight?",
     "vi": "Tối nay bạn có kế hoạch gì?",
     "ipa": "/wɒt ɑːr juː ˈduːɪŋ təˈnaɪt/",
     "g": "Hiện tại tiếp diễn cho dự định gần: What are you doing + thời gian? “tonight” = tối nay."
    },
    {
     "id": "14.p1",
     "k": "phrase",
     "w": "I'm meeting my friend for dinner at six.",
     "vi": "Tôi hẹn gặp bạn ăn tối lúc sáu giờ.",
     "ipa": "/aɪm ˈmiːtɪŋ maɪ frend fɔːr ˈdɪnər æt sɪks/",
     "g": "“I'm meeting” = hiện tại tiếp diễn chỉ lịch hẹn. “for dinner” = để ăn tối. “at six” = lúc 6 giờ."
    },
    {
     "id": "14.p2",
     "k": "phrase",
     "w": "We're going to visit my grandparents this Sunday.",
     "vi": "Chủ nhật này chúng tôi đến thăm ông bà.",
     "ipa": "/wɪər ˈɡoʊɪŋ tuː ˈvɪzɪt maɪ ˈɡrændpeərənts ðɪs ˈsʌndeɪ/",
     "g": "“We're going to visit” = be going to + V (dự định). “this Sunday” = Chủ nhật này. “grandparents” số nhiều."
    },
    {
     "id": "14.t0",
     "k": "pattern",
     "w": "be going to + V",
     "vi": "dùng khi: kế hoạch đã quyết định, dự đoán",
     "ipa": "/biː ˈɡoʊɪŋ tuː viː/",
     "ex": "I'm going to study medicine.",
     "exvi": "Tôi sẽ học ngành y.",
     "g": "“be going to + V” = dự định đã quyết định từ trước, hoặc dự đoán có dấu hiệu. I'm going to study = dự định học."
    },
    {
     "id": "14.t1",
     "k": "pattern",
     "w": "will + V",
     "vi": "dùng khi: quyết định ngay lúc nói, hứa",
     "ipa": "/wɪl viː/",
     "ex": "I'll help you with that.",
     "exvi": "Tôi sẽ giúp bạn việc đó.",
     "g": "“will + V” = quyết định ngay lúc nói, lời hứa hoặc đề nghị. I'll = I will. “help you with that” = giúp bạn việc đó."
    },
    {
     "id": "14.t2",
     "k": "pattern",
     "w": "am/is/are + V-ing",
     "vi": "dùng khi: kế hoạch đã sắp xếp cụ thể",
     "ipa": "/æm/ · /ɪz/ · /ɑːr viː ˈɪŋ/",
     "ex": "I'm having lunch with Lan tomorrow.",
     "exvi": "Ngày mai tôi ăn trưa với Lan.",
     "g": "Hiện tại tiếp diễn dùng cho kế hoạch có lịch cụ thể: I'm having lunch with Lan tomorrow. Có thời gian trong tương lai đi kèm."
    }
   ],
   "fixes": []
  },
  {
   "id": "t16",
   "e": "🍜",
   "n": "Đồ ăn & Đồ uống",
   "g": "📌 Nhóm 3 – Ăn uống & Mua sắm",
   "f": "Food-and-Drinks.html",
   "items": [
    {
     "id": "15.v0",
     "k": "word",
     "w": "rice / noodle soup",
     "vi": "cơm / phở, bún",
     "ipa": "/raɪs/ · /ˈnuːdl suːp/",
     "ex": "I eat rice every day. Noodle soup is my favourite.",
     "exvi": "Ngày nào tôi cũng ăn cơm. Phở là món tôi thích nhất.",
     "g": "rice và noodle soup đều không đếm được (noodle soup = món phở/bún). Chủ ngữ số ít nên is. “my favourite” = món yêu thích nhất."
    },
    {
     "id": "15.v1",
     "k": "word",
     "w": "bread / sandwich",
     "vi": "bánh mì / bánh kẹp",
     "ipa": "/bred/ · /ˈsænwɪdʒ/",
     "ex": "I'd like a sandwich, please.",
     "exvi": "Cho tôi một chiếc bánh mì kẹp nhé.",
     "g": "“I'd like + vật” = muốn gọi. a sandwich (a + phụ âm). bread không đếm được: some bread."
    },
    {
     "id": "15.v2",
     "k": "word",
     "w": "chicken / beef / pork",
     "vi": "gà / bò / lợn",
     "ipa": "/ˈtʃɪkɪn/ · /biːf/ · /pɔːrk/",
     "ex": "I don't eat pork, but I like chicken.",
     "exvi": "Tôi không ăn thịt heo, nhưng tôi thích thịt gà.",
     "g": "Thịt dùng không đếm được, không có a. “don't eat” = hiện tại đơn phủ định (I don't + V). “but” = nhưng."
    },
    {
     "id": "15.v3",
     "k": "word",
     "w": "fish / seafood",
     "vi": "cá / hải sản",
     "ipa": "/fɪʃ/ · /ˈsiːfuːd/",
     "ex": "I love fish, but I'm allergic to seafood.",
     "exvi": "Tôi thích cá, nhưng tôi bị dị ứng hải sản.",
     "g": "“be allergic to + danh từ” = dị ứng với. fish và seafood không đếm được ở nghĩa món ăn."
    },
    {
     "id": "15.v4",
     "k": "word",
     "w": "egg / dairy",
     "vi": "trứng / sữa và chế phẩm",
     "ipa": "/eɡ/ · /ˈdeəri/",
     "ex": "I have an egg for breakfast.",
     "exvi": "Bữa sáng tôi ăn một quả trứng.",
     "g": "“an egg” (an + nguyên âm). dairy là nhóm thực phẩm từ sữa, không đếm được."
    },
    {
     "id": "15.v5",
     "k": "word",
     "w": "fruit / vegetables",
     "vi": "trái cây / rau củ",
     "ipa": "/fruːt/ · /ˈvedʒtəblz/",
     "ex": "I eat a lot of fruit and vegetables.",
     "exvi": "Tôi ăn nhiều trái cây và rau.",
     "g": "fruit không đếm được, vegetables đếm được (số nhiều). “a lot of” dùng với cả hai."
    },
    {
     "id": "15.v6",
     "k": "word",
     "w": "snacks / dessert",
     "vi": "đồ ăn vặt / tráng miệng",
     "ipa": "/snæks/ · /dɪˈzɜːrt/",
     "ex": "I like snacks, but I don't eat dessert.",
     "exvi": "Tôi thích đồ ăn vặt, nhưng không ăn tráng miệng.",
     "g": "snacks số nhiều, dessert không đếm được hoặc đếm được tùy ngữ cảnh. “but” nối ý đối lập."
    },
    {
     "id": "15.v7",
     "k": "word",
     "w": "water / coffee / tea",
     "vi": "nước / cà phê / trà",
     "ipa": "/ˈwɔːtər/ · /ˈkɒfi/ · /tiː/",
     "ex": "I drink coffee in the morning.",
     "exvi": "Tôi uống cà phê vào buổi sáng.",
     "g": "Đồ uống như coffee, tea, water không đếm được. “drink” là động từ cho đồ uống (không dùng eat)."
    },
    {
     "id": "15.v8",
     "k": "word",
     "w": "juice / smoothie",
     "vi": "nước ép / sinh tố",
     "ipa": "/dʒuːs/ · /ˈsmuːði/",
     "ex": "I'd like a mango smoothie.",
     "exvi": "Cho tôi một ly sinh tố xoài.",
     "g": "“a smoothie” đếm được khi gọi một ly. “juice” không đếm được: a glass of orange juice."
    },
    {
     "id": "15.v9",
     "k": "word",
     "w": "soft drink / beer",
     "vi": "nước ngọt / bia",
     "ipa": "/ˈsɒft drɪŋk/ · /bɪər/",
     "ex": "I don't drink soft drinks or beer.",
     "exvi": "Tôi không uống nước ngọt hay bia.",
     "g": "“or” dùng trong câu phủ định thay cho and. Câu phủ định hiện tại đơn: don't + V."
    },
    {
     "id": "15.v10",
     "k": "word",
     "w": "sweet / salty / spicy",
     "vi": "ngọt / mặn / cay",
     "ipa": "/swiːt/ · /ˈsɔːlti/ · /ˈspaɪsi/",
     "ex": "The soup is sweet and a bit salty.",
     "exvi": "Món canh ngọt và hơi mặn.",
     "g": "Vị là tính từ đứng sau be. “a bit” + tính từ = hơi. sweet, salty, spicy đều mô tả vị."
    },
    {
     "id": "15.v11",
     "k": "word",
     "w": "sour / bitter",
     "vi": "chua / đắng",
     "ipa": "/ˈsaʊər/ · /ˈbɪtər/",
     "ex": "Lemon is sour. This coffee is bitter.",
     "exvi": "Chanh thì chua. Cà phê này đắng.",
     "g": "Chủ ngữ số ít nên is. “sour” = chua, “bitter” = đắng. Không dùng very với từ cực đoan như delicious."
    },
    {
     "id": "15.v12",
     "k": "word",
     "w": "delicious / tasty",
     "vi": "rất ngon / ngon",
     "ipa": "/dɪˈlɪʃəs/ · /ˈteɪsti/",
     "ex": "The pho here is really delicious.",
     "exvi": "Phở ở đây ngon thật sự.",
     "g": "“really” nhấn mạnh tính từ. “delicious” là tính từ cực đoan nên dùng really/absolutely (không dùng very). “tasty” nhẹ hơn."
    }
   ],
   "fixes": []
  },
  {
   "id": "t17",
   "e": "🥤",
   "n": "Gọi đồ uống",
   "g": "📌 Nhóm 3 – Ăn uống & Mua sắm",
   "f": "drinking.html",
   "items": [
    {
     "id": "16.p0",
     "k": "phrase",
     "w": "I'd like an iced coffee with milk.",
     "vi": "Cho tôi một ly cà phê sữa đá.",
     "ipa": "/aɪd laɪk ən aɪst ˈkɒfi wɪð mɪlk/",
     "g": "“I'd like + vật” = muốn gọi (lịch sự). “an iced coffee”: an vì iced bắt đầu bằng nguyên âm /aɪ/. “with milk” = có sữa."
    },
    {
     "id": "16.p1",
     "k": "phrase",
     "w": "Hot or iced? / Less sugar, please.",
     "vi": "Nóng hay đá? / Ít đường thôi nhé.",
     "ipa": "/hɒt ɔːr aɪst/ · /les ˈʃʊɡər pliːz/",
     "g": "Hai câu hỏi/yêu cầu ngắn. “Hot or iced?” = chọn lựa. “Less sugar, please” = ít đường, please làm lịch sự."
    },
    {
     "id": "16.p2",
     "k": "phrase",
     "w": "No ice, please. / For here or to go?",
     "vi": "Không đá nhé. / Dùng ở đây hay mang đi?",
     "ipa": "/nəʊ aɪs pliːz/ · /fɔːr hɪər ɔːr tuː ɡoʊ/",
     "g": "“No ice, please” = đừng cho đá. “For here or to go?” = dùng tại chỗ hay mang đi? Cụm giới từ thay cho động từ."
    },
    {
     "id": "16.p3",
     "k": "phrase",
     "w": "Would you like something to drink?",
     "vi": "Bạn có muốn uống gì không?",
     "ipa": "/wʊd juː laɪk ˈsʌmθɪŋ tuː drɪŋk/",
     "g": "“Would you like + vật?” = mời lịch sự. “something to drink” = something + to + V (một thứ để uống)."
    },
    {
     "id": "16.p4",
     "k": "phrase",
     "w": "Can I get a refill?",
     "vi": "Cho tôi thêm nước được không?",
     "ipa": "/kæn aɪ ɡet ə ˈriːfɪl/",
     "g": "“Can I get + vật?” = xin cho tôi. “a refill” = lần rót thêm. “get” = có được."
    }
   ],
   "fixes": []
  },
  {
   "id": "t18",
   "e": "🍽️",
   "n": "Nhà hàng & Quán ăn",
   "g": "📌 Nhóm 3 – Ăn uống & Mua sắm",
   "f": "at-a-restaurant.html · restaurant-cafe.html",
   "items": [
    {
     "id": "17.v0",
     "k": "word",
     "w": "menu / order",
     "vi": "thực đơn / gọi món",
     "ipa": "/ˈmenjuː/ · /ˈɔːrdər/",
     "ex": "Could I see the menu? I'd like to order.",
     "exvi": "Cho tôi xem thực đơn được không? Tôi muốn gọi món.",
     "g": "“order” vừa là động từ (gọi món) vừa là danh từ (the order). “menu” = thực đơn."
    },
    {
     "id": "17.v1",
     "k": "word",
     "w": "starter / main course",
     "vi": "khai vị / món chính",
     "ipa": "/ˈstɑːrtər/ · /meɪn kɔːrs/",
     "ex": "I'll have the soup as a starter.",
     "exvi": "Tôi sẽ ăn món súp làm món khai vị.",
     "g": "“as a starter” = như món khai vị. I'll have = I will have, cách gọi món lịch sự."
    },
    {
     "id": "17.v2",
     "k": "word",
     "w": "bill (Anh) / check (Mỹ)",
     "vi": "hoá đơn / hoá đơn",
     "ipa": "/bɪl/ · /tʃek/",
     "ex": "Could we have the bill, please?",
     "exvi": "Cho chúng tôi xin hóa đơn nhé?",
     "g": "bill (Anh) / check (Mỹ). “Could we have + vật” = lịch sự. “the” vì hóa đơn của bàn mình."
    },
    {
     "id": "17.v3",
     "k": "word",
     "w": "reservation / book a table",
     "vi": "sự đặt chỗ / đặt bàn",
     "ipa": "/ˌrezəˈveɪʃn/ · /bʊk ə ˈteɪbl/",
     "ex": "I have a reservation for two.",
     "exvi": "Tôi đã đặt bàn cho hai người.",
     "g": "“make / have a reservation” = đặt chỗ. “for two” = cho hai người. Dùng a vì reservation bắt đầu phụ âm."
    },
    {
     "id": "17.v4",
     "k": "word",
     "w": "waiter / waitress",
     "vi": "phục vụ nam / phục vụ nữ",
     "ipa": "/ˈweɪtər/ · /ˈweɪtrɪs/",
     "ex": "The waiter is very polite.",
     "exvi": "Người phục vụ rất lịch sự.",
     "g": "waiter (nam) / waitress (nữ). The waiter = chủ ngữ số ít nên is. “very polite” = rất lịch sự."
    },
    {
     "id": "17.v5",
     "k": "word",
     "w": "tip",
     "vi": "tiền boa",
     "ipa": "/tɪp/",
     "ex": "Should I leave a tip?",
     "exvi": "Tôi có nên để lại tiền boa không?",
     "g": "“Should I + V?” = tôi có nên không? “leave a tip” = để lại tiền boa. tip đếm được."
    },
    {
     "id": "17.p0",
     "k": "phrase",
     "w": "A table for two, please.",
     "vi": "Cho tôi bàn cho hai người.",
     "ipa": "/eɪ ˈteɪbl fɔːr tuː pliːz/",
     "g": "“A table for two, please” = câu rút gọn khi vào quán (không có động từ). “for + số người”."
    },
    {
     "id": "17.p1",
     "k": "phrase",
     "w": "Could I see the menu, please?",
     "vi": "Cho tôi xem thực đơn được không?",
     "ipa": "/kʊd aɪ siː ðə ˈmenjuː pliːz/",
     "g": "“Could I + V?” = lịch sự hơn Can I. “see the menu” = xem thực đơn. please làm lời nhờ lịch sự."
    },
    {
     "id": "17.p2",
     "k": "phrase",
     "w": "What do you recommend?",
     "vi": "Bạn gợi ý món gì?",
     "ipa": "/wɒt duː juː ˌrekəˈmend/",
     "g": "“What do you recommend?” = hỏi lời gợi ý, do là trợ động từ. Có thể nói What would you recommend? lịch sự hơn."
    },
    {
     "id": "17.p3",
     "k": "phrase",
     "w": "I'd like the fried rice. Not too spicy, please.",
     "vi": "Cho tôi cơm rang. Đừng cay quá nhé.",
     "ipa": "/aɪd laɪk ðə fraɪd raɪs nɒt tuː ˈspaɪsi pliːz/",
     "g": "“I'd like + món” = muốn gọi. “Not too spicy” = không quá cay (not too + tính từ). “the fried rice” = món cơm rang cụ thể."
    },
    {
     "id": "17.p4",
     "k": "phrase",
     "w": "Could we have the bill, please?",
     "vi": "Cho chúng tôi thanh toán.",
     "ipa": "/kʊd wiː hæv ðə bɪl pliːz/",
     "g": "“Could we have + danh từ?” = chúng tôi xin… được không. “the bill” = hóa đơn. Dùng we vì cả nhóm."
    },
    {
     "id": "17.p5",
     "k": "phrase",
     "w": "Are you ready to order? / Enjoy your meal!",
     "vi": "Anh chị gọi món chưa? / Chúc ngon miệng!",
     "ipa": "/ɑːr juː ˈredi tuː ˈɔːrdər/ · /ɪnˈdʒɔɪ jɔːr miːl/",
     "g": "Hai câu của nhân viên: “Are you ready to order?” (be ready to + V). “Enjoy your meal!” là câu mệnh lệnh chúc ngon miệng."
    },
    {
     "id": "17.t0",
     "k": "pattern",
     "w": "I want + món",
     "vi": "mức độ: Thẳng, dễ nghe cộc",
     "ipa": "/aɪ wɒnt/",
     "ex": "I want a coffee.",
     "exvi": "Tôi muốn một ly cà phê.",
     "g": "“I want + món” hơi trực tiếp, nghe cộc. Dùng được với bạn bè, nhưng với nhân viên nên dùng I'd like."
    },
    {
     "id": "17.t1",
     "k": "pattern",
     "w": "Can I have + món?",
     "vi": "mức độ: Thân thiện, phổ biến",
     "ipa": "/kæn aɪ hæv/",
     "ex": "Can I have a coffee?",
     "exvi": "Cho tôi một ly cà phê được không?",
     "g": "“Can I have + món?” = xin cho tôi. Lịch sự vừa phải, hợp với quán bình dân."
    },
    {
     "id": "17.t2",
     "k": "pattern",
     "w": "I'd like + món, please",
     "vi": "mức độ: Lịch sự nhất",
     "ipa": "/aɪd laɪk pliːz/",
     "ex": "I'd like a coffee, please.",
     "exvi": "Cho tôi một ly cà phê nhé.",
     "g": "“I'd like + món, please” = lịch sự nhất. I'd = I would; “please” thêm vào cuối câu."
    }
   ],
   "fixes": []
  },
  {
   "id": "t19",
   "e": "🛍️",
   "n": "Mua sắm",
   "g": "📌 Nhóm 3 – Ăn uống & Mua sắm",
   "f": "Shopping.html",
   "items": [
    {
     "id": "18.v0",
     "k": "word",
     "w": "How much is it?",
     "vi": "Cái này giá bao nhiêu?",
     "ipa": "/haʊ mʌtʃ ɪz ɪt/",
     "ex": "How much is it? It's fifty thousand dong.",
     "exvi": "Cái này bao nhiêu tiền? 50 nghìn đồng.",
     "g": "“How much” + be + chủ ngữ. “it” thay cho món hàng. Với số nhiều dùng How much are they?"
    },
    {
     "id": "18.v1",
     "k": "word",
     "w": "price / cost / discount",
     "vi": "giá / chi phí / giảm giá",
     "ipa": "/praɪs/ · /kɒst/ · /ˈdɪskaʊnt/",
     "ex": "There's a discount on this shirt.",
     "exvi": "Chiếc áo này đang được giảm giá.",
     "g": "“There's” = There is + danh từ số ít. “a discount on + vật” = giảm giá cho. price/cost đều là danh từ đếm được hoặc không."
    },
    {
     "id": "18.v2",
     "k": "word",
     "w": "size: S / M / L / XL",
     "vi": "cỡ nhỏ / cỡ vừa / cỡ lớn / cỡ rất lớn",
     "ipa": "/saɪz es/ · /em/ · /el/ · /eks el/",
     "ex": "I wear a medium. Do you have this in a large?",
     "exvi": "Tôi mặc cỡ M. Cái này có cỡ L không?",
     "g": "Cỡ viết tắt: S, M, L, XL (small, medium, large, extra large). “in + cỡ” = ở cỡ nào. “wear a medium” = mặc cỡ M. “size” là danh từ: What size do you wear?"
    },
    {
     "id": "18.v3",
     "k": "word",
     "w": "try on / fitting room",
     "vi": "thử đồ / phòng thử",
     "ipa": "/traɪ ɒn/ · /ˈfɪtɪŋ ruːm/",
     "ex": "Can I try this on? Where's the fitting room?",
     "exvi": "Tôi mặc thử cái này được không? Phòng thử đồ ở đâu?",
     "g": "“try on” = thử đồ; tân ngữ đứng giữa: try it on. “Where's” = Where is."
    },
    {
     "id": "18.v4",
     "k": "word",
     "w": "too big / too small / too tight",
     "vi": "quá to / quá nhỏ / quá chật",
     "ipa": "/tuː bɪɡ/ · /tuː smɔːl/ · /tuː taɪt/",
     "ex": "It's too big. Do you have a smaller one?",
     "exvi": "Nó to quá. Bạn có cái nhỏ hơn không?",
     "g": "“too + tính từ” = quá. “a smaller one” = so sánh hơn + one (thay shirt). Không dùng very big thay too big khi chê."
    },
    {
     "id": "18.v5",
     "k": "word",
     "w": "cash / card / receipt",
     "vi": "tiền mặt / thẻ / hoá đơn",
     "ipa": "/kæʃ/ · /kɑːrd/ · /rɪˈsiːt/",
     "ex": "I'd like to pay by card. Could I have the receipt?",
     "exvi": "Tôi muốn trả bằng thẻ. Cho tôi xin hóa đơn được không?",
     "g": "“pay by + phương thức” = trả bằng. cash/card không có a. “the receipt” = hóa đơn cụ thể."
    },
    {
     "id": "18.v6",
     "k": "word",
     "w": "refund / exchange",
     "vi": "hoàn tiền / đổi hàng",
     "ipa": "/ˈriːfʌnd/ · /ɪksˈtʃeɪndʒ/",
     "ex": "I'd like a refund. Can I exchange this?",
     "exvi": "Tôi muốn được hoàn tiền. Tôi đổi cái này được không?",
     "g": "“a refund” = a + danh từ. “exchange” là động từ ở đây (đổi hàng). “this” = vật đang cầm."
    },
    {
     "id": "18.v7",
     "k": "word",
     "w": "I'll take it. / I'm just looking.",
     "vi": "Tôi lấy cái này. / Tôi chỉ xem thôi.",
     "ipa": "/aɪl teɪk ɪt/ · /aɪm dʒʌst ˈlʊkɪŋ/",
     "g": "Hai câu cố định. “I'll take it” = I will take it, quyết định mua. “I'm just looking” = I am + just + V-ing, từ chối nhân viên chào hàng khéo."
    },
    {
     "id": "18.p0",
     "k": "phrase",
     "w": "Can I try this on? Do you have this in a size M?",
     "vi": "Thử cái này được không? Có size M không?",
     "ipa": "/kæn aɪ traɪ ðɪs ɑːn duː juː hæv ðɪs ɪn ə saɪz em/",
     "g": "Hai câu hỏi nối tiếp. “Can I + V?” = xin phép; “try this on”. “Do you have + vật + in + cỡ?”: in a size M."
    },
    {
     "id": "18.p1",
     "k": "phrase",
     "w": "It's a bit too tight. Do you have a bigger one?",
     "vi": "Hơi chật. Bạn có cái to hơn không?",
     "ipa": "/ɪts ə bɪt tuː taɪt duː juː hæv ə ˈbɪɡər wʌn/",
     "g": "“a bit too tight” = hơi chật. “a bigger one” = so sánh hơn + one; big → bigger (gấp đôi g)."
    },
    {
     "id": "18.p2",
     "k": "phrase",
     "w": "Can you give me a discount? How about 150,000?",
     "vi": "Bớt cho tôi chút không? 150 nghìn được không?",
     "ipa": "/kæn juː ɡɪv miː ə ˈdɪskaʊnt haʊ əˈbaʊt wʌn ˈhʌndrəd ənd ˈfɪfti ˈθaʊznd/",
     "g": "“Can you give me a discount?” = give + người + vật. “How about + số tiền?” = đề nghị giá (150,000). Cấu trúc thương lượng."
    },
    {
     "id": "18.p3",
     "k": "phrase",
     "w": "Can I pay by card? Could I have the receipt?",
     "vi": "Trả bằng thẻ được không? Cho tôi xin hoá đơn.",
     "ipa": "/kæn aɪ peɪ baɪ kɑːrd kʊd aɪ hæv ðə rɪˈsiːt/",
     "g": "“pay by card” = trả bằng thẻ. “Could I have the receipt?” = xin hóa đơn; hai câu hỏi liên tiếp."
    }
   ],
   "fixes": []
  },
  {
   "id": "t20",
   "e": "🧭",
   "n": "Hỏi đường & Hỏi giờ",
   "g": "📌 Nhóm 4 – Đi lại & Hỗ trợ",
   "f": "ask-for-directions.html · Asking-for-Directions-v2.html",
   "items": [
    {
     "id": "19.v0",
     "k": "word",
     "w": "go straight / turn left / turn right",
     "vi": "đi thẳng / rẽ trái / rẽ phải",
     "ipa": "/ɡoʊ streɪt/ · /tɜːrn left/ · /tɜːrn raɪt/",
     "ex": "Go straight and turn left at the corner.",
     "exvi": "Đi thẳng rồi rẽ trái ở góc đường.",
     "g": "Câu mệnh lệnh: Go straight (đi thẳng), Turn left. “at the corner” = ở góc đường. Hai động từ nối bằng and."
    },
    {
     "id": "19.v1",
     "k": "word",
     "w": "cross the street",
     "vi": "sang đường",
     "ipa": "/krɒs ðə striːt/",
     "ex": "Cross the street at the traffic light.",
     "exvi": "Qua đường ở chỗ đèn giao thông.",
     "g": "Câu mệnh lệnh: Cross + the street. “at the traffic light” = tại đèn giao thông, at + điểm."
    },
    {
     "id": "19.v2",
     "k": "word",
     "w": "on the left / on the right",
     "vi": "bên trái / bên phải",
     "ipa": "/ɑːn ðə left/ · /ɑːn ðə raɪt/",
     "ex": "The bank is on the left.",
     "exvi": "Ngân hàng ở bên trái.",
     "g": "“on the left / on the right” = ở bên trái / phải, luôn có the. “The bank is” số ít."
    },
    {
     "id": "19.v3",
     "k": "word",
     "w": "next to / opposite / between",
     "vi": "bên cạnh / đối diện / giữa",
     "ipa": "/nekst tuː/ · /ˈɒpəzɪt/ · /bɪˈtwiːn/",
     "ex": "The café is next to the bank, opposite the park.",
     "exvi": "Quán cà phê ở cạnh ngân hàng, đối diện công viên.",
     "g": "Giới từ vị trí đứng trước danh từ. “between + A and B”: between the bank and the post office."
    },
    {
     "id": "19.v4",
     "k": "word",
     "w": "traffic light / corner / junction",
     "vi": "đèn giao thông / góc đường / ngã tư",
     "ipa": "/ˈtræfɪk laɪt/ · /ˈkɔːrnər/ · /ˈdʒʌŋkʃn/",
     "ex": "Turn left at the traffic light.",
     "exvi": "Rẽ trái ở đèn giao thông.",
     "g": "“at + điểm” (at the traffic light, at the corner, at the junction). junction = ngã tư, ngã ba."
    },
    {
     "id": "19.v5",
     "k": "word",
     "w": "five minutes on foot / five minutes by car",
     "vi": "5 phút đi bộ / 5 phút đi xe",
     "ipa": "/faɪv ˈmɪnɪts ɑːn fʊt/ · /faɪv ˈmɪnɪts baɪ kɑːr/",
     "ex": "It's five minutes on foot.",
     "exvi": "Đi bộ mất năm phút.",
     "g": "“on foot” = đi bộ, “by car” = bằng ô tô. Thời gian: số + minutes (số nhiều)."
    },
    {
     "id": "19.p0",
     "k": "phrase",
     "w": "Excuse me, how do I get to the station?",
     "vi": "Xin lỗi, tôi đến ga như thế nào?",
     "ipa": "/ɪkˈskjuːz miː haʊ duː aɪ ɡet tuː ðə ˈsteɪʃn/",
     "g": "“Excuse me” để gây chú ý. “How do I get to + nơi?” = làm sao tôi đến. do là trợ động từ, get to = đến."
    },
    {
     "id": "19.p1",
     "k": "phrase",
     "w": "Go straight and turn left at the traffic light.",
     "vi": "Đi thẳng rồi rẽ trái ở đèn đỏ.",
     "ipa": "/ɡoʊ streɪt ənd tɜːrn left æt ðə ˈtræfɪk laɪt/",
     "g": "Câu mệnh lệnh nối bằng and. “at the traffic light” = tại đèn giao thông. “turn left” = rẽ trái."
    },
    {
     "id": "19.p2",
     "k": "phrase",
     "w": "It's on the right, next to the café.",
     "vi": "Bên tay phải, cạnh quán cà phê.",
     "ipa": "/ɪts ɑːn ðə raɪt nekst tuː ðə ˈkæfeɪ/",
     "g": "“It's on the right” = It is + giới từ + danh từ. “next to the café” = bên cạnh quán cà phê."
    },
    {
     "id": "19.p3",
     "k": "phrase",
     "w": "Could you repeat that more slowly, please?",
     "vi": "Bạn nhắc lại chậm hơn được không?",
     "ipa": "/kʊd juː rɪˈpiːt ðæt mɔːr ˈsloʊli pliːz/",
     "g": "“Could you + V?” = nhờ lịch sự. “more slowly” = so sánh hơn của trạng từ slowly. “repeat that” = nhắc lại điều đó."
    }
   ],
   "fixes": []
  },
  {
   "id": "t21",
   "e": "🆘",
   "n": "Nhờ giúp đỡ",
   "g": "📌 Nhóm 4 – Đi lại & Hỗ trợ",
   "f": "Asking-for-Help.html · english-communication-toolkit.html",
   "items": [
    {
     "id": "20.p0",
     "k": "phrase",
     "w": "Could you help me, please?",
     "vi": "Bạn có thể giúp tôi không?",
     "ipa": "/kʊd juː help miː pliːz/",
     "g": "“Could you + V, please?” = nhờ lịch sự. “help me”: me là tân ngữ. Dùng Could thay Can khi muốn nhẹ nhàng hơn."
    },
    {
     "id": "20.p1",
     "k": "phrase",
     "w": "Could you say that again / more slowly?",
     "vi": "Bạn nói lại / chậm hơn được không?",
     "ipa": "/kʊd juː seɪ ðæt əˈɡen/ · /mɔːr ˈsloʊli/",
     "g": "“say that again” = nói lại điều đó; “more slowly” = nói chậm hơn (so sánh hơn của trạng từ). Dấu / cho hai cách nhờ."
    },
    {
     "id": "20.p2",
     "k": "phrase",
     "w": "What does \"___\" mean?",
     "vi": "\"___\" có nghĩa là gì?",
     "ipa": "/wɒt dʌz miːn/",
     "g": "“What does + từ + mean?” = từ đó nghĩa là gì. does vì chủ ngữ số ít; mean ở dạng nguyên mẫu (không -s)."
    },
    {
     "id": "20.p3",
     "k": "phrase",
     "w": "How do you say \"___\" in English?",
     "vi": "\"___\" tiếng Anh nói thế nào?",
     "ipa": "/haʊ duː juː seɪ ɪn ˈɪŋɡlɪʃ/",
     "g": "“How do you say + từ + in English?” = nói từ đó bằng tiếng Anh thế nào. do là trợ động từ; không nói “How to say”."
    },
    {
     "id": "20.p4",
     "k": "phrase",
     "w": "Can you write it down?",
     "vi": "Bạn viết ra giúp tôi được không?",
     "ipa": "/kæn juː raɪt ɪt daʊn/",
     "g": "“Can you + V?” = nhờ vả. “write it down” = viết nó ra; it đứng giữa write và down."
    },
    {
     "id": "20.p5",
     "k": "phrase",
     "w": "I don't understand. / I'm not sure.",
     "vi": "Tôi không hiểu. / Tôi không chắc.",
     "ipa": "/aɪ dəʊnt ˌʌndəˈstænd/ · /aɪm nɒt ʃʊər/",
     "g": "“I don't understand” = hiện tại đơn phủ định (don't + V). “I'm not sure” = I am not + tính từ. Hai cách báo mình chưa hiểu."
    },
    {
     "id": "20.p6",
     "k": "phrase",
     "w": "Is there a problem? / Is everything okay?",
     "vi": "Có vấn đề gì không? / Mọi thứ ổn chứ?",
     "ipa": "/ɪz ðeər ə ˈprɒbləm/ · /ɪz ˈevriθɪŋ əʊˈkeɪ/",
     "g": "Câu hỏi với be: Is there a problem? (There is + danh từ). “Is everything okay?” = đảo be lên trước. Hỏi thăm lịch sự."
    }
   ],
   "fixes": []
  },
  {
   "id": "t22",
   "e": "🩺",
   "n": "Sức khoẻ & Đi khám bác sĩ",
   "g": "📌 Nhóm 4 – Đi lại & Hỗ trợ",
   "f": "Health-and-Doctor.html",
   "items": [
    {
     "id": "21.v0",
     "k": "word",
     "w": "head / eye / ear",
     "vi": "đầu / mắt / tai",
     "ipa": "/hed/ · /aɪ/ · /ɪər/",
     "ex": "My head hurts. My eyes are red.",
     "exvi": "Tôi đau đầu. Mắt tôi bị đỏ.",
     "g": "“head / eye / ear” là danh từ đếm được; eyes và ears thường số nhiều vì có hai. hurt = đau, không chia -s ở câu hỏi."
    },
    {
     "id": "21.v1",
     "k": "word",
     "w": "nose / mouth / throat",
     "vi": "mũi / miệng / họng",
     "ipa": "/noʊz/ · /maʊθ/ · /θroʊt/",
     "ex": "I have a sore throat.",
     "exvi": "Tôi bị đau họng.",
     "g": "“a sore throat” = đau họng, a + tính từ + danh từ. nose, mouth, throat đều là danh từ có the/my."
    },
    {
     "id": "21.v2",
     "k": "word",
     "w": "tooth → teeth",
     "vi": "răng (bất quy tắc)",
     "ipa": "/tuːθ/ → /tiːθ/",
     "ex": "I need to see a dentist. My tooth hurts.",
     "exvi": "Tôi cần đi khám nha sĩ. Tôi bị đau răng.",
     "g": "tooth → teeth (số nhiều bất quy tắc). “My tooth hurts” vì chủ ngữ số ít. “see a dentist” = đi khám nha sĩ."
    },
    {
     "id": "21.v3",
     "k": "word",
     "w": "shoulder / chest / back",
     "vi": "vai / ngực / lưng",
     "ipa": "/ˈʃoʊldər/ · /tʃest/ · /bæk/",
     "ex": "My back hurts. I have a pain in my shoulder.",
     "exvi": "Tôi đau lưng. Vai tôi bị đau.",
     "g": "“have a pain in + bộ phận” = bị đau ở. “my back” = tính từ sở hữu + bộ phận cơ thể. chest = ngực."
    },
    {
     "id": "21.v4",
     "k": "word",
     "w": "stomach / arm / leg",
     "vi": "bụng / tay / chân",
     "ipa": "/ˈstʌmək/ · /ɑːrm/ · /leɡ/",
     "ex": "My stomach hurts. My leg is sore.",
     "exvi": "Tôi đau bụng. Chân tôi bị đau nhức.",
     "g": "Chủ ngữ số ít nên hurts / is. sore = đau nhức (tính từ). “arm” = cánh tay."
    },
    {
     "id": "21.v5",
     "k": "word",
     "w": "knee / ankle / foot → feet",
     "vi": "đầu gối / mắt cá / bàn chân",
     "ipa": "/niː/ · /ˈæŋkl/ · /fʊt/ → /fiːt/",
     "ex": "My knee hurts when I walk.",
     "exvi": "Đầu gối tôi đau khi đi bộ.",
     "g": "“when + mệnh đề” = khi. foot → feet (số nhiều bất quy tắc). ankle = mắt cá."
    },
    {
     "id": "21.v6",
     "k": "word",
     "w": "a headache / stomachache",
     "vi": "đau đầu / đau bụng",
     "ipa": "/ə ˈhedeɪk/ · /ˈstʌməkeɪk/",
     "ex": "I have a headache.",
     "exvi": "Tôi bị đau đầu.",
     "g": "“have + bệnh” = bị bệnh: have a headache, have a stomachache. Dùng a. Không nói “I am headache”."
    },
    {
     "id": "21.v7",
     "k": "word",
     "w": "a sore throat / backache",
     "vi": "đau họng / đau lưng",
     "ipa": "/ə sɔːr θroʊt/ · /ˈbækeɪk/",
     "ex": "I have a sore throat and a backache.",
     "exvi": "Tôi bị đau họng và đau lưng.",
     "g": "Hai danh từ nối bằng and, mỗi danh từ có a riêng. “sore throat” = tính từ + danh từ."
    },
    {
     "id": "21.v8",
     "k": "word",
     "w": "a cold / the flu",
     "vi": "cảm lạnh / cúm",
     "ipa": "/ə koʊld/ · /ðə fluː/",
     "ex": "I have a cold. My mom has the flu.",
     "exvi": "Tôi bị cảm. Mẹ tôi bị cúm.",
     "g": "“a cold” (a), nhưng “the flu” (the). “has” vì chủ ngữ My mom số ít."
    },
    {
     "id": "21.v9",
     "k": "word",
     "w": "a fever / a cough",
     "vi": "sốt / ho",
     "ipa": "/ə ˈfiːvər/ · /ə kɒf/",
     "ex": "I have a fever and a cough.",
     "exvi": "Tôi bị sốt và ho.",
     "g": "“a fever” và “a cough” đều đếm được với a. “have + triệu chứng”."
    },
    {
     "id": "21.v10",
     "k": "word",
     "w": "a runny nose / diarrhea",
     "vi": "sổ mũi / tiêu chảy",
     "ipa": "/ə ˈrʌni noʊz/ · /ˌdaɪəˈriːə/",
     "ex": "I have a runny nose and diarrhea.",
     "exvi": "Tôi bị sổ mũi và tiêu chảy.",
     "g": "“runny nose”: runny là tính từ (run + n + y). diarrhea không đếm được nên không có a. “and” nối hai triệu chứng."
    },
    {
     "id": "21.v11",
     "k": "word",
     "w": "feel dizzy / nauseous",
     "vi": "chóng mặt / buồn nôn",
     "ipa": "/fiːl ˈdɪzi/ · /ˈnɔːziəs/",
     "ex": "I feel dizzy and nauseous.",
     "exvi": "Tôi thấy chóng mặt và buồn nôn.",
     "g": "feel + tính từ. dizzy, nauseous là tính từ nên không dùng I feel a dizzy. “and” nối hai tính từ."
    },
    {
     "id": "21.p0",
     "k": "phrase",
     "w": "I have a sore throat and a fever.",
     "vi": "Tôi bị đau họng và sốt.",
     "ipa": "/aɪ hæv ə sɔːr θroʊt ənd ə ˈfiːvər/",
     "g": "“I have + a + triệu chứng + and + a + triệu chứng.” Hai danh từ riêng nên mỗi danh từ có a (a sore throat and a fever)."
    },
    {
     "id": "21.p1",
     "k": "phrase",
     "w": "I've had a cough for two days / since Monday.",
     "vi": "Tôi bị ho hai ngày rồi / từ thứ Hai.",
     "ipa": "/aɪv hæd ə kɒf fɔːr tuː deɪz/ · /sɪns ˈmʌndeɪ/",
     "g": "Hiện tại hoàn thành: I've had = I have had. “for + khoảng thời gian” (for two days), “since + mốc” (since Monday). Dấu / là chọn một."
    },
    {
     "id": "21.p2",
     "k": "phrase",
     "w": "My knee hurts. / It hurts when I swallow.",
     "vi": "Đầu gối tôi đau. / Nuốt thì đau.",
     "ipa": "/maɪ niː hɜːrts/ · /ɪt hɜːrts wen aɪ ˈswɒləʊ/",
     "g": "“My knee hurts” = chủ ngữ số ít nên hurts có -s. “when + mệnh đề” = khi: It hurts when I swallow. It chỉ việc đau."
    },
    {
     "id": "21.p3",
     "k": "phrase",
     "w": "You should get some rest and drink lots of water.",
     "vi": "Bạn nên nghỉ ngơi và uống nhiều nước.",
     "ipa": "/juː ʃʊd ɡet sʌm rest ənd drɪŋk lɒts əv ˈwɔːtər/",
     "g": "“should + V” = nên. “get some rest” = nghỉ ngơi (rest không đếm được). “lots of water” = nhiều nước, water không đếm được."
    },
    {
     "id": "21.p4",
     "k": "phrase",
     "w": "I'm allergic to penicillin.",
     "vi": "Tôi bị dị ứng với penicillin.",
     "ipa": "/aɪm əˈlɜːrdʒɪk tuː ˌpenɪˈsɪlɪn/",
     "g": "“I'm allergic to + danh từ” = dị ứng với. Giới từ to cố định. penicillin không đếm được, không có a."
    }
   ],
   "fixes": []
  },
  {
   "id": "t23",
   "e": "🚌",
   "n": "Phương tiện đi lại",
   "g": "📌 Nhóm 4 – Đi lại & Hỗ trợ",
   "f": "Transportation.html",
   "items": [
    {
     "id": "22.v0",
     "k": "word",
     "w": "bus / train / metro",
     "vi": "xe buýt / tàu / tàu điện",
     "ipa": "/bʌs/ · /treɪn/ · /ˈmetroʊ/",
     "ex": "I go to work by bus.",
     "exvi": "Tôi đi làm bằng xe buýt.",
     "g": "“by + phương tiện” không có a/the: by bus, by train, by metro. metro = tàu điện ngầm."
    },
    {
     "id": "22.v1",
     "k": "word",
     "w": "taxi / motorbike / bicycle",
     "vi": "taxi / xe máy / xe đạp",
     "ipa": "/ˈtæksi/ · /ˈmoʊtərbaɪk/ · /ˈbaɪsɪkl/",
     "ex": "I go to school by motorbike.",
     "exvi": "Tôi đi học bằng xe máy.",
     "g": "“by motorbike” = bằng xe máy. “take a taxi” = đi taxi (take + a + phương tiện). Không nói “by a taxi”."
    },
    {
     "id": "22.v2",
     "k": "word",
     "w": "get on / get off",
     "vi": "lên xe buýt, tàu / xuống xe buýt, tàu",
     "ipa": "/ɡet ɒn/ · /ɡet ɒf/",
     "ex": "Get on the bus at the next stop. Get off at the station.",
     "exvi": "Lên xe buýt ở trạm tới. Xuống xe ở nhà ga.",
     "g": "“get on / off” dùng cho xe lớn (buýt, tàu, máy bay). Câu mệnh lệnh: Get on + the bus. “at + điểm dừng”."
    },
    {
     "id": "22.v3",
     "k": "word",
     "w": "get in / get out of",
     "vi": "lên taxi, ô tô / ra khỏi taxi, ô tô",
     "ipa": "/ɡet ɪn/ · /ɡet aʊt əv/",
     "ex": "Get in the taxi. Get out of the car.",
     "exvi": "Lên taxi đi. Xuống xe đi.",
     "g": "“get in / out of” dùng cho xe nhỏ (taxi, ô tô). Sau get out of luôn có of + danh từ."
    },
    {
     "id": "22.v4",
     "k": "word",
     "w": "single ticket / return ticket",
     "vi": "vé một chiều / vé khứ hồi",
     "ipa": "/ˈsɪŋɡl ˈtɪkɪt/ · /rɪˈtɜːrn ˈtɪkɪt/",
     "ex": "One return ticket, please.",
     "exvi": "Cho một vé khứ hồi nhé.",
     "g": "“a single ticket” = vé một chiều (Anh), “a return ticket” = vé khứ hồi. “One … please” khi mua vé."
    },
    {
     "id": "22.v5",
     "k": "word",
     "w": "platform / bus stop / station",
     "vi": "sân ga / trạm xe buýt / nhà ga",
     "ipa": "/ˈplætfɔːrm/ · /bʌs stɑːp/ · /ˈsteɪʃn/",
     "ex": "The train leaves from platform three.",
     "exvi": "Tàu khởi hành từ sân ga số 3.",
     "g": "“from platform + số” = từ sân ga số. Số đứng sau danh từ, không có the. “leave from” = khởi hành từ."
    },
    {
     "id": "22.v6",
     "k": "word",
     "w": "fare / timetable",
     "vi": "giá vé / lịch chạy",
     "ipa": "/feər/ · /ˈtaɪmteɪbl/",
     "ex": "What's the fare? Where's the timetable?",
     "exvi": "Giá vé bao nhiêu? Bảng giờ chạy ở đâu?",
     "g": "“fare” = giá vé phương tiện; “timetable” = lịch chạy. What's = What is; Where's = Where is."
    },
    {
     "id": "22.v7",
     "k": "word",
     "w": "traffic jam / delayed",
     "vi": "kẹt xe / bị trễ",
     "ipa": "/ˈtræfɪk dʒæm/ · /dɪˈleɪd/",
     "ex": "I'm stuck in a traffic jam. My flight is delayed.",
     "exvi": "Tôi đang bị kẹt xe. Chuyến bay của tôi bị hoãn.",
     "g": "“be stuck in + danh từ” = kẹt trong. “a traffic jam” = a + danh từ ghép. “delayed” = V3 dùng như tính từ."
    },
    {
     "id": "22.v8",
     "k": "word",
     "w": "How long does it take?",
     "vi": "Mất bao lâu?",
     "ipa": "/haʊ lɒŋ dʌz ɪt teɪk/",
     "ex": "How long does it take to get to the airport?",
     "exvi": "Đi đến sân bay mất bao lâu?",
     "g": "“How long does it take (to + V)?” = mất bao lâu để làm gì. “it” là chủ ngữ giả; take không -s sau does."
    },
    {
     "id": "22.v9",
     "k": "word",
     "w": "How far is it?",
     "vi": "Cách bao xa?",
     "ipa": "/haʊ fɑːr ɪz ɪt/",
     "ex": "How far is it from here to the station?",
     "exvi": "Từ đây đến nhà ga bao xa?",
     "g": "“How far + be + it?” = cách bao xa. “from here to + nơi” = từ đây đến. Trả lời: It's two kilometers."
    },
    {
     "id": "22.p0",
     "k": "phrase",
     "w": "Which bus goes to the Old Quarter?",
     "vi": "Xe buýt nào đi Phố Cổ?",
     "ipa": "/wɪtʃ bʌs ɡəʊz tuː ðə əʊld ˈkwɔːrtər/",
     "g": "“Which bus goes to + nơi?” = xe buýt nào đi đến. Which + danh từ + động từ; goes có -s vì bus số ít."
    },
    {
     "id": "22.p1",
     "k": "phrase",
     "w": "It takes me thirty minutes to get to work by motorbike.",
     "vi": "Đi xe máy mất 30 phút để đến công ty.",
     "ipa": "/ɪt teɪks miː ˈθɜːrti ˈmɪnɪts tuː ɡet tuː wɜːrk baɪ ˈmoʊtərbaɪk/",
     "g": "“It takes me thirty minutes to + V” = tôi mất 30 phút để làm gì. takes có -s (chủ ngữ It). “by motorbike” = bằng xe máy."
    },
    {
     "id": "22.p2",
     "k": "phrase",
     "w": "I'm stuck in a traffic jam. I'll be late.",
     "vi": "Tôi đang bị kẹt xe. Tôi sẽ trễ.",
     "ipa": "/aɪm stʌk ɪn ə ˈtræfɪk dʒæm aɪl biː leɪt/",
     "g": "“I'm stuck in a traffic jam” = hiện tại với tính từ stuck. “I'll be late” = I will be late (dự đoán). Hai câu ngắn."
    },
    {
     "id": "22.p3",
     "k": "phrase",
     "w": "To the airport, please. I'm in a bit of a hurry.",
     "vi": "Ra sân bay giúp tôi. Tôi hơi vội.",
     "ipa": "/tuː ðə ˈeəpɔːrt pliːz aɪm ɪn ə bɪt əv ə ˈhʌri/",
     "g": "“To the airport, please” = câu rút gọn khi lên taxi. “in a bit of a hurry” = hơi vội, a bit of + danh từ."
    }
   ],
   "fixes": []
  },
  {
   "id": "t24",
   "e": "✈️",
   "n": "Du lịch & Khách sạn",
   "g": "📌 Nhóm 4 – Đi lại & Hỗ trợ",
   "f": "Travel.html · At-the-Hotel.html",
   "items": [
    {
     "id": "23.v0",
     "k": "word",
     "w": "passport / visa / boarding pass",
     "vi": "hộ chiếu / visa / thẻ lên máy bay",
     "ipa": "/ˈpɑːspɔːrt/ · /ˈviːzə/ · /ˈbɔːrdɪŋ pæs/",
     "ex": "Please show your passport and boarding pass.",
     "exvi": "Vui lòng xuất trình hộ chiếu và thẻ lên máy bay.",
     "g": "Câu mệnh lệnh lịch sự. Danh từ đếm được (passport, visa). “your” = tính từ sở hữu của you."
    },
    {
     "id": "23.v1",
     "k": "word",
     "w": "check in / check out",
     "vi": "nhận phòng / trả phòng",
     "ipa": "/tʃek ɪn/ · /tʃek aʊt/",
     "ex": "I'd like to check in, please.",
     "exvi": "Tôi muốn làm thủ tục nhận phòng.",
     "g": "“check in” (nhận phòng) và “check out” (trả phòng) là cụm động từ; danh từ là check-in / checkout. “I'd like to + V” = muốn làm gì."
    },
    {
     "id": "23.v2",
     "k": "word",
     "w": "single room / double room / twin room",
     "vi": "phòng đơn / phòng đôi / phòng 2 giường",
     "ipa": "/ˈsɪŋɡl ruːm/ · /ˈdʌbl ruːm/ · /twɪn ruːm/",
     "ex": "I'd like a double room for two nights.",
     "exvi": "Tôi muốn một phòng đôi trong hai đêm.",
     "g": "“a double room” = a + danh từ ghép. “for two nights” = for + khoảng thời gian; nights số nhiều."
    },
    {
     "id": "23.v3",
     "k": "word",
     "w": "luggage / suitcase / carry-on",
     "vi": "hành lý / vali / xách tay",
     "ipa": "/ˈlʌɡɪdʒ/ · /ˈsuːtkeɪs/ · /ˈkæriɑːn/",
     "ex": "I have one suitcase and a carry-on.",
     "exvi": "Tôi có một vali ký gửi và một hành lý xách tay.",
     "g": "Hai danh từ đếm được nối bằng and. luggage không đếm được: some luggage, không nói a luggage."
    },
    {
     "id": "23.v4",
     "k": "word",
     "w": "flight / gate / delayed",
     "vi": "chuyến bay / cổng / bị trễ",
     "ipa": "/flaɪt/ · /ɡeɪt/ · /dɪˈleɪd/",
     "ex": "My flight is delayed. Which gate is it?",
     "exvi": "Chuyến bay của tôi bị hoãn. Cổng nào vậy?",
     "g": "“flight” là chuyến bay; “gate” là cổng. “Which gate is it?” = Which + danh từ + be + chủ ngữ. delayed = tính từ."
    },
    {
     "id": "23.v5",
     "k": "word",
     "w": "sightseeing / guided tour",
     "vi": "tham quan / tour có hướng dẫn",
     "ipa": "/ˈsaɪtsiːɪŋ/ · /ˈɡaɪdɪd tʊər/",
     "ex": "We're going sightseeing tomorrow.",
     "exvi": "Ngày mai chúng tôi đi tham quan.",
     "g": "“go sightseeing” = đi tham quan (không có to). “guided tour” = a guided tour, tính từ V3 + danh từ."
    },
    {
     "id": "23.v6",
     "k": "word",
     "w": "entrance fee",
     "vi": "vé vào cửa",
     "ipa": "/ˈentrəns fiː/",
     "ex": "The entrance fee is ten dollars.",
     "exvi": "Phí vào cửa là 10 đô la.",
     "g": "“entrance fee” = danh từ ghép; fee số ít nên is. “ten dollars” = số + danh từ số nhiều."
    },
    {
     "id": "23.v7",
     "k": "word",
     "w": "my wallet was stolen",
     "vi": "ví tôi bị lấy cắp",
     "ipa": "/maɪ ˈwɒlɪt wəz ˈstoʊlən/",
     "g": "Bị động quá khứ: was + stolen (steal → stole → stolen). “my wallet” là chủ ngữ số ít nên was. Dùng khi báo mất đồ."
    },
    {
     "id": "23.p0",
     "k": "phrase",
     "w": "I'd like to check in. I have a reservation under Tran.",
     "vi": "Tôi muốn nhận phòng. Đặt dưới tên Trần.",
     "ipa": "/aɪd laɪk tuː tʃek ɪn aɪ hæv ə ˌrezəˈveɪʃn ˈʌndər tʃæn/",
     "g": "“I'd like to + V” = muốn làm gì. “a reservation under + tên” = đặt chỗ dưới tên. I have = hiện tại đơn."
    },
    {
     "id": "23.p1",
     "k": "phrase",
     "w": "Is breakfast included? What time is checkout?",
     "vi": "Có bao gồm bữa sáng không? Mấy giờ trả phòng?",
     "ipa": "/ɪz ˈbrekfəst ɪnˈkluːdɪd wɒt taɪm ɪz ˈtʃekaʊt/",
     "g": "Hai câu hỏi ngắn. “Is breakfast included?” = bị động hiện tại (be + V3). “What time is checkout?” = What time + be + chủ ngữ."
    },
    {
     "id": "23.p2",
     "k": "phrase",
     "w": "Have you ever been to Japan? Yes, I went last spring.",
     "vi": "Bạn đến Nhật chưa? Rồi, hồi mùa xuân năm ngoái.",
     "ipa": "/hæv juː ˈevər biːn tuː dʒəˈpæn jes aɪ went læst sprɪŋ/",
     "g": "Hiện tại hoàn thành: Have you ever been to + nơi? (ever = từng). Trả lời bằng quá khứ đơn: I went (mốc cụ thể last spring)."
    },
    {
     "id": "23.p3",
     "k": "phrase",
     "w": "My luggage didn't arrive. / Our flight was cancelled.",
     "vi": "Hành lý tôi không đến. / Chuyến bay bị huỷ.",
     "ipa": "/maɪ ˈlʌɡɪdʒ ˈdɪdnt əˈraɪv/ · /ˈaʊər flaɪt wɒz ˈkænsld/",
     "g": "Quá khứ đơn: didn't arrive (didn't + V). “was cancelled” = bị động quá khứ (was + V3). Hai tình huống khác nhau, dấu / là chọn một."
    }
   ],
   "fixes": []
  },
  {
   "id": "t25",
   "e": "📞",
   "n": "Giao tiếp qua điện thoại",
   "g": "📌 Nhóm 4 – Đi lại & Hỗ trợ",
   "f": "conversation-phone.html",
   "items": [
    {
     "id": "24.p0",
     "k": "phrase",
     "w": "Hello, this is Linh. Can I speak to Mr. Brown?",
     "vi": "Chào, tôi là Linh. Cho tôi nói chuyện với ông Brown được không?",
     "ipa": "/həˈloʊ ðɪs ɪz lɪŋ kæn aɪ spiːk tuː ˈmɪstər braʊn/",
     "g": "“this is + tên” = tôi là… (nói qua điện thoại, không nói I am). “Can I speak to + người?” = cho tôi gặp ai. Mr. + họ."
    },
    {
     "id": "24.p1",
     "k": "phrase",
     "w": "Speaking! / One moment, please.",
     "vi": "Chính tôi đây! / Chờ một chút.",
     "ipa": "/ˈspiːkɪŋ/ · /wʌn ˈməʊmənt pliːz/",
     "g": "“Speaking!” = Đây là tôi (rút gọn của This is he/she speaking). “One moment, please” = xin chờ một lát."
    },
    {
     "id": "24.p2",
     "k": "phrase",
     "w": "I'm calling about the meeting tomorrow.",
     "vi": "Tôi gọi về cuộc họp ngày mai.",
     "ipa": "/aɪm ˈkɔːlɪŋ əˈbaʊt ðə ˈmiːtɪŋ təˈmɒrəʊ/",
     "g": "“I'm calling about + danh từ” = tôi gọi về việc. Hiện tại tiếp diễn; “the meeting tomorrow” = cuộc họp ngày mai."
    },
    {
     "id": "24.p3",
     "k": "phrase",
     "w": "Could I leave a message?",
     "vi": "Tôi nhắn lại được không?",
     "ipa": "/kʊd aɪ liːv ə ˈmesɪdʒ/",
     "g": "“Could I + V?” = xin phép lịch sự. “leave a message” = để lại lời nhắn; a + message."
    },
    {
     "id": "24.p4",
     "k": "phrase",
     "w": "I'll call back later. / Sorry, wrong number.",
     "vi": "Tôi sẽ gọi lại sau. / Xin lỗi, nhầm số.",
     "ipa": "/aɪl kɔːl bæk ˈleɪtər/ · /ˈsɒri rɒŋ ˈnʌmbər/",
     "g": "“I'll call back later” = I will call back later (quyết định). “Sorry, wrong number” = xin lỗi, nhầm số."
    },
    {
     "id": "24.p5",
     "k": "phrase",
     "w": "The line is breaking up. / I can't hear you well.",
     "vi": "Sóng bị nhiễu. / Tôi nghe không rõ.",
     "ipa": "/ðə laɪn ɪz ˈbreɪkɪŋ ʌp/ · /aɪ kɑːnt hɪər juː wel/",
     "g": "“The line is breaking up” = hiện tại tiếp diễn (đường truyền đang chập chờn). “I can't hear you well”: can't + V, well = trạng từ."
    }
   ],
   "fixes": []
  },
  {
   "id": "t26",
   "e": "🎨",
   "n": "Sở thích & Thời gian rảnh",
   "g": "📌 Nhóm 5 – Sở thích & Giải trí",
   "f": "Likes-and-Hobbies.html",
   "items": [
    {
     "id": "25.v0",
     "k": "word",
     "w": "reading / drawing / painting",
     "vi": "đọc sách / vẽ phác thảo / vẽ tranh màu",
     "ipa": "/ˈriːdɪŋ/ · /ˈdrɔːɪŋ/ · /ˈpeɪntɪŋ/",
     "ex": "I enjoy reading and drawing.",
     "exvi": "Tôi thích đọc sách và vẽ.",
     "g": "“enjoy + V-ing”, không dùng to + V. Hai V-ing nối bằng and. painting = vẽ tranh màu."
    },
    {
     "id": "25.v1",
     "k": "word",
     "w": "cooking / baking",
     "vi": "nấu ăn / làm bánh",
     "ipa": "/ˈkʊkɪŋ/ · /ˈbeɪkɪŋ/",
     "ex": "I love cooking, and I bake cakes on Sundays.",
     "exvi": "Tôi thích nấu ăn, và tôi nướng bánh vào Chủ nhật.",
     "g": "“love + V-ing”. “bake cakes” = động từ + danh từ số nhiều. “on Sundays” = các ngày Chủ nhật."
    },
    {
     "id": "25.v2",
     "k": "word",
     "w": "taking photos / gardening",
     "vi": "chụp ảnh / làm vườn",
     "ipa": "/ˈteɪkɪŋ ˈfoʊtoʊz/ · /ˈɡɑːrdnɪŋ/",
     "ex": "I like taking photos and gardening.",
     "exvi": "Tôi thích chụp ảnh và làm vườn.",
     "g": "“like + V-ing”. “take photos” = chụp ảnh (photos số nhiều). “gardening” là danh từ V-ing."
    },
    {
     "id": "25.v3",
     "k": "word",
     "w": "playing chess / video games",
     "vi": "chơi cờ / game",
     "ipa": "/ˈpleɪɪŋ tʃes/ · /ˈvɪdioʊ ɡeɪmz/",
     "ex": "I enjoy playing chess and video games.",
     "exvi": "Tôi thích chơi cờ vua và trò chơi điện tử.",
     "g": "play + môn/trò chơi (chess, video games); chess không đếm được, games số nhiều."
    },
    {
     "id": "25.v4",
     "k": "word",
     "w": "go hiking / go camping / go fishing",
     "vi": "đi leo núi / đi cắm trại / đi câu cá",
     "ipa": "/ɡoʊ ˈhaɪkɪŋ/ · /ɡoʊ ˈkæmpɪŋ/ · /ɡoʊ ˈfɪʃɪŋ/",
     "ex": "I go hiking every month.",
     "exvi": "Tháng nào tôi cũng đi leo núi.",
     "g": "“go + V-ing” = đi làm hoạt động ngoài trời. “every month” = mỗi tháng. go hiking, go camping, go fishing."
    },
    {
     "id": "25.v5",
     "k": "word",
     "w": "watching dramas",
     "vi": "xem phim bộ",
     "ipa": "/ˈwɒtʃɪŋ ˈdrɑːməz/",
     "ex": "I like watching dramas in the evening.",
     "exvi": "Tôi thích xem phim truyền hình vào buổi tối.",
     "g": "“like + V-ing”. “dramas” số nhiều vì nói về phim bộ nói chung. “in the evening” = vào buổi tối."
    },
    {
     "id": "25.v6",
     "k": "word",
     "w": "learning languages",
     "vi": "học ngoại ngữ",
     "ipa": "/ˈlɜːrnɪŋ ˈlæŋɡwɪdʒɪz/",
     "ex": "I'm learning languages. I'm learning English now.",
     "exvi": "Tôi đang học ngoại ngữ. Bây giờ tôi đang học tiếng Anh.",
     "g": "Hiện tại tiếp diễn: I'm learning (đang học). “languages” số nhiều vì nhiều ngôn ngữ."
    },
    {
     "id": "25.v7",
     "k": "word",
     "w": "I prefer A to B.",
     "vi": "Tôi thích A hơn B.",
     "ipa": "/aɪ prɪˈfɜːr eɪ tuː biː/",
     "g": "“prefer A to B” = thích A hơn B. A và B cùng dạng (danh từ hoặc V-ing). Ví dụ: I prefer tea to coffee."
    },
    {
     "id": "25.v8",
     "k": "word",
     "w": "I'd rather + V.",
     "vi": "Tôi muốn … hơn.",
     "ipa": "/aɪd ˈrɑːðər viː/",
     "g": "“I'd rather + V” (would rather + V nguyên mẫu, không to) = tôi thích làm… hơn. I'd rather stay home."
    },
    {
     "id": "25.p0",
     "k": "phrase",
     "w": "What do you do in your free time?",
     "vi": "Lúc rảnh bạn làm gì?",
     "ipa": "/wɒt duː juː duː ɪn jɔːr friː taɪm/",
     "g": "“What do you do in your free time?” = do (trợ động từ) + do (động từ chính). “in your free time” = lúc rảnh. Hỏi sở thích."
    },
    {
     "id": "25.p1",
     "k": "phrase",
     "w": "I love taking photos of street food.",
     "vi": "Tôi thích chụp ảnh đồ ăn đường phố.",
     "ipa": "/aɪ lʌv ˈteɪkɪŋ ˈfoʊtoʊz əv striːt fuːd/",
     "g": "“love + V-ing” = rất thích. “taking photos of + danh từ” = chụp ảnh của; “street food” là danh từ không đếm được."
    },
    {
     "id": "25.p2",
     "k": "phrase",
     "w": "I go hiking about once a month.",
     "vi": "Khoảng một tháng tôi đi leo núi một lần.",
     "ipa": "/aɪ ɡoʊ ˈhaɪkɪŋ əˈbaʊt wʌns ə mʌnθ/",
     "g": "“go hiking” = đi leo núi. “about once a month” = khoảng một lần một tháng, trạng từ tần suất cuối câu; about = khoảng."
    },
    {
     "id": "25.p3",
     "k": "phrase",
     "w": "I prefer reading to watching TV.",
     "vi": "Tôi thích đọc sách hơn xem tivi.",
     "ipa": "/aɪ prɪˈfɜːr ˈriːdɪŋ tuː ˈwɒtʃɪŋ tiː viː/",
     "g": "“prefer + V-ing + to + V-ing” = thích làm gì hơn làm gì. “reading to watching TV”: to đi với watching, TV không có the."
    }
   ],
   "fixes": []
  },
  {
   "id": "t27",
   "e": "🎉",
   "n": "Hoạt động cuối tuần",
   "g": "📌 Nhóm 5 – Sở thích & Giải trí",
   "f": "Weekend-Activities.html",
   "items": [
    {
     "id": "26.v0",
     "k": "word",
     "w": "hang out with friends",
     "vi": "đi chơi với bạn bè",
     "ipa": "/hæŋ aʊt wɪð frendz/",
     "ex": "I hang out with friends on Saturdays.",
     "exvi": "Tôi đi chơi với bạn bè vào thứ Bảy.",
     "g": "“hang out with + người” = đi chơi cùng. friends số nhiều khi nói chung. “on Saturdays” = vào các thứ Bảy (thói quen), hiện tại đơn."
    },
    {
     "id": "26.v1",
     "k": "word",
     "w": "go for a walk / go for a drive",
     "vi": "đi dạo / đi lái xe hóng mát",
     "ipa": "/ɡoʊ fɔːr ə wɔːk/ · /ɡoʊ fɔːr ə draɪv/",
     "ex": "We go for a walk after dinner.",
     "exvi": "Chúng tôi đi dạo sau bữa tối.",
     "g": "“go for a walk / drive” = đi dạo, đi hóng mát. “for a” + danh từ. “after dinner” = sau bữa tối (không có the)."
    },
    {
     "id": "26.v2",
     "k": "word",
     "w": "visit family",
     "vi": "đến thăm gia đình",
     "ipa": "/ˈvɪzɪt ˈfæməli/",
     "ex": "I visit family on Sundays.",
     "exvi": "Tôi về thăm gia đình vào Chủ nhật.",
     "g": "“visit + người/nơi” = thăm, không có to hay at. “family” khi nói chung không cần my hay the; có thể nói visit my family khi chỉ gia đình mình. “on Sundays”."
    },
    {
     "id": "26.v3",
     "k": "word",
     "w": "go to the market",
     "vi": "đi chợ",
     "ipa": "/ɡoʊ tə ðə ˈmɑːrkɪt/",
     "ex": "I go to the market on Sunday morning.",
     "exvi": "Tôi đi chợ vào sáng Chủ nhật.",
     "g": "“go to the market” = đi chợ, có the. “on Sunday morning” = vào sáng Chủ nhật."
    },
    {
     "id": "26.v4",
     "k": "word",
     "w": "sleep in / relax",
     "vi": "ngủ nướng / thư giãn",
     "ipa": "/sliːp ɪn/ · /rɪˈlæks/",
     "ex": "I sleep in and relax at home.",
     "exvi": "Tôi ngủ nướng và thư giãn ở nhà.",
     "g": "“sleep in” = ngủ nướng, cụm động từ. Hai động từ nối bằng and, cùng chia (không -s với I)."
    },
    {
     "id": "26.v5",
     "k": "word",
     "w": "What did you do last weekend?",
     "vi": "Cuối tuần qua bạn làm gì?",
     "ipa": "/wɒt dɪd juː duː læst ˈwiːkend/",
     "g": "Quá khứ đơn: What did you do + thời gian quá khứ? did là trợ động từ nên động từ chính ở nguyên mẫu (do). last weekend = cuối tuần trước."
    },
    {
     "id": "26.p0",
     "k": "phrase",
     "w": "What did you do last weekend?",
     "vi": "Cuối tuần qua bạn làm gì?",
     "ipa": "/wɒt dɪd juː duː læst ˈwiːkend/",
     "g": "Quá khứ đơn: What + did + you + do? Dùng last + thời gian, không cần giới từ (last weekend)."
    },
    {
     "id": "26.p1",
     "k": "phrase",
     "w": "I went to the night market with my friends.",
     "vi": "Tôi đi chợ đêm với bạn bè.",
     "ipa": "/aɪ went tuː ðə naɪt ˈmɑːrkɪt wɪð maɪ frendz/",
     "g": "Quá khứ đơn: went (go → went). “to the night market” = đến chợ đêm; “with my friends” = cùng bạn."
    },
    {
     "id": "26.p2",
     "k": "phrase",
     "w": "We stayed up until midnight watching movies.",
     "vi": "Chúng tôi thức đến nửa đêm xem phim.",
     "ipa": "/wiː steɪd ʌp ənˈtɪl ˈmɪdnaɪt ˈwɒtʃɪŋ ˈmuːviz/",
     "g": "Quá khứ đơn: stayed up (stay up = thức). “until midnight” = đến nửa đêm. “watching movies” = V-ing chỉ hành động cùng lúc."
    },
    {
     "id": "26.p3",
     "k": "phrase",
     "w": "I didn't do much. I just slept in and relaxed.",
     "vi": "Tôi không làm gì nhiều. Chỉ ngủ nướng và thư giãn.",
     "ipa": "/aɪ ˈdɪdnt duː mʌtʃ aɪ dʒʌst slept ɪn ənd rɪˈlækst/",
     "g": "Quá khứ đơn phủ định: didn't do. “much” dùng trong phủ định. “just slept in and relaxed” = hai động từ quá khứ nối bằng and (slept: sleep → slept)."
    }
   ],
   "fixes": []
  },
  {
   "id": "t28",
   "e": "💌",
   "n": "Lời mời & Hẹn hò",
   "g": "📌 Nhóm 5 – Sở thích & Giải trí",
   "f": "Invitations.html",
   "items": [
    {
     "id": "27.p0",
     "k": "phrase",
     "w": "Would you like to come to my birthday party?",
     "vi": "Bạn có muốn đến tiệc sinh nhật của mình không?",
     "ipa": "/wʊd juː laɪk tuː kʌm tuː maɪ ˈbɜːrθdeɪ ˈpɑːrti/",
     "g": "“Would you like to + V?” = mời lịch sự. “come to + sự kiện”; “my birthday party” = tính từ sở hữu + danh từ ghép."
    },
    {
     "id": "27.p1",
     "k": "phrase",
     "w": "Are you free this Saturday?",
     "vi": "Thứ Bảy này bạn có rảnh không?",
     "ipa": "/ɑːr juː friː ðɪs ˈsætərdeɪ/",
     "g": "“Are you free + thời gian?” = bạn có rảnh không. be + tính từ (free). “this Saturday” = thứ Bảy này, không có giới từ."
    },
    {
     "id": "27.p2",
     "k": "phrase",
     "w": "Count me in! / I'd love to!",
     "vi": "Cho mình tham gia! / Mình rất muốn!",
     "ipa": "/kaʊnt miː ɪn/ · /aɪd lʌv tuː/",
     "g": "“Count me in!” = tính tôi vào. Câu mệnh lệnh dùng để nhận lời. I'd love to! = I would love to (nhận lời lịch sự)."
    },
    {
     "id": "27.p3",
     "k": "phrase",
     "w": "What time should we meet? / See you there!",
     "vi": "Mấy giờ gặp nhau? / Gặp nhau ở đó nhé!",
     "ipa": "/wɒt taɪm ʃʊd wiː miːt/ · /siː juː ðeər/",
     "g": "“What time should we meet?” = should + V (nên). Đảo trợ động từ trước chủ ngữ. “See you there!” = I'll see you there."
    },
    {
     "id": "27.p4",
     "k": "phrase",
     "w": "Sorry, I already have plans. Maybe next time?",
     "vi": "Xin lỗi, mình có hẹn rồi. Lần khác nhé?",
     "ipa": "/ˈsɒri aɪ ɔːlˈredi hæv plænz ˈmeɪbi nekst taɪm/",
     "g": "“I already have plans” = hiện tại đơn, đã có kế hoạch. already đứng trước động từ chính. “Maybe next time?” = câu hỏi rút gọn."
    },
    {
     "id": "27.p5",
     "k": "phrase",
     "w": "Thanks for the invitation!",
     "vi": "Cảm ơn vì đã mời!",
     "ipa": "/θæŋks fɔːr ðə ˌɪnvɪˈteɪʃn/",
     "g": "“Thanks for + danh từ” = cảm ơn vì. “the invitation” = lời mời cụ thể. Dùng lời cảm ơn thay vì chỉ từ chối."
    }
   ],
   "fixes": []
  },
  {
   "id": "t29",
   "e": "⚽",
   "n": "Thể thao",
   "g": "📌 Nhóm 5 – Sở thích & Giải trí",
   "f": "Sports.html",
   "items": [
    {
     "id": "28.v0",
     "k": "word",
     "w": "football / badminton",
     "vi": "bóng đá / cầu lông",
     "ipa": "/ˈfʊtbɔːl/ · /ˈbædmɪntən/",
     "ex": "I play football and badminton.",
     "exvi": "Tôi chơi bóng đá và cầu lông.",
     "g": "“play + tên môn có bóng/vợt” (không có the, không có a). Hai danh từ nối bằng and."
    },
    {
     "id": "28.v1",
     "k": "word",
     "w": "basketball / volleyball / tennis",
     "vi": "bóng rổ / bóng chuyền / tennis",
     "ipa": "/ˈbɑːskɪtbɔːl/ · /ˈvɒlibɔːl/ · /ˈtenɪs/",
     "ex": "I play basketball on weekends.",
     "exvi": "Tôi chơi bóng rổ vào cuối tuần.",
     "g": "“play basketball” (không có the). “on weekends” = vào các cuối tuần, thói quen."
    },
    {
     "id": "28.v2",
     "k": "word",
     "w": "swimming / running / cycling",
     "vi": "bơi lội / chạy bộ / đạp xe",
     "ipa": "/ˈswɪmɪŋ/ · /ˈrʌnɪŋ/ · /ˈsaɪklɪŋ/",
     "ex": "I go swimming on Sundays.",
     "exvi": "Tôi đi bơi vào Chủ nhật.",
     "g": "“go + V-ing” cho môn thể thao có động tác: go swimming, go running, go cycling. Không dùng play với swimming."
    },
    {
     "id": "28.v3",
     "k": "word",
     "w": "yoga / martial arts / karate",
     "vi": "yoga / võ thuật / karate",
     "ipa": "/ˈjoʊɡə/ · /ˈmɑːrʃl ɑːrts/ · /kəˈrɑːti/",
     "ex": "I do yoga every morning.",
     "exvi": "Tôi tập yoga mỗi sáng.",
     "g": "“do + môn không có bóng/đối kháng” (yoga, karate). “every morning” = mỗi sáng, hiện tại đơn."
    },
    {
     "id": "28.v4",
     "k": "word",
     "w": "win (won) / lose (lost)",
     "vi": "thắng / thua",
     "ipa": "/wɪn/ · /luːz/",
     "ex": "We won the match. They lost.",
     "exvi": "Chúng tôi đã thắng trận. Họ thua.",
     "g": "Quá khứ bất quy tắc: win → won, lose → lost. “win the match” = thắng trận; “lose” không cần tân ngữ."
    },
    {
     "id": "28.v5",
     "k": "word",
     "w": "draw (drew) / beat (beat)",
     "vi": "hoà / đánh bại",
     "ipa": "/drɔː/ · /biːt/",
     "ex": "We beat them. The game was a draw.",
     "exvi": "Chúng tôi thắng họ. Trận đấu hòa.",
     "g": "“beat” (beat → beat → beaten) = đánh bại; “draw” = hòa (draw → drew). beat cần tân ngữ (beat them)."
    },
    {
     "id": "28.v6",
     "k": "word",
     "w": "score / goal / match",
     "vi": "tỉ số / bàn thắng / trận",
     "ipa": "/skɔːr/ · /ɡoʊl/ · /mætʃ/",
     "ex": "The score is two–one. He scored a goal.",
     "exvi": "Tỉ số là 2–1. Anh ấy đã ghi một bàn.",
     "g": "“score” vừa là danh từ (tỉ số) vừa là động từ (ghi bàn). “a goal” = một bàn; “match” = trận đấu."
    },
    {
     "id": "28.v7",
     "k": "word",
     "w": "warm up / stretch / get injured",
     "vi": "khởi động / giãn cơ / bị chấn thương",
     "ipa": "/wɔːrm ʌp/ · /stretʃ/ · /ɡet ˈɪndʒərd/",
     "ex": "I always warm up before I play.",
     "exvi": "Tôi luôn khởi động trước khi chơi.",
     "g": "“warm up” = khởi động. “before + mệnh đề” = trước khi. “get injured” = bị chấn thương (get + V3)."
    },
    {
     "id": "28.v8",
     "k": "word",
     "w": "twice a week / every day",
     "vi": "hai lần một tuần / mỗi ngày",
     "ipa": "/twaɪs ə wiːk/ · /ˈevri deɪ/",
     "ex": "I run twice a week.",
     "exvi": "Tôi chạy bộ hai lần một tuần.",
     "g": "“twice a week” = hai lần một tuần; “every day” = mỗi ngày. Trạng từ tần suất cuối câu."
    },
    {
     "id": "28.p0",
     "k": "phrase",
     "w": "I play badminton twice a week.",
     "vi": "Tôi chơi cầu lông mỗi tuần hai lần.",
     "ipa": "/aɪ pleɪ ˈbædmɪntən twaɪs ə wiːk/",
     "g": "“play + môn”: play badminton (không có the). “twice a week” = hai lần một tuần, trạng từ tần suất, hiện tại đơn."
    },
    {
     "id": "28.p1",
     "k": "phrase",
     "w": "I'm pretty good at swimming.",
     "vi": "Tôi bơi khá giỏi.",
     "ipa": "/aɪm ˈprɪti ɡʊd æt ˈswɪmɪŋ/",
     "g": "“be good at + danh từ/V-ing” = giỏi về. “pretty” ở đây là trạng từ = khá. swimming = V-ing sau giới từ at."
    },
    {
     "id": "28.p2",
     "k": "phrase",
     "w": "Vietnam beat Thailand two–one.",
     "vi": "Việt Nam thắng Thái Lan 2–1.",
     "ipa": "/ˌvjetˈnæm biːt ˈtaɪlænd tuː wʌn/",
     "g": "Quá khứ đơn: beat (beat-beat-beaten, quá khứ không đổi). “two–one” = tỉ số hai–một. Beat + đối thủ."
    },
    {
     "id": "28.p3",
     "k": "phrase",
     "w": "I've been playing for about five years.",
     "vi": "Tôi chơi được khoảng năm năm rồi.",
     "ipa": "/aɪv biːn ˈpleɪɪŋ fɔːr əˈbaʊt faɪv jɪərz/",
     "g": "Hiện tại hoàn thành tiếp diễn: have been + V-ing (đã chơi và vẫn đang chơi). “for + khoảng thời gian” (for five years)."
    },
    {
     "id": "28.t0",
     "k": "pattern",
     "w": "play",
     "vi": "dùng với: môn có bóng, có đối thủ",
     "ipa": "/pleɪ/",
     "ex": "play football, badminton",
     "exvi": "chơi bóng đá, cầu lông",
     "g": "“play” dùng cho môn có bóng, vợt, đối kháng: play football, play badminton. Không dùng the trước tên môn."
    },
    {
     "id": "28.t1",
     "k": "pattern",
     "w": "go",
     "vi": "dùng với: môn kết thúc bằng -ing",
     "ipa": "/ɡoʊ/",
     "ex": "go swimming, go running",
     "exvi": "đi bơi, đi chạy bộ",
     "g": "“go” + V-ing dùng cho hoạt động di chuyển: go swimming, go running. Không có to hay in."
    },
    {
     "id": "28.t2",
     "k": "pattern",
     "w": "do",
     "vi": "dùng với: môn tập cá nhân, không bóng",
     "ipa": "/duː/",
     "ex": "do yoga, do karate",
     "exvi": "tập yoga, tập karate",
     "g": "“do” dùng cho môn không có bóng hoặc võ/ thể dục: do yoga, do karate, do gymnastics."
    }
   ],
   "fixes": []
  },
  {
   "id": "t30",
   "e": "🎬",
   "n": "Phim ảnh",
   "g": "📌 Nhóm 5 – Sở thích & Giải trí",
   "f": "Movies.html",
   "items": [
    {
     "id": "29.v0",
     "k": "word",
     "w": "action / comedy / drama",
     "vi": "hành động / hài / tâm lý",
     "ipa": "/ˈækʃn/ · /ˈkɒmədi/ · /ˈdrɑːmə/",
     "ex": "I like action movies and comedies.",
     "exvi": "Tôi thích phim hành động và phim hài.",
     "g": "“action movies” = danh từ ghép; thể loại đứng trước movies. comedy → comedies (y → ies). drama = phim tâm lý."
    },
    {
     "id": "29.v1",
     "k": "word",
     "w": "horror / romance / thriller",
     "vi": "kinh dị / lãng mạn / giật gân",
     "ipa": "/ˈhɒrər/ · /ˈroʊmæns/ · /ˈθrɪlər/",
     "ex": "I don't like horror movies.",
     "exvi": "Tôi không thích phim kinh dị.",
     "g": "Phủ định hiện tại đơn: don't like. “horror movies” = phim kinh dị. romance/thriller là danh từ chỉ thể loại."
    },
    {
     "id": "29.v2",
     "k": "word",
     "w": "director / actor / actress",
     "vi": "đạo diễn / diễn viên nam / diễn viên nữ",
     "ipa": "/dɪˈrektər/ · /ˈæktər/ · /ˈæktrɪs/",
     "ex": "The director is famous. The actor is my favourite.",
     "exvi": "Đạo diễn rất nổi tiếng. Diễn viên đó là người tôi thích nhất.",
     "g": "Nam: actor; nữ: actress (hiện nay có thể dùng actor cho cả hai). “is famous” = be + tính từ. “my favourite” = yêu thích."
    },
    {
     "id": "29.v3",
     "k": "word",
     "w": "subtitles / dubbed",
     "vi": "phụ đề / lồng tiếng",
     "ipa": "/ˈsʌbtaɪtlz/ · /dʌbd/",
     "ex": "I watch movies with subtitles.",
     "exvi": "Tôi xem phim có phụ đề.",
     "g": "“with + danh từ” = có phụ đề. “dubbed” là V3 dùng như tính từ: a dubbed movie = phim lồng tiếng."
    },
    {
     "id": "29.v4",
     "k": "word",
     "w": "gripping / touching / hilarious",
     "vi": "cuốn hút / cảm động / cực kỳ hài",
     "ipa": "/ˈɡrɪpɪŋ/ · /ˈtʌtʃɪŋ/ · /hɪˈleəriəs/",
     "ex": "The movie was gripping. I was touched.",
     "exvi": "Bộ phim rất cuốn. Tôi đã rất xúc động.",
     "g": "Tính từ -ing tả phim (gripping, touching), -ed tả cảm xúc người (gripped, touched). “hilarious” là tính từ cực đoan."
    },
    {
     "id": "29.v5",
     "k": "word",
     "w": "great acting / spoiler",
     "vi": "diễn xuất tốt / tiết lộ nội dung",
     "ipa": "/ɡreɪt ˈæktɪŋ/ · /ˈspɔɪlər/",
     "ex": "The acting was great. Don't tell me the spoiler!",
     "exvi": "Diễn xuất rất tuyệt. Đừng tiết lộ nội dung cho tôi!",
     "g": "“great acting” = diễn xuất tốt, acting không đếm được. “spoiler” = đếm được; Don't + V là câu mệnh lệnh phủ định."
    },
    {
     "id": "29.p0",
     "k": "phrase",
     "w": "Have you seen the new Marvel movie?",
     "vi": "Bạn xem phim Marvel mới chưa?",
     "ipa": "/hæv juː siːn ðə nuː ˈmɑːrvl ˈmuːvi/",
     "g": "Hiện tại hoàn thành: Have you seen + danh từ? (hỏi trải nghiệm). “the new Marvel movie” = the + tính từ + tên riêng + danh từ."
    },
    {
     "id": "29.p1",
     "k": "phrase",
     "w": "Yes, I saw it last weekend. It was gripping!",
     "vi": "Rồi, mình xem cuối tuần trước. Cuốn lắm!",
     "ipa": "/jes aɪ sɔː ɪt læst ˈwiːkend ɪt wɒz ˈɡrɪpɪŋ/",
     "g": "Quá khứ đơn: saw (see → saw). “last weekend” = mốc quá khứ. “It was gripping!” = be quá khứ + tính từ -ing tả phim."
    },
    {
     "id": "29.p2",
     "k": "phrase",
     "w": "I prefer comedies to horror movies.",
     "vi": "Tôi thích phim hài hơn phim kinh dị.",
     "ipa": "/aɪ prɪˈfɜːr ˈkɒmədiz tuː ˈhɒrər ˈmuːviz/",
     "g": "“prefer A to B” = thích A hơn B. comedies và horror movies đều số nhiều khi nói chung. to (không dùng than)."
    },
    {
     "id": "29.p3",
     "k": "phrase",
     "w": "It's about a girl who travels back in time.",
     "vi": "Phim kể về một cô gái du hành ngược thời gian.",
     "ipa": "/ɪts əˈbaʊt ə ɡɜːrl huː ˈtrævlz bæk ɪn taɪm/",
     "g": "“It's about + danh từ” = nói về. “a girl who travels back in time”: who là đại từ quan hệ, travels có -s vì a girl số ít."
    },
    {
     "id": "29.p4",
     "k": "phrase",
     "w": "The movie was boring. / I was bored.",
     "vi": "Phim nhàm chán. / Tôi thấy chán.",
     "ipa": "/ðə ˈmuːvi wɒz ˈbɔːrɪŋ/ · /aɪ wɒz bɔːrd/",
     "g": "Phân biệt: The movie was boring (-ing tả phim). I was bored (-ed tả cảm xúc của tôi). Dấu / là hai câu."
    }
   ],
   "fixes": []
  },
  {
   "id": "t31",
   "e": "🎵",
   "n": "Âm nhạc",
   "g": "📌 Nhóm 5 – Sở thích & Giải trí",
   "f": "Music.html",
   "items": [
    {
     "id": "30.v0",
     "k": "word",
     "w": "pop / rock / jazz / classical",
     "vi": "nhạc pop / nhạc rock / nhạc jazz / nhạc cổ điển",
     "ipa": "/pɒp/ · /rɒk/ · /dʒæz/ · /ˈklæsɪkl/",
     "ex": "I like pop and rock. My dad likes jazz.",
     "exvi": "Tôi thích nhạc pop và rock. Bố tôi thích nhạc jazz.",
     "g": "Thể loại nhạc không đếm được, không có a. Chủ ngữ My dad số ít nên likes có -s."
    },
    {
     "id": "30.v1",
     "k": "word",
     "w": "K-pop / ballad / EDM",
     "vi": "K-pop / nhạc trữ tình / điện tử",
     "ipa": "/keɪpɒp/ · /ˈbæləd/ · /iː diː em/",
     "ex": "I listen to K-pop every day.",
     "exvi": "Ngày nào tôi cũng nghe K-pop.",
     "g": "“listen to + nhạc” (có to). K-pop viết hoa K. ballad = a ballad, đếm được."
    },
    {
     "id": "30.v2",
     "k": "word",
     "w": "song / album / playlist",
     "vi": "bài hát / album / danh sách nhạc",
     "ipa": "/sɒŋ/ · /ˈælbəm/ · /ˈpleɪlɪst/",
     "ex": "I made a playlist of my favourite songs.",
     "exvi": "Tôi đã tạo một danh sách phát gồm những bài hát yêu thích.",
     "g": "Quá khứ đơn: made (make → made). “a playlist of + danh từ số nhiều”. album = đếm được."
    },
    {
     "id": "30.v3",
     "k": "word",
     "w": "lyrics / melody / beat / chorus",
     "vi": "lời / giai điệu / nhịp / điệp khúc",
     "ipa": "/ˈlɪrɪks/ · /ˈmelədi/ · /biːt/ · /ˈkɔːrəs/",
     "ex": "I love the melody and the lyrics.",
     "exvi": "Tôi thích giai điệu và lời bài hát.",
     "g": "“the melody”, “the lyrics” = lời, luôn số nhiều. Hai danh từ nối bằng and. chorus = điệp khúc."
    },
    {
     "id": "30.v4",
     "k": "word",
     "w": "singer / band / musician",
     "vi": "ca sĩ / ban nhạc / nhạc sĩ",
     "ipa": "/ˈsɪŋər/ · /bænd/ · /mjuːˈzɪʃn/",
     "ex": "My favourite singer is Son Tung.",
     "exvi": "Ca sĩ yêu thích của tôi là Sơn Tùng.",
     "g": "singer / musician đều a + danh từ. “band” là danh từ tập thể: The band is famous."
    },
    {
     "id": "30.v5",
     "k": "word",
     "w": "play the guitar / play the piano / play the violin",
     "vi": "chơi guitar / chơi piano / chơi vĩ cầm",
     "ipa": "/pleɪ ðə ɡɪˈtɑːr/ · /pleɪ ðə piˈænoʊ/ · /pleɪ ðə ˌvaɪəˈlɪn/",
     "ex": "I play the guitar. She plays the piano.",
     "exvi": "Tôi chơi guitar. Cô ấy chơi piano.",
     "g": "“play the + nhạc cụ” (có the). Chủ ngữ She số ít nên plays có -s. Với môn thể thao thì không có the."
    },
    {
     "id": "30.v6",
     "k": "word",
     "w": "catchy / upbeat / relaxing",
     "vi": "bắt tai / sôi động / thư giãn",
     "ipa": "/ˈkætʃi/ · /ˈʌpbiːt/ · /rɪˈlæksɪŋ/",
     "ex": "This song is catchy and upbeat.",
     "exvi": "Bài hát này bắt tai và sôi động.",
     "g": "be + tính từ. catchy = dễ nhớ; upbeat = sôi động; relaxing = thư giãn (-ing tả bài hát). Hai tính từ nối bằng and."
    },
    {
     "id": "30.v7",
     "k": "word",
     "w": "concert / live music",
     "vi": "buổi hoà nhạc / nhạc sống",
     "ipa": "/ˈkɒnsət/ · /laɪv ˈmjuːzɪk/",
     "ex": "We went to a live concert last night.",
     "exvi": "Tối qua chúng tôi đã đi xem một buổi hòa nhạc trực tiếp.",
     "g": "Quá khứ đơn: went (go → went). “a live concert” = a + tính từ + danh từ. “live music” = nhạc sống, không đếm được."
    },
    {
     "id": "30.p0",
     "k": "phrase",
     "w": "What kind of music are you into?",
     "vi": "Bạn mê thể loại nhạc nào?",
     "ipa": "/wɒt kaɪnd əv ˈmjuːzɪk ɑːr juː ˈɪntuː/",
     "g": "“be into + danh từ” = đang mê, đam mê. What kind of music = loại nhạc nào. Hỏi sở thích bằng hiện tại."
    },
    {
     "id": "30.p1",
     "k": "phrase",
     "w": "I listen to music on my phone every day.",
     "vi": "Ngày nào tôi cũng nghe nhạc trên điện thoại.",
     "ipa": "/aɪ ˈlɪsn tuː ˈmjuːzɪk ɑːn maɪ fəʊn ˈevri deɪ/",
     "g": "Hiện tại đơn: I listen to music. “on my phone” = trên điện thoại (on + thiết bị). “every day” = mỗi ngày."
    },
    {
     "id": "30.p2",
     "k": "phrase",
     "w": "I play the guitar a little. I'm still a beginner.",
     "vi": "Tôi chơi guitar một chút. Vẫn còn mới tập.",
     "ipa": "/aɪ pleɪ ðə ɡɪˈtɑːr ə ˈlɪtl aɪm stɪl ə bɪˈɡɪnər/",
     "g": "“a little” = một chút. “I'm still a beginner” = vẫn còn là người mới (still đứng sau be). “play the guitar” có the."
    },
    {
     "id": "30.p3",
     "k": "phrase",
     "w": "This song makes me feel relaxed. It reminds me of home.",
     "vi": "Bài này làm tôi thấy thư thái. Nó gợi nhớ về nhà.",
     "ipa": "/ðɪs sɒŋ meɪks miː fiːl rɪˈlækst ɪt rɪˈmaɪndz miː əv həʊm/",
     "g": "“make + me + V” = khiến tôi (feel relaxed, không dùng to). “remind + me + of + danh từ” = gợi tôi nhớ đến. “It reminds me of home”."
    },
    {
     "id": "30.p4",
     "k": "phrase",
     "w": "Have you ever been to a live concert?",
     "vi": "Bạn đã bao giờ đi xem nhạc sống chưa?",
     "ipa": "/hæv juː ˈevər biːn tuː ə laɪv ˈkɒnsət/",
     "g": "Hiện tại hoàn thành: Have you ever been to + nơi? ever = từng. “a live concert” = buổi hòa nhạc trực tiếp."
    }
   ],
   "fixes": []
  }
 ]
};
