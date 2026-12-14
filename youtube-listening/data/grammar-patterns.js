/* Mẫu ngữ pháp tự nhận diện trong phụ đề. Mỗi mẫu: tên, công thức, giải thích (tiếng Việt),
   ví dụ và một biểu thức chính quy (re) để tìm câu trong video. Nhận diện bằng mẫu nên đôi khi
   sẽ bắt nhầm: ở mục Ngữ pháp người học luôn thấy câu gốc để tự kiểm tra. */
window.YTL = window.YTL || {};
(function (Y) {
  var NOT_ING = "(?!(?:some|no|any|every)thing\\b|morning\\b|evening\\b|interesting\\b|amazing\\b|boring\\b|exciting\\b|annoying\\b|surprising\\b|relaxing\\b|tiring\\b|confusing\\b|charming\\b|during\\b|ceiling\\b|building\\b|wedding\\b|meeting\\b|king\\b|ring\\b|spring\\b|thing\\b|going to\\b)";
  var PP = 'been|done|gone|seen|made|had|got|gotten|taken|eaten|known|met|told|said|found|thought|bought|brought|written|read|heard|left|lost|come|become|begun|chosen|driven|forgotten|given|spoken|stolen|won|worn|kept|sent|spent|felt|fallen|flown|grown|run|sung|swum|taught|understood|woken|slept|paid|sold|built|drunk|ridden|\\w+ed';

  Y.GRAMMAR = [
    {
      id: 'present-simple', name: 'Hiện tại đơn', level: 'A1',
      form: 'S + V(s/es)  ·  S + don\'t/doesn\'t + V',
      note: 'Nói về **thói quen, sự thật, lịch cố định**. Ngôi he/she/it thêm **-s/-es**. Phủ định dùng **don\'t / doesn\'t** + động từ nguyên mẫu.',
      ex: [['She works from home on Fridays.', 'Cô ấy làm ở nhà vào thứ Sáu.'], ["I don't drink coffee at night.", 'Tôi không uống cà phê buổi tối.']],
      re: /\b(?:he|she|it)\s+(?:usually\s+|always\s+|often\s+|never\s+|sometimes\s+)?(?!is\b|was\b|has\b|does\b|this\b|thus\b|plus\b|us\b)[a-z]+s\b|\b(?:I|you|we|they)\s+(?:don't|do not)\s+\w+|\b(?:he|she|it)\s+(?:doesn't|does not)\s+\w+/i
    },
    {
      id: 'frequency', name: 'Trạng từ tần suất', level: 'A1',
      form: 'always > usually > often > sometimes > rarely > never',
      note: 'Đứng **trước động từ thường** (I usually walk) nhưng **sau be** (I\'m always late). every day / every week thường đứng cuối câu.',
      ex: [['I usually sleep in on weekends.', 'Cuối tuần tôi thường ngủ nướng.'], ["He's never late.", 'Anh ấy không bao giờ muộn.']],
      re: /\b(?:always|usually|often|sometimes|rarely|seldom|never|every (?:day|week|morning|night|year|weekend))\b/i
    },
    {
      id: 'present-continuous', name: 'Hiện tại tiếp diễn', level: 'A1',
      form: 'S + am/is/are + V-ing',
      note: 'Việc **đang diễn ra lúc nói** hoặc **kế hoạch đã sắp xếp** trong tương lai gần (What are you doing this weekend?).',
      ex: [["I'm running a bit late.", 'Tôi đang hơi muộn.'], ['We are meeting Lisa on Sunday.', 'Chủ nhật chúng tôi gặp Lisa (đã hẹn).']],
      re: new RegExp("\\b(?:am|is|are|'m|'re|'s)\\s+(?:not\\s+|just\\s+|still\\s+|really\\s+|always\\s+)?" + NOT_ING + "[a-z]+ing\\b", 'i')
    },
    {
      id: 'past-simple', name: 'Quá khứ đơn', level: 'A1',
      form: 'S + V2/V-ed  ·  S + didn\'t + V  ·  Did + S + V?',
      note: 'Việc **đã xảy ra và kết thúc** trong quá khứ, thường đi với yesterday, last week, ago. Động từ bất quy tắc phải học thuộc: go → **went**, buy → **bought**.',
      ex: [['I went hiking last weekend.', 'Cuối tuần trước tôi đi bộ đường dài.'], ["We didn't see the end.", 'Chúng tôi không xem được đoạn kết.']],
      re: /\b(?:was|were|did|didn't|went|got(?! it\b)|saw|made|came|said|told|took|bought|ate|found|thought|felt|left|met|knew|gave|began|wrote|heard|spent|paid|sent|lost|won|ran|drove|flew|slept|woke|wore|became|brought|caught|taught|forgot|chose)\b|\b(?:I|you|he|she|we|they)\s+(?:just\s+|really\s+|finally\s+|also\s+)?(?!need\b|feed\b|speed\b|bleed\b|proceed\b|succeed\b|exceed\b)[a-z]+ed\b|\b(?:yesterday|ago|last (?:night|week|weekend|month|year|time))\b/i
    },
    {
      id: 'past-continuous', name: 'Quá khứ tiếp diễn', level: 'A2',
      form: 'S + was/were + V-ing',
      note: 'Việc **đang diễn ra tại một thời điểm trong quá khứ**, hay đi với **when / while**: I was cooking when you called.',
      ex: [['I was cooking when you called.', 'Lúc bạn gọi tôi đang nấu ăn.'], ['They were talking about the trip.', 'Họ đang nói về chuyến đi.']],
      re: new RegExp('\\b(?:was|were)\\s+(?:not\\s+|just\\s+|still\\s+)?' + NOT_ING + '[a-z]+ing\\b', 'i')
    },
    {
      id: 'present-perfect', name: 'Hiện tại hoàn thành', level: 'A2',
      form: 'S + have/has + V3  ·  Have you ever + V3?',
      note: 'Trải nghiệm **từng/chưa từng** (ever, never), việc **vừa xong** (just, already, yet) hoặc kéo dài **đến bây giờ** (for, since, lately). Không nêu thời điểm cụ thể.',
      ex: [['Have you ever been there?', 'Bạn đã bao giờ đến đó chưa?'], ["I've been so busy lately.", 'Dạo này tôi bận quá.']],
      re: new RegExp("\\b(?:have|has|'ve|haven't|hasn't)\\s+(?:(?:you|we|they|I|he|she|it)\\s+)?(?:(?:just|already|never|ever|not|recently|always|finally|been)\\s+)*(?:" + PP + ')\\b', 'i')
    },
    {
      id: 'going-to', name: 'Be going to (dự định)', level: 'A1',
      form: 'S + am/is/are + going to + V',
      note: 'Nói về **dự định đã có từ trước** hoặc **dự đoán có căn cứ** (Look at the clouds, it\'s going to rain). Văn nói hay đọc thành **gonna**.',
      ex: [["I'm going to hike near the lake.", 'Tôi định đi bộ gần hồ.'], ["It's going to rain.", 'Trời sắp mưa.']],
      re: /\b(?:am|is|are|'m|'re|'s|was|were)\s+(?:not\s+)?(?:going to|gonna)\s+\w+|\bgonna\b/i
    },
    {
      id: 'will', name: 'Will (quyết định tức thì, hứa, dự đoán)', level: 'A1',
      form: "S + will ('ll) + V  ·  S + won't + V",
      note: 'Dùng khi **quyết định ngay lúc nói** (I\'ll have the soup), **hứa / đề nghị giúp** (I\'ll text her) hoặc dự đoán chung.',
      ex: [["I'll set an alarm.", 'Tôi sẽ đặt báo thức.'], ["It won't take long.", 'Sẽ không lâu đâu.']],
      re: /\b(?:will|won't|'ll)\s+(?:not\s+|just\s+|probably\s+|definitely\s+)?\w+/i
    },
    {
      id: 'can-could', name: 'Can / Could: khả năng, xin phép, nhờ vả', level: 'A1',
      form: 'Can/Could + S + V?  ·  S + can/can\'t + V',
      note: '**can** = có thể, biết. **Could I…? / Could you…?** lịch sự hơn **Can**. Phát âm nhanh: can /kən/, can\'t /kɑːnt/ hoặc /kænt/.',
      ex: [['Can I pay by card?', 'Tôi trả bằng thẻ được không?'], ['Could you say that again?', 'Bạn nói lại được không?']],
      re: /\b(?:can|can't|cannot|could|couldn't)\s+(?:(?:you|I|we|he|she|they|it)\s+)?\w+/i
    },
    {
      id: 'advice-obligation', name: 'Should / Must / Have to / Need to', level: 'A2',
      form: 'S + should / must / have to / need to + V',
      note: '**should** = nên (lời khuyên). **must / have to** = phải. **don\'t have to** = không cần phải (khác **mustn\'t** = không được phép).',
      ex: [['What should I bring?', 'Tôi nên mang gì?'], ["You don't have to pay now.", 'Bạn không cần trả bây giờ.']],
      re: /\b(?:should|shouldn't|must|mustn't|ha(?:ve|s|d) to|need(?:s|ed)? to|don't have to|doesn't have to)\s+\w+/i
    },
    {
      id: 'might-may', name: 'Might / May (có thể, không chắc)', level: 'A2',
      form: 'S + might / may + V',
      note: 'Nói về **khả năng không chắc chắn** (khoảng 50%). **Maybe** là trạng từ đứng đầu câu: Maybe I\'ll go.',
      ex: [['I might go hiking.', 'Có thể tôi sẽ đi bộ đường dài.'], ['It may rain later.', 'Lát nữa có thể mưa.']],
      re: /\b(?:might|may|mightn't)\s+(?:not\s+)?\w+/i
    },
    {
      id: 'would-like', name: "Would like / I'd love: mời, yêu cầu lịch sự", level: 'A1',
      form: "S + would ('d) like/love + N / to V  ·  Would you like…?",
      note: 'Lịch sự hơn **want**. **Would you like…?** dùng để mời. **I\'d love to** = tôi rất muốn (nhận lời).',
      ex: [["I'd like a medium latte, please.", 'Cho tôi một latte cỡ vừa.'], ['Would you like a receipt?', 'Anh có lấy hóa đơn không?']],
      re: /\b(?:would|'d)\s+(?:like|love|prefer)\b/i
    },
    {
      id: 'suggestions', name: 'Gợi ý, rủ rê', level: 'A1',
      form: "Let's + V  ·  Why don't we + V?  ·  How about + V-ing?  ·  Shall we…?",
      note: 'Các cách **rủ người khác cùng làm**. Sau **How about / What about** dùng **V-ing** hoặc danh từ.',
      ex: [["Why don't we leave early?", 'Sao mình không đi sớm nhỉ?'], ['How about going to the beach?', 'Đi biển thì sao?']],
      re: /\b(?:let's|let us|why don't (?:we|you)|how about|what about|shall we)\b/i
    },
    {
      id: 'first-conditional', name: 'Câu điều kiện loại 1', level: 'A2',
      form: 'If + S + V(hiện tại), S + will/can + V',
      note: 'Điều kiện **có thể xảy ra** ở hiện tại/tương lai. Mệnh đề **if** dùng hiện tại đơn, **không** dùng will.',
      ex: [["If we start early, we'll avoid the crowds.", 'Nếu đi sớm, ta sẽ tránh được đám đông.'], ["I'll call you if I'm late.", 'Tôi sẽ gọi nếu bị muộn.']],
      re: /\bif\b[^.?!]*\b(?:will|'ll|won't|can|going to)\b|\b(?:will|'ll|won't)\b[^.?!]*\bif\b/i
    },
    {
      id: 'second-conditional', name: 'Câu điều kiện loại 2', level: 'B1',
      form: 'If + S + V2/were, S + would/could + V',
      note: 'Điều kiện **không có thật / khó xảy ra** ở hiện tại: If I had more time, I would travel more.',
      ex: [['If I had more time, I would travel.', 'Nếu có nhiều thời gian hơn, tôi sẽ đi du lịch.'], ['If I were you, I would ask.', 'Nếu tôi là bạn, tôi sẽ hỏi.']],
      re: /\bif\b[^.?!]*\b(?:would|could)\b|\b(?:would)\b[^.?!]*\bif\b/i
    },
    {
      id: 'comparative', name: 'So sánh hơn', level: 'A1',
      form: 'adj-er + than  ·  more + adj + than',
      note: 'Tính từ ngắn thêm **-er** (easier, bigger); tính từ dài dùng **more** (more expensive). Bất quy tắc: good → **better**, bad → **worse**.',
      ex: [["It's easier than it looks.", 'Nó dễ hơn vẻ bề ngoài.'], ['This one is more comfortable.', 'Cái này thoải mái hơn.']],
      re: /\b(?:more|less)\s+\w+\s+than\b|\b[a-z]+er\s+than\b|\b(?:better|worse)\b/i
    },
    {
      id: 'superlative', name: 'So sánh nhất', level: 'A2',
      form: 'the + adj-est  ·  the most + adj',
      note: 'So sánh **từ 3 thứ trở lên**. Bất quy tắc: **the best**, **the worst**. Hay đi với **ever**: the best movie I\'ve ever seen.',
      ex: [["It's the best view in town.", 'Đó là cảnh đẹp nhất thành phố.'], ['the most popular song', 'bài hát nổi tiếng nhất']],
      re: /\bthe\s+(?:most|least|best|worst|(?!(?:rest|test|west|guest|interest|request|contest|forest|chest|nest|pest|quest|vest|harvest|east)\b)[a-z]+est)\b/i
    },
    {
      id: 'wh-questions', name: 'Câu hỏi Wh-', level: 'A1',
      form: 'Wh- + trợ động từ + S + V?',
      note: 'What/Where/When/Why/Who/How + **do/does/did/be/can…** + chủ ngữ. Ngữ điệu thường **đi xuống** ở cuối câu.',
      ex: [['What can I get for you?', 'Tôi lấy gì cho anh?'], ['Where are you going to hike?', 'Bạn định đi bộ ở đâu?']],
      re: /\b(?:what|where|when|why|who|whose|which|how)\b[^.!?]*\?/i
    },
    {
      id: 'yes-no', name: 'Câu hỏi Yes/No', level: 'A1',
      form: 'Trợ động từ (Do/Is/Can/Have…) + S + …?',
      note: 'Đảo trợ động từ lên đầu. Ngữ điệu thường **đi lên** ở cuối câu. Trả lời ngắn: Yes, I do. / No, I haven\'t.',
      ex: [['Is it difficult?', 'Nó có khó không?'], ['Do you want any syrup?', 'Anh có muốn thêm siro không?']],
      re: /(?:^|[.!?]\s+)(?:Do|Does|Did|Are|Is|Was|Were|Can|Could|Will|Would|Have|Has|Should|May|Shall)\s+(?:you|I|we|they|he|she|it|there|this|that)\b[^.!?]*\?/
    },
    {
      id: 'tag-questions', name: 'Câu hỏi đuôi', level: 'B1',
      form: 'Mệnh đề khẳng định, trợ động từ phủ định + đại từ?',
      note: 'Dùng để **xác nhận** hoặc mời người nghe đồng ý: It\'s hot, **isn\'t it?** Câu khẳng định → đuôi phủ định và ngược lại.',
      ex: [["It's really hot, isn't it?", 'Nóng thật nhỉ?'], ["You don't like tea, do you?", 'Bạn không thích trà, phải không?']],
      re: /,\s*(?:isn't|aren't|wasn't|weren't|don't|doesn't|didn't|won't|can't|haven't|hasn't|is|are|do|does|did|will|can|right)\s*(?:it|you|he|she|they|we|I|there)?\s*\?/i
    },
    {
      id: 'there-is', name: 'There is / There are', level: 'A1',
      form: 'There is + N số ít  ·  There are + N số nhiều',
      note: 'Giới thiệu **sự tồn tại** của cái gì đó ở đâu. Văn nói rút gọn: **there\'s**.',
      ex: [["There's a trail near the lake.", 'Có một con đường mòn gần hồ.'], ['There are two cafés here.', 'Ở đây có hai quán cà phê.']],
      re: /\bthere(?:'s|\s+is|\s+are|\s+was|\s+were|\s+isn't|\s+aren't|\s+will be)\b/i
    },
    {
      id: 'verb-to', name: 'Động từ + to V', level: 'A2',
      form: 'want / need / decide / plan / hope / try / learn + to + V',
      note: 'Những động từ này đi với **to + động từ nguyên mẫu**: I want **to go**, I\'d love **to come**.',
      ex: [["I'd love to come with you.", 'Tôi rất muốn đi cùng bạn.'], ['I need to finish this.', 'Tôi cần làm xong việc này.']],
      re: /\b(?:want|wants|wanted|need|needs|needed|decide[sd]?|plan(?:s|ned)?|hope[sd]?|try|tries|tried|learn(?:s|ed)?|forgot|forget|remember(?:ed)?|promise[sd]?|agree[sd]?|refuse[sd]?|would like|'d like|would love|'d love|going)\s+to\s+(?!the\b|a\b|my\b|your\b|bed\b|school\b|work\b)[a-z]+\b/i
    },
    {
      id: 'verb-ing', name: 'Động từ + V-ing', level: 'A2',
      form: 'like / love / enjoy / hate / mind / finish / stop / keep / avoid + V-ing',
      note: 'Sau các động từ này dùng **V-ing**: I enjoy **hiking**, She loves **being** outdoors.',
      ex: [['She loves being outdoors.', 'Cô ấy rất thích ở ngoài trời.'], ['Do you mind waiting?', 'Bạn có phiền chờ chút không?']],
      re: new RegExp('\\b(?:like|likes|love|loves|enjoy|enjoys|hate|hates|mind|finish|finished|stop|stopped|keep|keeps|avoid|miss|practi[cs]e|suggest|consider|imagine|prefer|start|started|go|went)\\s+' + NOT_ING + '[a-z]+ing\\b', 'i')
    },
    {
      id: 'passive', name: 'Câu bị động', level: 'B1',
      form: 'S + be + V3 (+ by …)',
      note: 'Nhấn mạnh **việc / vật chịu tác động**, không cần nói ai làm: The coffee **is made** fresh. Your order **will be** ready.',
      ex: [['The flight was delayed.', 'Chuyến bay bị hoãn.'], ['This bread is made every morning.', 'Bánh này được làm mỗi sáng.']],
      re: /\b(?:is|are|was|were|been|be|being)\s+(?:\w+ly\s+)?(?:made|done|built|written|given|taken|known|seen|told|born|called|sold|paid|found|held|kept|broken|chosen|eaten|spoken|sent|stolen|worn|used|invented|designed|produced|located|based|delivered|served|cooked|cleaned|closed|opened|cancell?ed|canceled|delayed|included|allowed|asked|invited|named|played|watched|recorded|released|shown|grown|caught|bought|brought|driven)\b/i
    },
    {
      id: 'ed-ing-adj', name: 'Tính từ -ed và -ing', level: 'A2',
      form: 'người cảm thấy: -ed  ·  sự việc gây ra: -ing',
      note: '**bored** = (tôi) thấy chán; **boring** = (phim) gây chán. Tương tự interested/interesting, tired/tiring, excited/exciting.',
      ex: [["I'm really excited.", 'Tôi rất háo hức.'], ['The view is amazing.', 'Cảnh thật tuyệt.']],
      re: /\b(?:bored|boring|interested|interesting|excited|exciting|tired|tiring|surprised|surprising|confused|confusing|embarrassed|embarrassing|annoyed|annoying|amazed|amazing|worried|worrying|relaxed|relaxing|disappointed|disappointing|frightened|frightening|shocked|shocking|satisfied|satisfying)\b/i
    },
    {
      id: 'relative', name: 'Mệnh đề quan hệ (who / which / where)', level: 'B1',
      form: 'N + who/which/that/where + mệnh đề',
      note: 'Bổ sung thông tin cho danh từ phía trước: the man **who** lives next door, the café **where** we met.',
      ex: [['I have a friend who lives in London.', 'Tôi có người bạn sống ở London.'], ['the trail which goes around the lake', 'con đường mòn vòng quanh hồ']],
      re: /\b[a-z]{3,}\s+(?:who|which|whose|where)\s+(?!do\b|does\b|did\b|is\b|are\b|can\b)[a-z]+/
    },
    {
      id: 'too-enough', name: 'Too / Enough', level: 'A2',
      form: 'too + adj  ·  adj + enough  ·  enough + N',
      note: '**too** = quá (mang nghĩa tiêu cực): too sweet. **enough** = đủ, đứng **sau tính từ** nhưng **trước danh từ**: big enough, enough time.',
      ex: [['Not too sweet.', 'Không ngọt quá.'], ["We don't have enough time.", 'Chúng ta không đủ thời gian.']],
      re: /\btoo\s+(?!much\b|many\b)[a-z]+\b(?![.!?,]?\s*$)|\b[a-z]+\s+enough\b|\benough\s+[a-z]+/i
    },
    {
      id: 'used-to', name: 'Used to', level: 'B1',
      form: 'S + used to + V  ·  be/get used to + V-ing',
      note: '**used to + V** = đã từng (thói quen quá khứ, nay không còn). **be used to + V-ing** = quen với việc gì.',
      ex: [['I used to live in Hanoi.', 'Tôi từng sống ở Hà Nội.'], ["I'm used to getting up early.", 'Tôi quen dậy sớm rồi.']],
      re: /\bused to\s+\w+/i
    },

    /* ----- Bổ sung theo các bài ngữ pháp trong thư mục A1 ----- */
    {
      id: 'just-already-yet', name: 'Just / Already / Yet (hiện tại hoàn thành)', level: 'A2',
      form: 'have/has + just/already + V3  ·  haven\'t + V3 … yet  ·  Have you … yet?',
      note: '**just** = vừa mới, **already** = đã … rồi (đứng giữa câu). **yet** chỉ dùng ở câu **phủ định** (chưa) và **câu hỏi** (… chưa?), đứng cuối câu.',
      ex: [["I've just finished my homework.", 'Tôi vừa làm xong bài tập.'], ["Have you eaten yet?", 'Bạn ăn chưa?']],
      re: /\b(?:have|has|'ve|'s)\s+(?:just|already)\s+[a-z]+(?:ed|en|ne|wn|t)\b|\b(?:haven't|hasn't|have not|has not)\b[^.?!]{0,40}\byet\b|\b(?:have|has)\s+(?:you|he|she|they|we|it)\b[^.?!]{0,40}\byet\b/i
    },
    {
      id: 'for-since', name: 'For / Since / How long (kéo dài đến nay)', level: 'A2',
      form: 'have/has + V3 + for + khoảng thời gian  ·  since + mốc  ·  How long have you…?',
      note: '**for** + độ dài (for five years), **since** + mốc bắt đầu (since 2020). Việc bắt đầu trong quá khứ và **vẫn tiếp diễn** → dùng hiện tại hoàn thành, không dùng hiện tại đơn.',
      ex: [["I've lived in Hanoi for five years.", 'Tôi sống ở Hà Nội được 5 năm rồi.'], ['How long have you worked here?', 'Bạn làm ở đây bao lâu rồi?']],
      re: /\b(?:have|has|'ve|'s)\s+(?:been|lived|known|worked|had|studied|played|taught|learned|learnt|wanted|loved|stayed|used)\b[^.?!]{0,40}\b(?:for|since)\b|\bhow long (?:have|has)\b/i
    },
    {
      id: 'when-while', name: 'When / While khi kể chuyện', level: 'A2',
      form: 'was/were + V-ing + when + quá khứ đơn  ·  While + quá khứ tiếp diễn, …',
      note: 'Hành động **dài** (đang diễn ra) dùng quá khứ tiếp diễn, hành động **ngắn** chen ngang dùng quá khứ đơn: I was cooking **when** the phone rang.',
      ex: [['I was cooking when the phone rang.', 'Tôi đang nấu ăn thì điện thoại reo.'], ['While I was walking home, it started to rain.', 'Trong khi tôi đang đi bộ về thì trời mưa.']],
      re: /\b(?:was|were)\s+[a-z]+ing\b[^.?!]{0,50}\bwhen\b|\bwhile\s+(?:I|you|he|she|we|they|it)\s+(?:was|were)\s+[a-z]+ing\b|\bwhen\s+(?:I|you|he|she|we|they|it)\s+(?:was|were)\s+[a-z]+ing\b/i
    },
    {
      id: 'story-linkers', name: 'Từ nối kể chuyện', level: 'A1',
      form: 'First, … Then, … After that, … Suddenly, … Finally / In the end, …',
      note: 'Sắp xếp các việc theo thứ tự cho câu chuyện mạch lạc. Thay vì nối liên tục "and then… and then…", hãy cắt câu ngắn và đổi từ nối.',
      ex: [['First, I had breakfast. Then, I went to work.', 'Đầu tiên tôi ăn sáng. Rồi tôi đi làm.'], ['Suddenly, the lights went out.', 'Bỗng nhiên đèn tắt.']],
      re: /(?:^|[.!?]\s+)(?:first(?:ly)?|then|after that|afterwards|suddenly|finally|in the end|at first|later on|next)\b,?/i
    },
    {
      id: 'some-any', name: 'Some / Any, something / anything', level: 'A1',
      form: 'some + N (khẳng định, lời mời)  ·  any + N (phủ định, câu hỏi)  ·  something / anything / nothing',
      note: '**some** trong câu khẳng định và khi mời, xin (Would you like some tea?). **any** trong câu phủ định và câu hỏi thường. Tương tự: someone / anyone, somewhere / anywhere.',
      ex: [['Would you like some coffee?', 'Bạn uống chút cà phê nhé?'], ["I don't have any money.", 'Tôi không có đồng nào.']],
      re: /\b(?:some|any)\s+(?!(?:one|body|thing|where|time|times|more|of|other)\b)[a-z]{3,}\b|\b(?:something|anything|someone|anyone|somebody|anybody|somewhere|anywhere|nothing|nobody|nowhere)\b/i
    },
    {
      id: 'much-many', name: 'Much / Many / A lot of', level: 'A1',
      form: 'many + N đếm được số nhiều  ·  much + N không đếm được  ·  a lot of / lots of + mọi loại N',
      note: '**many** cho thứ đếm được, **much** cho thứ không đếm được, thường dùng ở câu phủ định và câu hỏi. Câu khẳng định hay dùng **a lot of**. Hỏi số lượng: How many…? / How much…?',
      ex: [["There aren't many people here.", 'Ở đây không đông người.'], ['We have a lot of work today.', 'Hôm nay chúng tôi có rất nhiều việc.']],
      re: /\bhow\s+(?:much|many)\b|\b(?:too|so|not|as)\s+(?:much|many)\b|\bmany\s+[a-z]+s\b|\ba lot of\b|\blots of\b/i
    },
    {
      id: 'few-little', name: 'A few / A little', level: 'A2',
      form: 'a few + N số nhiều  ·  a little + N không đếm được  ·  few / little (không có a) = rất ít',
      note: '**a few / a little** = một vài, một ít (có, và thường là đủ). Bỏ **a** thì nghĩa tiêu cực: **few / little** = gần như không có.',
      ex: [['I have a few friends here.', 'Tôi có vài người bạn ở đây.'], ['Can I have a little sugar?', 'Cho tôi xin một ít đường.']],
      re: /\ba\s+(?:few|little)\b|\b(?:very\s+)?(?:few|little)\s+(?:time|money|people|friends|things|days|minutes|hours|water|sugar|chance|idea|ideas)\b/i
    },
    {
      id: 'how-adj', name: 'How + tính từ / trạng từ', level: 'A1',
      form: 'How old / long / far / often / much / many / well … ?',
      note: '**How** + tính từ hoặc trạng từ để hỏi số đo, mức độ: How old (bao nhiêu tuổi), How long (bao lâu), How far (bao xa), How often (bao lâu một lần).',
      ex: [['How long does it take?', 'Mất bao lâu?'], ['How often do you exercise?', 'Bạn tập thể dục bao lâu một lần?']],
      re: /\bhow\s+(?:old|long|far|often|tall|big|much|many|well|fast|soon|late|early|expensive|hot|cold|deep|high)\b/i
    },
    {
      id: 'as-as', name: 'So sánh bằng: as … as, the same as', level: 'A2',
      form: 'as + adj/adv + as  ·  not as … as  ·  the same (N) as  ·  different from',
      note: 'So sánh bằng cần **đủ hai chữ as**: as tall as. **not as … as** = không … bằng. **the same as** = giống, **different from** = khác với.',
      ex: [['My sister is as tall as me.', 'Chị tôi cao bằng tôi.'], ["It's not as expensive as I thought.", 'Nó không đắt như tôi nghĩ.']],
      re: /\b(?:as|so)\s+(?!well\b|long\b|far\b|soon\b)[a-z]+\s+as\b|\bthe same\s+(?:[a-z]+\s+)?as\b|\bdifferent from\b/i
    },
    {
      id: 'adverb-ly', name: 'Trạng từ chỉ cách thức (-ly)', level: 'A1',
      form: 'tính từ + -ly → trạng từ  ·  S + V (+ O) + trạng từ',
      note: 'Mô tả **cách làm** hành động thì dùng trạng từ: speak **slowly**, drive **carefully**. Thường đứng sau động từ hoặc sau tân ngữ. Bất quy tắc: good → **well**, fast → fast, hard → hard.',
      ex: [['Could you speak more slowly, please?', 'Bạn nói chậm hơn được không?'], ['She sings beautifully.', 'Cô ấy hát rất hay.']],
      re: /\b(?:slowly|quickly|carefully|clearly|loudly|quietly|easily|happily|politely|fluently|correctly|beautifully|perfectly|badly|seriously|safely|properly|nicely|calmly|gently|patiently|suddenly|immediately|regularly|naturally)\b/i
    },
    {
      id: 'prep-ing', name: 'Giới từ + V-ing', level: 'A2',
      form: 'giới từ (for, about, of, at, in, without, before, after…) + V-ing  ·  How about + V-ing?',
      note: 'Sau **giới từ** luôn là động từ thêm **-ing**: Thank you for **helping** me, I\'m good at **cooking**, How about **going** out?',
      ex: [['Thank you for helping me.', 'Cảm ơn bạn đã giúp tôi.'], ["I'm interested in learning English.", 'Tôi thích học tiếng Anh.']],
      re: /\b(?:for|about|of|at|without|before|after|instead of|by)\s+(?!(?:something|anything|nothing|everything|morning|evening|during|building|meeting|king|ring|spring|thing|wedding|ceiling|nothing|clothing|shopping mall)\b)[a-z]{2,}ing\b/i
    },
    {
      id: 'reported', name: 'Kể lại lời nói: said / told / asked', level: 'B1',
      form: 'S + said (that) + câu lùi thì  ·  S + told + người + (that) …  ·  asked + người + if / to …',
      note: '**said** không cần người nghe; **told** luôn có người nghe ngay sau (told **me**). Khi kể lại thường **lùi thì**: "I am busy" → She said she **was** busy.',
      ex: [['She said she was busy.', 'Cô ấy nói là cô ấy bận.'], ['He told me to wait.', 'Anh ấy bảo tôi đợi.']],
      re: /\b(?:said|says)\s+(?:that\s+)?(?:he|she|they|I|we|you|it)\s+(?:was|were|would|could|had|is|are|will|can|didn't|wasn't)\b|\btold\s+(?:me|you|him|her|us|them)\b|\basked\s+(?:me|you|him|her|us|them)\s+(?:if|whether|to|what|where|when|why|how)\b/i
    },
    {
      id: 'prep-time', name: 'Giới từ thời gian: at / on / in', level: 'A1',
      form: 'at + giờ  ·  on + ngày, thứ  ·  in + tháng, năm, mùa, buổi',
      note: 'Chọn giới từ theo **độ lớn** của thời gian: at 7 o\'clock, **on** Monday, **in** July / in the morning. Có this / next / last / every phía trước thì **không** dùng giới từ.',
      ex: [['See you on Monday.', 'Hẹn gặp bạn thứ Hai.'], ['I get up at six in the morning.', 'Tôi dậy lúc 6 giờ sáng.']],
      re: /\bat\s+(?:\d{1,2}(?:[:.]\d{2})?(?:\s*(?:a\.?m\.?|p\.?m\.?|o'clock))?|noon|midnight|night|the weekend)\b|\bon\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?\b|\bon\s+(?:the\s+)?(?:weekend|\d{1,2}(?:st|nd|rd|th))\b|\bin\s+(?:the\s+)?(?:morning|afternoon|evening|january|february|march|april|may|june|july|august|september|october|november|december|spring|summer|autumn|fall|winter|\d{4})\b/i
    },
    {
      id: 'prep-duration', name: 'For / Since / During / Until / From … to', level: 'A2',
      form: 'for + độ dài  ·  since + mốc  ·  during + sự việc  ·  until + thời điểm  ·  from … to …',
      note: '**for** + bao lâu (for two hours), **since** + từ khi nào, **during** + trong suốt một sự việc (during the meeting), **until** = cho đến khi, **by** = trước, chậm nhất là.',
      ex: [['I studied for two hours.', 'Tôi học trong hai tiếng.'], ['The shop is open from 8 to 10.', 'Cửa hàng mở từ 8 giờ đến 10 giờ.']],
      re: /\bfor\s+(?:a\s+(?:few\s+|couple of\s+)?|two|three|four|five|six|seven|eight|nine|ten|several|many|\d+)\s*(?:minutes?|hours?|days?|weeks?|months?|years?)\b|\bfor a (?:while|long time)\b|\bsince\s+(?:\d{4}|last|yesterday|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|i was|then)\b|\bduring\s+(?:the|my|your|our|his|her|this)\s+[a-z]+|\buntil\s+(?:\d|tomorrow|monday|next|the end|then|now)|\bfrom\s+\S+\s+(?:to|until|till)\s+\S+/i
    },
    {
      id: 'reflexive', name: 'Đại từ phản thân: myself, yourself…', level: 'A2',
      form: 'V + myself / yourself / himself / herself / ourselves / themselves  ·  by myself = một mình',
      note: 'Người làm và người nhận hành động là **một**: Let me introduce **myself**. Enjoy **yourself**! **by myself** = một mình, tự mình.',
      ex: [['Let me introduce myself.', 'Cho tôi tự giới thiệu.'], ['I live by myself.', 'Tôi sống một mình.']],
      re: /\b(?:myself|yourself|himself|herself|itself|ourselves|yourselves|themselves)\b/i
    }
  ];
})(window.YTL);
