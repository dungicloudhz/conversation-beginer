/* Kho từ vựng theo chủ đề: dùng để tự nhận ra từ quan trọng trong phụ đề video.
   Mỗi từ: "từ|loại từ|nghĩa". Thêm từ: chỉ cần thêm chuỗi vào đúng chủ đề.
   Cụm từ: [cụm từ, nghĩa, chủ đề, regex tùy chọn khi cụm có dạng biến đổi]. */
window.YTL = window.YTL || {};
(function (Y) {
  var TOPICS = {
    daily:    { name: 'Cuộc sống hằng ngày', icon: '🏠' },
    food:     { name: 'Ăn uống & quán xá', icon: '☕' },
    shopping: { name: 'Mua sắm & tiền bạc', icon: '🛍️' },
    travel:   { name: 'Du lịch & đi lại', icon: '✈️' },
    work:     { name: 'Công việc', icon: '💼' },
    study:    { name: 'Học tập', icon: '🎓' },
    health:   { name: 'Sức khỏe', icon: '🩺' },
    feelings: { name: 'Cảm xúc & quan hệ', icon: '💬' },
    leisure:  { name: 'Giải trí & sở thích', icon: '🎬' },
    tech:     { name: 'Công nghệ', icon: '💻' },
    nature:   { name: 'Thời tiết & thiên nhiên', icon: '🌤️' },
    general:  { name: 'Giao tiếp chung', icon: '🗨️' }
  };

  var WORDS = {
    daily: [
      'routine|n|thói quen hằng ngày', 'alarm|n|báo thức', 'commute|v/n|đi lại (đi làm)', 'chore|n|việc nhà',
      'laundry|n|đồ giặt, việc giặt giũ', 'dishes|n|bát đĩa', 'vacuum|v|hút bụi', 'groceries|n|thực phẩm, đồ tạp hóa',
      'neighbor|n|hàng xóm', 'neighbour|n|hàng xóm', 'apartment|n|căn hộ', 'flat|n|căn hộ (Anh)', 'rent|n/v|tiền thuê; thuê',
      'bill|n|hóa đơn', 'schedule|n|lịch trình', 'appointment|n|cuộc hẹn', 'errand|n|việc vặt phải đi làm',
      'nap|n|giấc ngủ ngắn', 'shower|n|vòi sen; tắm', 'kitchen|n|nhà bếp', 'bedroom|n|phòng ngủ', 'furniture|n|đồ nội thất',
      'tidy|adj/v|gọn gàng; dọn dẹp', 'messy|adj|bừa bộn', 'busy|adj|bận', 'weekend|n|cuối tuần', 'weekday|n|ngày thường',
      'family|n|gia đình', 'parents|n|bố mẹ', 'sibling|n|anh chị em ruột', 'cousin|n|anh chị em họ', 'roommate|n|bạn cùng phòng',
      'pet|n|thú cưng', 'garbage|n|rác', 'trash|n|rác', 'breakfast|n|bữa sáng', 'lunch|n|bữa trưa', 'dinner|n|bữa tối'
    ],
    food: [
      'menu|n|thực đơn', 'order|v/n|gọi món; đơn hàng', 'waiter|n|bồi bàn nam', 'waitress|n|bồi bàn nữ', 'barista|n|nhân viên pha chế',
      'latte|n|cà phê latte', 'espresso|n|cà phê espresso', 'cappuccino|n|cà phê cappuccino', 'syrup|n|siro',
      'croissant|n|bánh sừng bò', 'dessert|n|món tráng miệng', 'appetizer|n|món khai vị', 'starter|n|món khai vị (Anh)',
      'main course|n|món chính', 'dish|n|món ăn; cái đĩa', 'recipe|n|công thức nấu ăn', 'ingredient|n|nguyên liệu',
      'delicious|adj|ngon', 'tasty|adj|ngon', 'spicy|adj|cay', 'sweet|adj|ngọt', 'sour|adj|chua', 'salty|adj|mặn', 'bitter|adj|đắng',
      'fresh|adj|tươi', 'vegetarian|adj/n|ăn chay; người ăn chay', 'vegan|adj/n|thuần chay', 'allergic|adj|bị dị ứng',
      'reservation|n|sự đặt bàn/đặt chỗ', 'tip|n|tiền boa', 'portion|n|khẩu phần', 'snack|n|đồ ăn vặt', 'iced|adj|có đá, ướp đá',
      'takeaway|n|đồ mang đi', 'bakery|n|tiệm bánh', 'cook|v/n|nấu; đầu bếp', 'bake|v|nướng (bánh)', 'fry|v|chiên, rán',
      'boil|v|luộc, đun sôi', 'grill|v|nướng vỉ', 'hungry|adj|đói', 'thirsty|adj|khát', 'full|adj|no', 'meal|n|bữa ăn'
    ],
    shopping: [
      'price|n|giá', 'cost|v/n|có giá; chi phí', 'cheap|adj|rẻ', 'expensive|adj|đắt', 'discount|n|giảm giá', 'sale|n|đợt giảm giá',
      'bargain|n|món hời', 'cash|n|tiền mặt', 'card|n|thẻ', 'receipt|n|hóa đơn, biên lai', 'refund|n|tiền hoàn lại',
      'exchange|v/n|đổi (hàng)', 'size|n|kích cỡ', 'fit|v|vừa (kích cỡ)', 'try on|phr|mặc thử', 'fitting room|n|phòng thử đồ',
      'cashier|n|thu ngân', 'checkout|n|quầy thanh toán', 'customer|n|khách hàng', 'brand|n|thương hiệu', 'afford|v|có đủ tiền mua',
      'budget|n|ngân sách', 'deal|n|ưu đãi; thỏa thuận', 'delivery|n|giao hàng', 'package|n|bưu kiện', 'online|adj/adv|trực tuyến',
      'wallet|n|ví', 'purchase|v/n|mua; món đã mua', 'change|n|tiền thừa', 'tap|v|chạm (thẻ để trả tiền)', 'save|v|tiết kiệm',
      'spend|v|tiêu (tiền), dành (thời gian)', 'pay|v|trả tiền', 'counter|n|quầy'
    ],
    travel: [
      'flight|n|chuyến bay', 'airport|n|sân bay', 'passport|n|hộ chiếu', 'visa|n|thị thực', 'luggage|n|hành lý', 'baggage|n|hành lý',
      'suitcase|n|va li', 'boarding pass|n|thẻ lên máy bay', 'gate|n|cổng (ra máy bay)', 'delay|v/n|hoãn; sự chậm trễ',
      'departure|n|sự khởi hành', 'arrival|n|sự đến nơi', 'destination|n|điểm đến', 'trip|n|chuyến đi', 'journey|n|hành trình',
      'tourist|n|khách du lịch', 'sightseeing|n|đi tham quan', 'hotel|n|khách sạn', 'hostel|n|nhà nghỉ giá rẻ', 'reception|n|lễ tân',
      'book|v|đặt (vé, phòng)', 'ticket|n|vé', 'platform|n|sân ga', 'station|n|nhà ga', 'subway|n|tàu điện ngầm (Mỹ)',
      'underground|n|tàu điện ngầm (Anh)', 'traffic|n|giao thông', 'map|n|bản đồ', 'direction|n|hướng, chỉ đường',
      'abroad|adv|ở nước ngoài', 'souvenir|n|quà lưu niệm', 'itinerary|n|lịch trình chuyến đi', 'backpack|n|ba lô',
      'jet lag|n|mệt do lệch múi giờ', 'customs|n|hải quan', 'currency|n|tiền tệ', 'trail|n|đường mòn', 'beach|n|bãi biển'
    ],
    work: [
      'job|n|công việc', 'career|n|sự nghiệp', 'colleague|n|đồng nghiệp', 'coworker|n|đồng nghiệp', 'boss|n|sếp', 'manager|n|quản lý',
      'meeting|n|cuộc họp', 'deadline|n|hạn chót', 'project|n|dự án', 'task|n|nhiệm vụ', 'salary|n|lương', 'interview|n|phỏng vấn',
      'resume|n|sơ yếu lý lịch', 'apply|v|nộp đơn, ứng tuyển', 'hire|v|thuê, tuyển', 'fire|v|sa thải', 'quit|v|nghỉ việc, bỏ',
      'promotion|n|sự thăng chức', 'experience|n|kinh nghiệm', 'skill|n|kỹ năng', 'responsible|adj|chịu trách nhiệm',
      'client|n|khách hàng', 'office|n|văn phòng', 'remote|adj|từ xa', 'shift|n|ca làm việc', 'overtime|n|làm thêm giờ',
      'company|n|công ty', 'business|n|kinh doanh; doanh nghiệp', 'report|n|báo cáo', 'presentation|n|bài thuyết trình',
      'team|n|đội, nhóm', 'goal|n|mục tiêu', 'feedback|n|phản hồi, góp ý', 'busy|adj|bận', 'employee|n|nhân viên', 'employer|n|chủ, người tuyển dụng'
    ],
    study: [
      'exam|n|kỳ thi', 'test|n|bài kiểm tra', 'homework|n|bài tập về nhà', 'assignment|n|bài tập (được giao)', 'grade|n|điểm; lớp',
      'subject|n|môn học', 'lesson|n|bài học', 'course|n|khóa học', 'degree|n|bằng cấp', 'university|n|đại học', 'college|n|cao đẳng, đại học',
      'teacher|n|giáo viên', 'student|n|học sinh, sinh viên', 'classmate|n|bạn cùng lớp', 'vocabulary|n|từ vựng', 'grammar|n|ngữ pháp',
      'pronunciation|n|phát âm', 'fluent|adj|trôi chảy', 'practice|v/n|luyện tập', 'review|v|ôn lại', 'memorize|v|học thuộc',
      'improve|v|cải thiện', 'mistake|n|lỗi sai', 'explain|v|giải thích', 'understand|v|hiểu', 'library|n|thư viện', 'scholarship|n|học bổng',
      'graduate|v|tốt nghiệp', 'knowledge|n|kiến thức', 'accent|n|giọng (vùng miền)', 'native speaker|n|người bản xứ', 'confident|adj|tự tin'
    ],
    health: [
      'doctor|n|bác sĩ', 'nurse|n|y tá', 'hospital|n|bệnh viện', 'clinic|n|phòng khám', 'pharmacy|n|hiệu thuốc', 'medicine|n|thuốc',
      'prescription|n|đơn thuốc', 'symptom|n|triệu chứng', 'fever|n|sốt', 'headache|n|đau đầu', 'stomachache|n|đau bụng', 'cough|n/v|ho',
      'sore throat|n|đau họng', 'cold|n|cảm lạnh', 'flu|n|cúm', 'pain|n|cơn đau', 'hurt|v|đau; làm đau', 'injury|n|chấn thương',
      'sick|adj|ốm', 'ill|adj|ốm', 'healthy|adj|khỏe mạnh', 'exercise|n/v|tập thể dục', 'diet|n|chế độ ăn', 'sleep|n/v|giấc ngủ; ngủ',
      'stress|n|căng thẳng', 'rest|n/v|nghỉ ngơi', 'appointment|n|lịch hẹn khám', 'gym|n|phòng tập', 'workout|n|buổi tập', 'tired|adj|mệt',
      'recover|v|hồi phục', 'dizzy|adj|chóng mặt'
    ],
    feelings: [
      'happy|adj|vui', 'sad|adj|buồn', 'angry|adj|giận', 'upset|adj|buồn bực', 'nervous|adj|lo lắng, hồi hộp', 'worried|adj|lo lắng',
      'excited|adj|hào hứng', 'bored|adj|chán', 'tired|adj|mệt', 'stressed|adj|căng thẳng', 'relaxed|adj|thư giãn', 'proud|adj|tự hào',
      'embarrassed|adj|ngượng', 'disappointed|adj|thất vọng', 'surprised|adj|ngạc nhiên', 'scared|adj|sợ', 'lonely|adj|cô đơn',
      'grateful|adj|biết ơn', 'jealous|adj|ghen tị', 'confused|adj|bối rối', 'amazing|adj|tuyệt vời', 'awesome|adj|tuyệt',
      'awful|adj|tệ', 'terrible|adj|kinh khủng', 'friendship|n|tình bạn', 'relationship|n|mối quan hệ', 'boyfriend|n|bạn trai',
      'girlfriend|n|bạn gái', 'married|adj|đã kết hôn', 'single|adj|độc thân', 'support|v/n|ủng hộ, hỗ trợ', 'trust|v/n|tin tưởng',
      'apologize|v|xin lỗi', 'appreciate|v|trân trọng, cảm kích', 'mood|n|tâm trạng', 'honest|adj|thành thật',
      'friendly|adj|thân thiện', 'polite|adj|lịch sự', 'rude|adj|thô lỗ', 'shy|adj|nhút nhát', 'miss|v|nhớ; lỡ'
    ],
    leisure: [
      'hobby|n|sở thích', 'movie|n|phim', 'film|n|phim', 'series|n|loạt phim', 'episode|n|tập phim', 'actor|n|diễn viên', 'concert|n|buổi hòa nhạc',
      'music|n|âm nhạc', 'song|n|bài hát', 'band|n|ban nhạc', 'game|n|trò chơi, trận đấu', 'match|n|trận đấu', 'team|n|đội',
      'hiking|n|đi bộ đường dài', 'hike|v/n|đi bộ đường dài', 'camping|n|cắm trại', 'fishing|n|câu cá', 'swimming|n|bơi lội',
      'cycling|n|đạp xe', 'painting|n|vẽ tranh', 'photography|n|nhiếp ảnh', 'party|n|bữa tiệc', 'festival|n|lễ hội', 'holiday|n|kỳ nghỉ',
      'vacation|n|kỳ nghỉ (Mỹ)', 'invite|v|mời', 'invitation|n|lời mời', 'outdoors|adv|ngoài trời', 'view|n|quang cảnh',
      'crowd|n|đám đông', 'crowded|adj|đông đúc', 'fun|adj/n|vui; niềm vui', 'relax|v|thư giãn', 'free time|n|thời gian rảnh',
      'novel|n|tiểu thuyết', 'museum|n|bảo tàng', 'gallery|n|phòng tranh', 'ticket|n|vé', 'favorite|adj|yêu thích', 'favourite|adj|yêu thích'
    ],
    tech: [
      'phone|n|điện thoại', 'laptop|n|máy tính xách tay', 'app|n|ứng dụng', 'website|n|trang web', 'password|n|mật khẩu',
      'account|n|tài khoản', 'download|v|tải xuống', 'upload|v|tải lên', 'update|v/n|cập nhật', 'install|v|cài đặt', 'charge|v|sạc',
      'battery|n|pin', 'screen|n|màn hình', 'wifi|n|wifi', 'internet|n|mạng internet', 'signal|n|sóng, tín hiệu', 'message|n|tin nhắn',
      'text|v|nhắn tin', 'email|n|thư điện tử', 'social media|n|mạng xã hội', 'post|v/n|đăng; bài đăng', 'video|n|video',
      'channel|n|kênh', 'subscribe|v|đăng ký theo dõi', 'comment|n/v|bình luận', 'device|n|thiết bị', 'software|n|phần mềm',
      'computer|n|máy tính', 'online|adj|trực tuyến', 'offline|adj|ngoại tuyến', 'search|v|tìm kiếm', 'click|v|nhấp chuột', 'link|n|đường dẫn'
    ],
    nature: [
      'weather|n|thời tiết', 'forecast|n|dự báo', 'sunny|adj|nắng', 'cloudy|adj|nhiều mây', 'rainy|adj|có mưa', 'windy|adj|có gió',
      'foggy|adj|có sương mù', 'storm|n|bão', 'thunder|n|sấm', 'lightning|n|chớp', 'snow|n/v|tuyết', 'humid|adj|ẩm ướt',
      'temperature|n|nhiệt độ', 'degree|n|độ', 'freezing|adj|lạnh cóng', 'chilly|adj|se lạnh', 'warm|adj|ấm', 'season|n|mùa',
      'spring|n|mùa xuân', 'summer|n|mùa hè', 'autumn|n|mùa thu', 'winter|n|mùa đông', 'umbrella|n|ô, dù',
      'mountain|n|núi', 'river|n|sông', 'lake|n|hồ', 'forest|n|rừng', 'ocean|n|đại dương', 'island|n|hòn đảo', 'environment|n|môi trường',
      'pollution|n|ô nhiễm', 'climate|n|khí hậu', 'sunrise|n|bình minh', 'sunset|n|hoàng hôn'
    ],
    general: [
      'actually|adv|thực ra', 'probably|adv|có lẽ', 'definitely|adv|chắc chắn', 'basically|adv|về cơ bản', 'especially|adv|đặc biệt là',
      'lately|adv|dạo gần đây', 'recently|adv|gần đây', 'usually|adv|thường thường', 'sometimes|adv|thỉnh thoảng', 'rarely|adv|hiếm khi',
      'honestly|adv|thành thật mà nói', 'seriously|adv|nghiêm túc đấy', 'exactly|adv|chính xác', 'perfect|adj|hoàn hảo',
      'convenient|adj|tiện lợi', 'comfortable|adj|thoải mái', 'available|adj|có sẵn; rảnh', 'necessary|adj|cần thiết', 'important|adj|quan trọng',
      'opinion|n|ý kiến', 'idea|n|ý tưởng', 'problem|n|vấn đề', 'decision|n|quyết định', 'decide|v|quyết định', 'suggest|v|gợi ý',
      'recommend|v|giới thiệu, khuyên dùng', 'agree|v|đồng ý', 'disagree|v|không đồng ý', 'mention|v|nhắc đến', 'prefer|v|thích hơn',
      'avoid|v|tránh', 'bring|v|mang theo', 'invite|v|mời', 'difficult|adj|khó', 'easy|adj|dễ', 'early|adj/adv|sớm', 'late|adj/adv|muộn',
      'ready|adj|sẵn sàng', 'pump|n|lần bơm (siro)'
    ]
  };

  var PHRASES = [
    ["how's it going", 'Dạo này thế nào?', 'general', "how(?:'s| is) it going"],
    ["what's up", 'Có chuyện gì vậy? / Khỏe không?', 'general', "what(?:'s| is) up"],
    ['nice to meet you', 'Rất vui được gặp bạn', 'general'],
    ["I'm not sure", 'Tôi không chắc', 'general', "I(?:'m| am) not sure"],
    ['it depends', 'Còn tùy', 'general'],
    ['by the way', 'Nhân tiện', 'general'],
    ['to be honest', 'Thành thật mà nói', 'general'],
    ['kind of', 'Kiểu như, hơi hơi', 'general'],
    ['a little bit', 'Một chút', 'general'],
    ['no problem', 'Không sao, không có gì', 'general'],
    ['no worries', 'Đừng lo, không sao', 'general'],
    ['sounds good', 'Nghe được đấy', 'general', '(?:that )?sounds? (?:good|great|fun)'],
    ['that makes sense', 'Nghe hợp lý', 'general', 'makes? sense'],
    ['I see', 'Tôi hiểu rồi', 'general'],
    ['got it', 'Hiểu rồi', 'general'],
    ['never mind', 'Không sao, bỏ qua đi', 'general'],
    ['take care', 'Giữ gìn sức khỏe nhé', 'general'],
    ['see you later', 'Gặp lại sau', 'general', 'see you (?:later|soon|tomorrow|then)'],
    ['for sure', 'Chắc chắn rồi', 'general'],
    ["it's up to you", 'Tùy bạn', 'general', 'up to you'],
    ['let me know', 'Cho tôi biết', 'general', 'let (?:me|you|us|him|her|them) know'],
    ['hold on', 'Chờ một chút', 'general'],
    ['go ahead', 'Cứ tự nhiên, làm đi', 'general'],
    ['of course', 'Tất nhiên', 'general'],
    ['in the end', 'Cuối cùng thì', 'general'],
    ['on the other hand', 'Mặt khác', 'general'],
    ['for example', 'Ví dụ', 'general'],
    ['at the moment', 'Hiện giờ', 'general'],
    ['right now', 'Ngay bây giờ', 'general'],
    ['as soon as possible', 'Càng sớm càng tốt', 'general'],
    ["can't wait", 'Nóng lòng, rất mong', 'feelings', "can(?:'t|not) wait"],
    ['look forward to', 'Mong chờ', 'feelings', 'look(?:s|ed|ing)? forward to'],
    ['feel like', 'Muốn, có hứng (làm gì)', 'feelings', 'fe(?:el|els|eling|lt) like'],
    ['be into', 'Mê, thích', 'feelings', "(?:am|is|are|was|were|'m|'re|'s|be) (?:really )?into"],
    ['get along with', 'Hòa hợp với', 'feelings', 'g(?:et|ets|ot|etting) along'],
    ['keep in touch', 'Giữ liên lạc', 'feelings', '(?:keep|keeps|kept|stay|stayed) in touch'],
    ['catch up', 'Gặp lại hàn huyên; bắt kịp', 'feelings', 'catch(?:es|ing)? up|caught up'],
    ['hang out', 'Đi chơi, tụ tập', 'leisure', 'hang(?:s|ing)? out|hung out'],
    ['have fun', 'Vui vẻ nhé', 'leisure', '(?:have|has|had|having) (?:so much |a lot of )?fun'],
    ['take a break', 'Nghỉ giải lao', 'work', '(?:take|takes|took|taking) a break'],
    ['take a photo', 'Chụp ảnh', 'leisure', '(?:take|takes|took|taking) (?:a )?(?:photo|picture)s?'],
    ['figure out', 'Tìm ra, hiểu ra', 'general', 'figur(?:e|es|ed|ing) (?:\\w+ )?out'],
    ['find out', 'Phát hiện, tìm hiểu', 'general', '(?:find|finds|found|finding) out'],
    ['look for', 'Tìm kiếm', 'general', 'look(?:s|ed|ing)? for'],
    ['look after', 'Chăm sóc', 'daily', 'look(?:s|ed|ing)? after'],
    ['give up', 'Từ bỏ', 'general', '(?:give|gives|gave|given|giving) up'],
    ['pick up', 'Đón; nhặt lên; học lỏm', 'daily', 'pick(?:s|ed|ing)? (?:\\w+ )?up'],
    ['set up', 'Thiết lập, cài đặt', 'tech', '(?:set|sets|setting) (?:\\w+ )?up'],
    ['turn on', 'Bật', 'tech', 'turn(?:s|ed|ing)? (?:\\w+ )?on'],
    ['turn off', 'Tắt', 'tech', 'turn(?:s|ed|ing)? (?:\\w+ )?off'],
    ['sleep in', 'Ngủ nướng', 'daily', '(?:sleep|sleeps|slept|sleeping) in'],
    ['wake up', 'Thức dậy', 'daily', '(?:wake|wakes|woke|waking|woken) up'],
    ['get up', 'Ra khỏi giường, đứng dậy', 'daily', '(?:get|gets|got|getting) up'],
    ['work out', 'Tập thể dục; giải quyết được', 'health', 'work(?:s|ed|ing)? out'],
    ['run out of', 'Hết (cái gì)', 'daily', '(?:run|runs|ran|running) out of'],
    ['come up with', 'Nghĩ ra', 'work', '(?:come|comes|came|coming) up with'],
    ['make sure', 'Đảm bảo', 'general', '(?:make|makes|made|making) sure'],
    ['on time', 'Đúng giờ', 'work'],
    ['running late', 'Đang bị muộn', 'daily', "(?:'m|am|is|are|'re|'s) (?:\\w+ )?running (?:a bit |a little )?late"],
    ['check in', 'Làm thủ tục nhận phòng/lên máy bay', 'travel', 'check(?:s|ed|ing)? in\\b'],
    ['check out', 'Trả phòng; xem thử', 'travel', 'check(?:s|ed|ing)? (?:\\w+ )?out'],
    ['fill out', 'Điền (đơn)', 'work', 'fill(?:s|ed|ing)? (?:\\w+ )?out'],
    ['sign up', 'Đăng ký', 'tech', 'sign(?:s|ed|ing)? up'],
    ['call back', 'Gọi lại', 'work', 'call(?:s|ed|ing)? (?:\\w+ )?back'],
    ['to go', 'Mang đi (đồ ăn uống)', 'food', '(?:for here or )?to go,? please|or to go'],
    ['for here', 'Dùng tại chỗ', 'food', 'for here'],
    ['pay by card', 'Trả bằng thẻ', 'shopping', 'pay(?:ing)? (?:by|with) (?:card|credit card|cash)'],
    ['give me a hand', 'Giúp tôi một tay', 'general', 'give (?:me|you|us) a hand'],
    ['what do you do', 'Bạn làm nghề gì?', 'work', 'what do you do(?: for a living)?\\?'],
    ['how much is it', 'Cái này bao nhiêu tiền?', 'shopping', 'how much (?:is|are|does|do)'],
    ['have a nice day', 'Chúc một ngày tốt lành', 'general', 'have a (?:nice|good|great) (?:day|weekend|time|evening)']
  ];

  var list = [];
  Object.keys(WORDS).forEach(function (topic) {
    WORDS[topic].forEach(function (s) {
      var p = s.split('|');
      list.push({ w: p[0], pos: p[1], vi: p[2], topic: topic });
    });
  });

  Y.TOPICS = TOPICS;
  Y.VOCAB = {
    words: list,
    phrases: PHRASES.map(function (p) { return { w: p[0], vi: p[1], topic: p[2], re: p[3] || null, pos: 'cụm' }; })
  };
})(window.YTL);
