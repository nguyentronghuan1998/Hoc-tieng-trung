# Tạo data/english.json: python3 tools/build-english.py data/english.json
import json,sys
L=[]
def les(id,title,desc,words,sents):
    L.append({"id":id,"title":title,"desc":desc,
      "words":[{"w":a,"ipa":b,"v":c} for a,b,c in words],
      "sentences":[{"e":a,"v":b} for a,b in sents]})
les("t-01","Chào hỏi","Chào, tạm biệt, cảm ơn, giới thiệu tên",[
("hello","/həˈloʊ/","xin chào"),("hi","/haɪ/","chào (thân mật)"),("goodbye","/ˌɡʊdˈbaɪ/","tạm biệt"),("bye","/baɪ/","tạm biệt (thân mật)"),
("good morning","/ɡʊd ˈmɔːrnɪŋ/","chào buổi sáng"),("good night","/ɡʊd ˈnaɪt/","chúc ngủ ngon"),("thank you","/ˈθæŋk juː/","cảm ơn"),
("please","/pliːz/","làm ơn, xin vui lòng"),("sorry","/ˈsɑːri/","xin lỗi"),("yes","/jes/","vâng, có"),("no","/noʊ/","không"),("name","/neɪm/","tên")],
[("Hello, my name is Lan.","Xin chào, tôi tên là Lan."),("What is your name?","Bạn tên là gì?"),("Nice to meet you.","Rất vui được gặp bạn."),("Thank you very much.","Cảm ơn bạn rất nhiều."),("How are you? I am fine.","Bạn khỏe không? Tôi khỏe.")])
les("t-02","Số đếm","Số từ 1 đến 20 và hỏi tuổi",[
("one","/wʌn/","một"),("two","/tuː/","hai"),("three","/θriː/","ba"),("four","/fɔːr/","bốn"),("five","/faɪv/","năm"),("six","/sɪks/","sáu"),
("seven","/ˈsevən/","bảy"),("eight","/eɪt/","tám"),("nine","/naɪn/","chín"),("ten","/ten/","mười"),("twelve","/twelv/","mười hai"),("twenty","/ˈtwenti/","hai mươi")],
[("How old are you?","Bạn bao nhiêu tuổi?"),("I am twenty years old.","Tôi hai mươi tuổi."),("I have two brothers.","Tôi có hai anh em trai."),("My phone number is nine five three.","Số điện thoại của tôi là chín năm ba.")])
les("t-03","Gia đình","Bố mẹ, anh chị em, nói về gia đình",[
("family","/ˈfæməli/","gia đình"),("father","/ˈfɑːðər/","bố"),("mother","/ˈmʌðər/","mẹ"),("brother","/ˈbrʌðər/","anh/em trai"),("sister","/ˈsɪstər/","chị/em gái"),
("son","/sʌn/","con trai"),("daughter","/ˈdɔːtər/","con gái"),("husband","/ˈhʌzbənd/","chồng"),("wife","/waɪf/","vợ"),("baby","/ˈbeɪbi/","em bé"),
("grandfather","/ˈɡrænfɑːðər/","ông"),("grandmother","/ˈɡrænmʌðər/","bà")],
[("This is my family.","Đây là gia đình tôi."),("My mother is a teacher.","Mẹ tôi là giáo viên."),("I have one sister.","Tôi có một chị/em gái."),("Do you have any brothers?","Bạn có anh em trai không?")])
les("t-04","Màu sắc và đồ vật","Màu sắc, đồ dùng quanh mình",[
("red","/red/","màu đỏ"),("blue","/bluː/","màu xanh dương"),("green","/ɡriːn/","màu xanh lá"),("yellow","/ˈjeloʊ/","màu vàng"),("black","/blæk/","màu đen"),
("white","/waɪt/","màu trắng"),("book","/bʊk/","quyển sách"),("pen","/pen/","cái bút"),("bag","/bæɡ/","cái túi, cặp"),("phone","/foʊn/","điện thoại"),
("table","/ˈteɪbəl/","cái bàn"),("chair","/tʃer/","cái ghế")],
[("What color is it?","Nó màu gì?"),("My bag is black.","Cặp của tôi màu đen."),("This is a red pen.","Đây là một cái bút đỏ."),("The book is on the table.","Quyển sách ở trên bàn.")])
les("t-05","Đồ ăn và đồ uống","Gọi món, nói món mình thích",[
("water","/ˈwɔːtər/","nước"),("rice","/raɪs/","cơm, gạo"),("bread","/bred/","bánh mì"),("egg","/eɡ/","quả trứng"),("chicken","/ˈtʃɪkɪn/","thịt gà, con gà"),
("fish","/fɪʃ/","cá"),("apple","/ˈæpəl/","quả táo"),("milk","/mɪlk/","sữa"),("coffee","/ˈkɔːfi/","cà phê"),("tea","/tiː/","trà"),
("eat","/iːt/","ăn"),("drink","/drɪŋk/","uống")],
[("I am hungry.","Tôi đói."),("I would like a cup of coffee.","Tôi muốn một cốc cà phê."),("Do you like fish?","Bạn có thích cá không?"),("I eat rice every day.","Tôi ăn cơm mỗi ngày.")])
les("t-06","Thời gian","Giờ, ngày trong tuần, hôm nay, ngày mai",[
("time","/taɪm/","thời gian, giờ"),("day","/deɪ/","ngày"),("week","/wiːk/","tuần"),("today","/təˈdeɪ/","hôm nay"),("tomorrow","/təˈmɑːroʊ/","ngày mai"),
("yesterday","/ˈjestərdeɪ/","hôm qua"),("Monday","/ˈmʌndeɪ/","thứ Hai"),("Friday","/ˈfraɪdeɪ/","thứ Sáu"),("Sunday","/ˈsʌndeɪ/","Chủ nhật"),
("morning","/ˈmɔːrnɪŋ/","buổi sáng"),("evening","/ˈiːvnɪŋ/","buổi tối"),("o'clock","/əˈklɑːk/","giờ (đúng)")],
[("What time is it?","Mấy giờ rồi?"),("It is seven o'clock.","Bây giờ là bảy giờ."),("Today is Monday.","Hôm nay là thứ Hai."),("See you tomorrow.","Hẹn gặp lại ngày mai.")])
les("t-07","Nhà cửa","Phòng trong nhà, nơi bạn sống",[
("house","/haʊs/","ngôi nhà"),("home","/hoʊm/","nhà (tổ ấm)"),("room","/ruːm/","căn phòng"),("kitchen","/ˈkɪtʃɪn/","nhà bếp"),("bedroom","/ˈbedruːm/","phòng ngủ"),
("bathroom","/ˈbæθruːm/","phòng tắm"),("door","/dɔːr/","cửa ra vào"),("window","/ˈwɪndoʊ/","cửa sổ"),("bed","/bed/","cái giường"),("live","/lɪv/","sống, ở"),
("city","/ˈsɪti/","thành phố"),("street","/striːt/","đường phố")],
[("Where do you live?","Bạn sống ở đâu?"),("I live in Hanoi.","Tôi sống ở Hà Nội."),("My house has three rooms.","Nhà tôi có ba phòng."),("Please close the door.","Làm ơn đóng cửa lại.")])
les("t-08","Hoạt động hằng ngày","Động từ thường dùng mỗi ngày",[
("go","/ɡoʊ/","đi"),("come","/kʌm/","đến"),("work","/wɜːrk/","làm việc"),("study","/ˈstʌdi/","học"),("read","/riːd/","đọc"),
("write","/raɪt/","viết"),("speak","/spiːk/","nói"),("listen","/ˈlɪsən/","nghe"),("sleep","/sliːp/","ngủ"),("wake up","/weɪk ʌp/","thức dậy"),
("school","/skuːl/","trường học"),("every day","/ˈevri deɪ/","mỗi ngày")],
[("I wake up at six o'clock.","Tôi thức dậy lúc sáu giờ."),("She goes to school every day.","Cô ấy đi học mỗi ngày."),("I study English in the evening.","Tôi học tiếng Anh vào buổi tối."),("Can you speak English?","Bạn có nói được tiếng Anh không?")])
les("t-09","Mua sắm","Hỏi giá, mua hàng",[
("buy","/baɪ/","mua"),("sell","/sel/","bán"),("shop","/ʃɑːp/","cửa hàng"),("market","/ˈmɑːrkɪt/","chợ"),("money","/ˈmʌni/","tiền"),
("price","/praɪs/","giá"),("cheap","/tʃiːp/","rẻ"),("expensive","/ɪkˈspensɪv/","đắt"),("big","/bɪɡ/","to, lớn"),("small","/smɔːl/","nhỏ"),
("shirt","/ʃɜːrt/","áo sơ mi"),("shoes","/ʃuːz/","đôi giày")],
[("How much is this?","Cái này bao nhiêu tiền?"),("It is too expensive.","Nó đắt quá."),("I want to buy a new shirt.","Tôi muốn mua một cái áo mới."),("Do you have a smaller size?","Bạn có cỡ nhỏ hơn không?")])
les("t-10","Thời tiết và cảm xúc","Nói về trời và cảm giác của bạn",[
("weather","/ˈweðər/","thời tiết"),("hot","/hɑːt/","nóng"),("cold","/koʊld/","lạnh"),("rain","/reɪn/","mưa"),("sunny","/ˈsʌni/","nắng"),
("happy","/ˈhæpi/","vui"),("sad","/sæd/","buồn"),("tired","/ˈtaɪərd/","mệt"),("hungry","/ˈhʌŋɡri/","đói"),("good","/ɡʊd/","tốt"),
("bad","/bæd/","tệ, xấu"),("very","/ˈveri/","rất")],
[("How is the weather today?","Hôm nay thời tiết thế nào?"),("It is very hot today.","Hôm nay trời rất nóng."),("I am tired.","Tôi mệt."),("I am very happy to see you.","Tôi rất vui được gặp bạn.")])
les("t-11","Hỏi đường","Hỏi và chỉ đường, phương tiện đi lại",[
("where","/wer/","ở đâu"),("left","/left/","bên trái"),("right","/raɪt/","bên phải"),("straight","/streɪt/","thẳng"),("near","/nɪr/","gần"),
("far","/fɑːr/","xa"),("turn","/tɜːrn/","rẽ"),("bus","/bʌs/","xe buýt"),("taxi","/ˈtæksi/","taxi"),("station","/ˈsteɪʃən/","nhà ga, trạm"),
("hospital","/ˈhɑːspɪtəl/","bệnh viện"),("map","/mæp/","bản đồ")],
[("Excuse me, where is the station?","Xin lỗi, nhà ga ở đâu?"),("Go straight and turn left.","Đi thẳng rồi rẽ trái."),("Is it far from here?","Chỗ đó có xa đây không?"),("It is near the market.","Nó ở gần chợ.")])
les("t-12","Ở nhà hàng","Gọi món, thanh toán",[
("restaurant","/ˈrestərɑːnt/","nhà hàng"),("menu","/ˈmenjuː/","thực đơn"),("order","/ˈɔːrdər/","gọi món"),("waiter","/ˈweɪtər/","người phục vụ"),("bill","/bɪl/","hóa đơn"),
("delicious","/dɪˈlɪʃəs/","ngon"),("spicy","/ˈspaɪsi/","cay"),("sweet","/swiːt/","ngọt"),("salt","/sɔːlt/","muối"),("beef","/biːf/","thịt bò"),
("noodles","/ˈnuːdəlz/","mì, phở, bún"),("table for two","/ˈteɪbəl fər tuː/","bàn cho hai người")],
[("Can I see the menu, please?","Cho tôi xem thực đơn được không?"),("I would like to order now.","Tôi muốn gọi món bây giờ."),("Not too spicy, please.","Làm ơn đừng cay quá."),("Can I have the bill, please?","Cho tôi xin hóa đơn.")])
les("t-13","Du lịch và khách sạn","Đặt phòng, sân bay, hộ chiếu",[
("travel","/ˈtrævəl/","du lịch, đi lại"),("hotel","/hoʊˈtel/","khách sạn"),("airport","/ˈerpɔːrt/","sân bay"),("ticket","/ˈtɪkɪt/","vé"),("passport","/ˈpæspɔːrt/","hộ chiếu"),
("plane","/pleɪn/","máy bay"),("booking","/ˈbʊkɪŋ/","đặt chỗ"),("key","/kiː/","chìa khóa"),("check in","/tʃek ɪn/","nhận phòng, làm thủ tục"),("beach","/biːtʃ/","bãi biển"),
("photo","/ˈfoʊtoʊ/","bức ảnh"),("luggage","/ˈlʌɡɪdʒ/","hành lý")],
[("I have a booking for two nights.","Tôi đã đặt phòng hai đêm."),("Where can I buy a ticket?","Tôi có thể mua vé ở đâu?"),("Can you take a photo of us?","Bạn chụp giúp chúng tôi một tấm ảnh được không?"),("My flight is at nine o'clock.","Chuyến bay của tôi lúc chín giờ.")])
les("t-14","Công việc","Nghề nghiệp, văn phòng, cuộc họp",[
("job","/dʒɑːb/","công việc, nghề"),("office","/ˈɔːfɪs/","văn phòng"),("company","/ˈkʌmpəni/","công ty"),("boss","/bɔːs/","sếp"),("meeting","/ˈmiːtɪŋ/","cuộc họp"),
("email","/ˈiːmeɪl/","thư điện tử"),("busy","/ˈbɪzi/","bận"),("teacher","/ˈtiːtʃər/","giáo viên"),("doctor","/ˈdɑːktər/","bác sĩ"),("engineer","/ˌendʒɪˈnɪr/","kỹ sư"),
("student","/ˈstuːdənt/","học sinh, sinh viên"),("colleague","/ˈkɑːliːɡ/","đồng nghiệp")],
[("What do you do?","Bạn làm nghề gì?"),("I am an engineer.","Tôi là kỹ sư."),("I have a meeting at ten.","Tôi có cuộc họp lúc mười giờ."),("I will send you an email.","Tôi sẽ gửi email cho bạn.")])
# ---- Kho chủ đề mới (học theo CỤM TỪ và MẪU CÂU thông dụng): mở dần, mỗi khi học xong 1 bài thì mở thêm 1 chủ đề. Thêm chủ đề mới vào CUỐI danh sách. ----
T=[]
def top(id,title,desc,words,sents):
    les(id,title,desc,words,sents);T.append(L.pop())
top("m-01","Cơ thể","Nói chỗ bị đau, rửa tay, đánh răng",[
("have a headache","/hæv ə ˈhedeɪk/","bị đau đầu"),("have a stomachache","/hæv ə ˈstʌməkeɪk/","bị đau bụng"),("my back hurts","/maɪ bæk hɜːrt/","tôi đau lưng"),("wash your hands","/wɑːʃ jʊr hændz/","rửa tay"),
("brush your teeth","/brʌʃ jʊr tiːθ/","đánh răng"),("close your eyes","/kloʊz jʊr aɪz/","nhắm mắt lại"),("long hair","/lɔːŋ her/","tóc dài"),("feel better","/fiːl ˈbetər/","thấy đỡ hơn")],
[("I have a headache.","Tôi bị đau đầu."),("Wash your hands before eating.","Rửa tay trước khi ăn."),("Brush your teeth twice a day.","Đánh răng hai lần một ngày."),("My back hurts.","Tôi đau lưng."),("She has long black hair.","Cô ấy có mái tóc đen dài."),("I hope you feel better soon.","Mong bạn sớm khỏe lại.")])
top("m-02","Động vật","Nuôi thú cưng, đi sở thú",[
("have a pet","/hæv ə pet/","nuôi thú cưng"),("walk the dog","/wɔːk ðə dɔːɡ/","dắt chó đi dạo"),("feed the cat","/fiːd ðə kæt/","cho mèo ăn"),("go to the zoo","/ɡoʊ tə ðə zuː/","đi sở thú"),
("so cute","/soʊ kjuːt/","dễ thương quá"),("afraid of dogs","/əˈfreɪd əv dɔːɡz/","sợ chó"),("a lot of birds","/ə lɑːt əv bɜːrdz/","rất nhiều chim"),("take care of","/teɪk ker əv/","chăm sóc")],
[("Do you have a pet?","Bạn có nuôi thú cưng không?"),("I walk the dog every evening.","Tối nào tôi cũng dắt chó đi dạo."),("Can you feed the cat?","Bạn cho mèo ăn giúp được không?"),("Let's go to the zoo this Sunday.","Chủ nhật này mình đi sở thú nhé."),("Your puppy is so cute!","Chú cún của bạn dễ thương quá!"),("Who takes care of your dog?","Ai chăm sóc con chó của bạn?")])
top("m-03","Sở thích","Lúc rảnh làm gì, rủ xem phim, nói điều mình giỏi",[
("listen to music","/ˈlɪsən tə ˈmjuːzɪk/","nghe nhạc"),("watch a movie","/wɑːtʃ ə ˈmuːvi/","xem phim"),("play games","/pleɪ ɡeɪmz/","chơi game"),("play the guitar","/pleɪ ðə ɡɪˈtɑːr/","chơi ghi-ta"),
("go camping","/ɡoʊ ˈkæmpɪŋ/","đi cắm trại"),("in my free time","/ɪn maɪ friː taɪm/","lúc rảnh của tôi"),("be good at","/bi ɡʊd æt/","giỏi về"),("be into","/bi ˈɪntuː/","mê, rất thích")],
[("What do you do in your free time?","Bạn làm gì lúc rảnh?"),("I like listening to music.","Tôi thích nghe nhạc."),("Let's watch a movie tonight.","Tối nay mình xem phim nhé."),("My sister is good at drawing.","Chị tôi vẽ giỏi."),("I'm really into football.","Tôi rất mê bóng đá."),("We go camping every summer.","Mùa hè nào chúng tôi cũng đi cắm trại.")])
top("m-04","Thể thao","Rủ chơi thể thao, hỏi thắng thua",[
("go running","/ɡoʊ ˈrʌnɪŋ/","đi chạy bộ"),("go swimming","/ɡoʊ ˈswɪmɪŋ/","đi bơi"),("play football","/pleɪ ˈfʊtbɔːl/","đá bóng"),("work out","/wɜːrk aʊt/","tập thể dục"),
("watch the match","/wɑːtʃ ðə mætʃ/","xem trận đấu"),("win the game","/wɪn ðə ɡeɪm/","thắng trận"),("stay healthy","/steɪ ˈhelθi/","giữ sức khỏe"),("three times a week","/θriː taɪmz ə wiːk/","ba lần một tuần")],
[("Do you like sports?","Bạn có thích thể thao không?"),("I work out three times a week.","Tôi tập thể dục ba lần một tuần."),("Let's play football after school.","Tan học mình đá bóng nhé."),("Who won the match?","Ai thắng trận đấu?"),("Our team won the game!","Đội chúng tôi thắng rồi!"),("Running helps me stay healthy.","Chạy bộ giúp tôi giữ sức khỏe.")])
top("m-05","Quần áo","Thử đồ, hỏi cỡ, khen người khác",[
("try it on","/traɪ ɪt ɑːn/","thử nó"),("too big","/tuː bɪɡ/","to quá"),("a smaller size","/ə ˈsmɔːlər saɪz/","cỡ nhỏ hơn"),("fits well","/fɪts wel/","vừa vặn"),
("put on","/pʊt ɑːn/","mặc vào"),("take off","/teɪk ɔːf/","cởi ra"),("on sale","/ɑːn seɪl/","đang giảm giá"),("looks good on you","/lʊks ɡʊd ɑːn juː/","hợp với bạn")],
[("Can I try it on?","Tôi thử được không?"),("It's too big for me.","Nó to quá với tôi."),("Do you have a smaller size?","Bạn có cỡ nhỏ hơn không?"),("Put on your jacket. It's cold.","Mặc áo khoác vào. Trời lạnh đấy."),("These shoes are on sale.","Đôi giày này đang giảm giá."),("That dress looks good on you.","Chiếc váy đó hợp với bạn lắm.")])
top("m-06","Phương tiện","Đi lại bằng gì, xuống xe, tắc đường",[
("take the bus","/teɪk ðə bʌs/","đi xe buýt"),("by motorbike","/baɪ ˈmoʊtərbaɪk/","bằng xe máy"),("ride a bike","/raɪd ə baɪk/","đạp xe"),("on foot","/ɑːn fʊt/","đi bộ"),
("get off","/ɡet ɔːf/","xuống xe"),("traffic jam","/ˈtræfɪk dʒæm/","tắc đường"),("be late","/bi leɪt/","đến muộn"),("miss the train","/mɪs ðə treɪn/","lỡ tàu")],
[("How do you go to work?","Bạn đi làm bằng gì?"),("I go to work by motorbike.","Tôi đi làm bằng xe máy."),("Where should I get off?","Tôi nên xuống xe ở đâu?"),("Sorry, I'm late. There was a traffic jam.","Xin lỗi tôi đến muộn. Đường bị tắc."),("I go to school on foot.","Tôi đi bộ đến trường."),("Hurry up, or we will miss the train.","Nhanh lên, không là lỡ tàu đấy.")])
top("m-07","Ở trường","Hỏi thầy cô, nhờ nói lại, làm bài, thi cử",[
("do homework","/duː ˈhoʊmwɜːrk/","làm bài tập về nhà"),("ask a question","/æsk ə ˈkwestʃən/","đặt câu hỏi"),("say it again","/seɪ ɪt əˈɡen/","nói lại"),("take an exam","/teɪk ən ɪɡˈzæm/","làm bài thi"),
("pass the exam","/pæs ði ɪɡˈzæm/","thi đỗ"),("study for","/ˈstʌdi fɔːr/","ôn bài cho"),("look it up","/lʊk ɪt ʌp/","tra cứu"),("pay attention","/peɪ əˈtenʃən/","chú ý")],
[("Can I ask a question?","Em hỏi một câu được không ạ?"),("Could you say it again, please?","Thầy cô nói lại được không ạ?"),("Did you do your homework?","Bạn làm bài tập về nhà chưa?"),("I need to study for the exam.","Tôi phải ôn thi."),("Look it up in the dictionary.","Tra trong từ điển đi."),("I hope you pass the exam.","Chúc bạn thi đỗ.")])
top("m-08","Điện thoại và mạng","Xin số, nhắn tin, gọi lại, sạc pin",[
("make a call","/meɪk ə kɔːl/","gọi điện"),("send a message","/send ə ˈmesɪdʒ/","gửi tin nhắn"),("call you back","/kɔːl juː bæk/","gọi lại cho bạn"),("charge my phone","/tʃɑːrdʒ maɪ foʊn/","sạc điện thoại"),
("battery is low","/ˈbætəri ɪz loʊ/","sắp hết pin"),("Wi-Fi password","/ˈwaɪ faɪ ˈpæswɜːrd/","mật khẩu Wi-Fi"),("video call","/ˈvɪdioʊ kɔːl/","gọi video"),("phone number","/foʊn ˈnʌmbər/","số điện thoại")],
[("What is the Wi-Fi password?","Mật khẩu Wi-Fi là gì?"),("My battery is low.","Điện thoại tôi sắp hết pin."),("Can I charge my phone here?","Tôi sạc điện thoại ở đây được không?"),("I'll call you back later.","Lát nữa tôi gọi lại cho bạn."),("Send me a message when you arrive.","Đến nơi thì nhắn tin cho tôi nhé."),("What's your phone number?","Số điện thoại của bạn là gì?")])
top("m-09","Cảm xúc","Hỏi thăm, an ủi, động viên",[
("don't worry","/doʊnt ˈwɜːri/","đừng lo"),("calm down","/kɑːm daʊn/","bình tĩnh lại"),("I'm so happy","/aɪm soʊ ˈhæpi/","tôi vui quá"),("feel nervous","/fiːl ˈnɜːrvəs/","thấy hồi hộp"),
("I'm proud of you","/aɪm praʊd əv juː/","tôi tự hào về bạn"),("what's wrong","/wʌts rɔːŋ/","có chuyện gì vậy"),("cheer up","/tʃɪr ʌp/","vui lên nào"),("that's great","/ðæts ɡreɪt/","tuyệt quá")],
[("What's wrong? You look sad.","Có chuyện gì vậy? Trông bạn buồn thế."),("Don't worry, everything is OK.","Đừng lo, mọi thứ ổn cả."),("Calm down and tell me.","Bình tĩnh rồi kể tôi nghe."),("I feel nervous before the exam.","Trước kỳ thi tôi thấy hồi hộp."),("Cheer up! Tomorrow will be better.","Vui lên nào! Ngày mai sẽ tốt hơn."),("I'm proud of you.","Tôi tự hào về bạn.")])
top("m-10","Bốn mùa và thiên nhiên","Mùa yêu thích, trời lạnh dần, dự báo thời tiết",[
("in winter","/ɪn ˈwɪntər/","vào mùa đông"),("it's snowing","/ɪts ˈsnoʊɪŋ/","tuyết đang rơi"),("it's windy","/ɪts ˈwɪndi/","trời có gió"),("getting colder","/ˈɡetɪŋ ˈkoʊldər/","đang lạnh dần"),
("favorite season","/ˈfeɪvərɪt ˈsiːzən/","mùa yêu thích"),("weather forecast","/ˈweðər ˈfɔːrkæst/","dự báo thời tiết"),("take an umbrella","/teɪk ən ʌmˈbrelə/","mang ô"),("climb a mountain","/klaɪm ə ˈmaʊntən/","leo núi")],
[("What's your favorite season?","Mùa yêu thích của bạn là gì?"),("It often snows in winter.","Mùa đông trời thường có tuyết."),("It's getting colder.","Trời đang lạnh dần."),("The weather forecast says it will rain.","Dự báo nói trời sẽ mưa."),("Take an umbrella with you.","Mang theo ô nhé."),("We climbed a mountain last summer.","Hè năm ngoái chúng tôi đã leo núi.")])
top("m-11","Nấu ăn","Nấu bữa tối, nêm nếm, khen món ăn",[
("cook dinner","/kʊk ˈdɪnər/","nấu bữa tối"),("boil the water","/bɔɪl ðə ˈwɔːtər/","đun sôi nước"),("cut the vegetables","/kʌt ðə ˈvedʒtəbəlz/","cắt rau"),("fry an egg","/fraɪ ən eɡ/","rán trứng"),
("add some salt","/æd səm sɔːlt/","thêm chút muối"),("set the table","/set ðə ˈteɪbəl/","bày bàn ăn"),("taste good","/teɪst ɡʊd/","ngon"),("too salty","/tuː ˈsɔːlti/","mặn quá")],
[("Can you help me cook dinner?","Bạn giúp tôi nấu bữa tối được không?"),("Boil the water first.","Đun sôi nước trước."),("Cut the vegetables into small pieces.","Cắt rau thành miếng nhỏ."),("Add some salt, please.","Thêm chút muối nhé."),("This soup tastes good!","Món canh này ngon quá!"),("Please set the table.","Bày bàn ăn giúp nhé.")])
top("m-12","Ngày lễ và bữa tiệc","Lời chúc, mời dự tiệc, cảm ơn quà",[
("happy birthday","/ˈhæpi ˈbɜːrθdeɪ/","chúc mừng sinh nhật"),("happy new year","/ˈhæpi nuː jɪr/","chúc mừng năm mới"),("have a party","/hæv ə ˈpɑːrti/","tổ chức tiệc"),("give a gift","/ɡɪv ə ɡɪft/","tặng quà"),
("make a wish","/meɪk ə wɪʃ/","ước một điều"),("blow out the candles","/bloʊ aʊt ðə ˈkændəlz/","thổi nến"),("best wishes","/best ˈwɪʃɪz/","lời chúc tốt đẹp nhất"),("have fun","/hæv fʌn/","chơi vui")],
[("Happy birthday to you!","Chúc mừng sinh nhật bạn!"),("Make a wish and blow out the candles.","Ước đi rồi thổi nến nào."),("We are having a party on Saturday.","Thứ Bảy chúng tôi tổ chức tiệc."),("Would you like to come?","Bạn có muốn đến không?"),("Thank you for the gift.","Cảm ơn bạn vì món quà."),("Have fun at the party!","Đi tiệc vui nhé!")])
top("m-13","Ngoại hình và tính cách","Tả người, khen tính cách",[
("tall and thin","/tɔːl ən θɪn/","cao và gầy"),("look like","/lʊk laɪk/","trông giống"),("very kind","/ˈveri kaɪnd/","rất tốt bụng"),("a good sense of humor","/ə ɡʊd sens əv ˈhjuːmər/","có khiếu hài hước"),
("short hair","/ʃɔːrt her/","tóc ngắn"),("looks young","/lʊks jʌŋ/","trông trẻ"),("easy to talk to","/ˈiːzi tə tɔːk tuː/","dễ nói chuyện"),("a bit shy","/ə bɪt ʃaɪ/","hơi nhút nhát")],
[("What does your teacher look like?","Thầy cô của bạn trông thế nào?"),("He is tall and thin.","Anh ấy cao và gầy."),("You look like your mother.","Bạn trông giống mẹ bạn."),("She is very kind and easy to talk to.","Cô ấy rất tốt bụng và dễ nói chuyện."),("He has a good sense of humor.","Anh ấy rất có khiếu hài hước."),("I'm a bit shy at first.","Lúc đầu tôi hơi nhút nhát.")])
top("m-14","Ngân hàng và bưu điện","Trả tiền, rút tiền, gửi bưu kiện",[
("pay by card","/peɪ baɪ kɑːrd/","trả bằng thẻ"),("pay in cash","/peɪ ɪn kæʃ/","trả tiền mặt"),("withdraw money","/wɪðˈdrɔː ˈmʌni/","rút tiền"),("open an account","/ˈoʊpən ən əˈkaʊnt/","mở tài khoản"),
("send a package","/send ə ˈpækɪdʒ/","gửi bưu kiện"),("keep the change","/kiːp ðə tʃeɪndʒ/","khỏi thối tiền"),("save money","/seɪv ˈmʌni/","tiết kiệm tiền"),("the nearest ATM","/ðə ˈnɪrəst ˌeɪ tiː ˈem/","cây ATM gần nhất")],
[("Can I pay by card?","Tôi trả bằng thẻ được không?"),("Where is the nearest ATM?","Cây ATM gần nhất ở đâu?"),("I want to open an account.","Tôi muốn mở tài khoản."),("I'd like to send this package to Hanoi.","Tôi muốn gửi bưu kiện này đến Hà Nội."),("Keep the change.","Khỏi thối tiền nhé."),("I'm trying to save money.","Tôi đang cố tiết kiệm tiền.")])
top("m-15","Đi khám bệnh","Kể triệu chứng, đặt lịch, uống thuốc",[
("feel sick","/fiːl sɪk/","thấy ốm"),("have a fever","/hæv ə ˈfiːvər/","bị sốt"),("have a cough","/hæv ə kɔːf/","bị ho"),("see a doctor","/siː ə ˈdɑːktər/","đi khám bác sĩ"),
("make an appointment","/meɪk ən əˈpɔɪntmənt/","đặt lịch hẹn"),("take medicine","/teɪk ˈmedɪsən/","uống thuốc"),("get some rest","/ɡet səm rest/","nghỉ ngơi"),("twice a day","/twaɪs ə deɪ/","hai lần một ngày")],
[("I feel sick today.","Hôm nay tôi thấy ốm."),("I have a fever and a cough.","Tôi bị sốt và ho."),("You should see a doctor.","Bạn nên đi khám bác sĩ."),("I'd like to make an appointment.","Tôi muốn đặt lịch hẹn."),("Take this medicine twice a day.","Uống thuốc này hai lần một ngày."),("Get some rest and drink water.","Nghỉ ngơi và uống nước nhé.")])
top("m-16","Rủ nhau đi chơi","Hẹn gặp, đồng ý, từ chối khéo",[
("are you free","/ɑːr juː friː/","bạn có rảnh không"),("let's go","/lets ɡoʊ/","đi thôi"),("how about","/haʊ əˈbaʊt/","thế còn … thì sao"),("good idea","/ɡʊd aɪˈdiːə/","ý hay"),
("next time","/nekst taɪm/","lần sau"),("see you there","/siː juː ðer/","gặp bạn ở đó"),("hang out","/hæŋ aʊt/","đi chơi"),("pick you up","/pɪk juː ʌp/","đón bạn")],
[("Are you free this weekend?","Cuối tuần này bạn rảnh không?"),("Let's hang out on Saturday.","Thứ Bảy mình đi chơi nhé."),("How about the cinema?","Đi xem phim thì sao?"),("That's a good idea!","Ý hay đấy!"),("I'll pick you up at seven.","Bảy giờ tôi đến đón bạn."),("Sorry, I'm busy. Maybe next time.","Xin lỗi, tôi bận rồi. Để lần sau nhé.")])
top("m-17","Việc nhà","Rửa bát, giặt đồ, đổ rác, dọn dẹp",[
("do the dishes","/duː ðə ˈdɪʃɪz/","rửa bát"),("do the laundry","/duː ðə ˈlɔːndri/","giặt đồ"),("clean the room","/kliːn ðə ruːm/","dọn phòng"),("take out the trash","/teɪk aʊt ðə træʃ/","đổ rác"),
("make the bed","/meɪk ðə bed/","dọn giường"),("sweep the floor","/swiːp ðə flɔːr/","quét nhà"),("help out","/help aʊt/","phụ giúp"),("tidy up","/ˈtaɪdi ʌp/","dọn dẹp gọn gàng")],
[("Can you help me do the dishes?","Bạn giúp tôi rửa bát được không?"),("I do the laundry on Sunday.","Tôi giặt đồ vào Chủ nhật."),("Please take out the trash.","Làm ơn đem rác đi đổ."),("Make your bed every morning.","Sáng nào cũng dọn giường nhé."),("Let's tidy up before the guests come.","Dọn dẹp trước khi khách đến nào."),("Who cleans the room in your family?","Nhà bạn ai dọn phòng?")])
top("m-18","Khi gặp sự cố","Kêu cứu, bị lạc, mất đồ",[
("call the police","/kɔːl ðə pəˈliːs/","gọi cảnh sát"),("call an ambulance","/kɔːl ən ˈæmbjələns/","gọi xe cấp cứu"),("be careful","/bi ˈkerfəl/","cẩn thận"),("I lost my wallet","/aɪ lɔːst maɪ ˈwɑːlɪt/","tôi bị mất ví"),
("I'm lost","/aɪm lɔːst/","tôi bị lạc"),("help me","/help miː/","giúp tôi với"),("it's an emergency","/ɪts ən ɪˈmɜːrdʒənsi/","đây là trường hợp khẩn cấp"),("are you OK","/ɑːr juː oʊˈkeɪ/","bạn có sao không")],
[("Help! Call the police!","Cứu với! Gọi cảnh sát đi!"),("Please call an ambulance!","Làm ơn gọi xe cấp cứu!"),("Are you OK?","Bạn có sao không?"),("I lost my wallet on the bus.","Tôi bị mất ví trên xe buýt."),("Excuse me, I'm lost. Can you help me?","Xin lỗi, tôi bị lạc. Bạn giúp tôi được không?"),("Be careful! The floor is wet.","Cẩn thận! Sàn nhà ướt đấy.")])
top("m-19","Đi siêu thị","Mua theo chai, theo cân, hỏi chỗ để hàng",[
("a bottle of water","/ə ˈbɑːtəl əv ˈwɔːtər/","một chai nước"),("a kilo of apples","/ə ˈkiːloʊ əv ˈæpəlz/","một cân táo"),("a loaf of bread","/ə loʊf əv bred/","một ổ bánh mì"),("a shopping list","/ə ˈʃɑːpɪŋ lɪst/","danh sách đồ cần mua"),
("checkout counter","/ˈtʃekaʊt ˈkaʊntər/","quầy thanh toán"),("a plastic bag","/ə ˈplæstɪk bæɡ/","túi ni lông"),("on the shelf","/ɑːn ðə ʃelf/","trên kệ"),("out of stock","/aʊt əv stɑːk/","hết hàng")],
[("Where can I find the bananas?","Chuối để ở đâu ạ?"),("I need a kilo of apples.","Tôi cần một cân táo."),("A bottle of water, please.","Cho tôi một chai nước."),("Can I have a plastic bag?","Cho tôi xin một cái túi ni lông."),("Sorry, it's out of stock.","Xin lỗi, hàng đã hết."),("Don't forget the shopping list.","Đừng quên danh sách đồ cần mua.")])
top("m-20","Nêu ý kiến","Đồng ý, phản đối nhẹ nhàng, hỏi ý người khác",[
("I think so","/aɪ θɪŋk soʊ/","tôi nghĩ vậy"),("I agree","/aɪ əˈɡriː/","tôi đồng ý"),("I don't think so","/aɪ doʊnt θɪŋk soʊ/","tôi không nghĩ vậy"),("in my opinion","/ɪn maɪ əˈpɪnjən/","theo ý tôi"),
("you're right","/jʊr raɪt/","bạn nói đúng"),("it depends","/ɪt dɪˈpendz/","còn tùy"),("I'm not sure","/aɪm nɑːt ʃʊr/","tôi không chắc"),("what do you think","/wʌt duː juː θɪŋk/","bạn nghĩ sao")],
[("What do you think?","Bạn nghĩ sao?"),("In my opinion, English is interesting.","Theo tôi, tiếng Anh rất thú vị."),("I agree with you.","Tôi đồng ý với bạn."),("You're right.","Bạn nói đúng."),("I'm not sure. It depends.","Tôi không chắc. Còn tùy."),("I prefer tea because it is healthy.","Tôi thích trà hơn vì nó tốt cho sức khỏe.")])

G=[("co-ban","Đời sống hằng ngày","Những chủ đề gặp mỗi ngày: chào hỏi, số đếm, gia đình, đồ ăn, thời gian, nhà cửa, thời tiết.",L[:8]+[L[9]]),
("ra-ngoai","Ra ngoài và đi lại","Mua sắm, hỏi đường, đi nhà hàng, du lịch.",[L[8],L[10],L[11],L[12]]),
("cong-viec","Công việc","Nghề nghiệp, văn phòng, họp, email.",[L[13]])]
d={"schema":1,"lang":"en","levels":[{"id":a,"name":b,"desc":c,"lessons":e} for a,b,c,e in G],"topics":T}
ws=[w["w"] for l in L+T for w in l["words"]]
assert len(ws)==len(set(ws)),[x for x in ws if ws.count(x)>1]
print(len(ws))
json.dump(d,open(sys.argv[1],"w"),ensure_ascii=False,indent=0)
