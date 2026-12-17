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
# ---- Kho chủ đề mới: mở dần, mỗi khi học xong 1 chủ đề thì mở thêm 1 chủ đề. Thêm chủ đề mới vào CUỐI danh sách. ----
T=[]
def top(id,title,desc,words,sents):
    les(id,title,desc,words,sents);T.append(L.pop())
top("m-01","Cơ thể","Các bộ phận cơ thể, nói chỗ bị đau",[
("head","/hed/","cái đầu"),("face","/feɪs/","khuôn mặt"),("eye","/aɪ/","mắt"),("ear","/ɪr/","tai"),("nose","/noʊz/","mũi"),("mouth","/maʊθ/","miệng"),
("hand","/hænd/","bàn tay"),("arm","/ɑːrm/","cánh tay"),("leg","/leɡ/","chân"),("foot","/fʊt/","bàn chân"),("hair","/her/","tóc"),("tooth","/tuːθ/","cái răng")],
[("Wash your hands before eating.","Rửa tay trước khi ăn."),("She has long black hair.","Cô ấy có mái tóc đen dài."),("My leg hurts.","Chân tôi bị đau."),("Close your eyes.","Nhắm mắt lại.")])
top("m-02","Động vật","Thú cưng và con vật trong vườn thú",[
("animal","/ˈænɪməl/","động vật"),("pet","/pet/","thú cưng"),("dog","/dɔːɡ/","con chó"),("cat","/kæt/","con mèo"),("bird","/bɜːrd/","con chim"),("horse","/hɔːrs/","con ngựa"),
("cow","/kaʊ/","con bò"),("pig","/pɪɡ/","con lợn"),("duck","/dʌk/","con vịt"),("tiger","/ˈtaɪɡər/","con hổ"),("elephant","/ˈelɪfənt/","con voi"),("monkey","/ˈmʌŋki/","con khỉ")],
[("Do you have a pet?","Bạn có nuôi thú cưng không?"),("I have a small dog.","Tôi có một con chó nhỏ."),("Elephants are very big.","Voi rất to."),("The cat is sleeping on the bed.","Con mèo đang ngủ trên giường.")])
top("m-03","Sở thích","Âm nhạc, phim, trò chơi, thời gian rảnh",[
("hobby","/ˈhɑːbi/","sở thích"),("music","/ˈmjuːzɪk/","âm nhạc"),("movie","/ˈmuːvi/","bộ phim"),("game","/ɡeɪm/","trò chơi"),("sing","/sɪŋ/","hát"),("dance","/dæns/","nhảy, múa"),
("draw","/drɔː/","vẽ"),("camping","/ˈkæmpɪŋ/","cắm trại"),("garden","/ˈɡɑːrdən/","khu vườn"),("play","/pleɪ/","chơi"),("guitar","/ɡɪˈtɑːr/","đàn ghi-ta"),("free time","/friː taɪm/","thời gian rảnh")],
[("What do you do in your free time?","Bạn làm gì lúc rảnh?"),("I like listening to music.","Tôi thích nghe nhạc."),("My sister can play the guitar.","Chị tôi biết chơi ghi-ta."),("Let's watch a movie tonight.","Tối nay mình xem phim nhé.")])
top("m-04","Thể thao","Bóng đá, bơi, chạy, thắng thua",[
("sport","/spɔːrt/","môn thể thao"),("football","/ˈfʊtbɔːl/","bóng đá"),("swim","/swɪm/","bơi"),("run","/rʌn/","chạy"),("team","/tiːm/","đội"),("win","/wɪn/","thắng"),
("lose","/luːz/","thua"),("match","/mætʃ/","trận đấu"),("player","/ˈpleɪər/","cầu thủ, người chơi"),("ball","/bɔːl/","quả bóng"),("gym","/dʒɪm/","phòng tập"),("exercise","/ˈeksərsaɪz/","tập thể dục")],
[("Do you like sports?","Bạn có thích thể thao không?"),("I go to the gym three times a week.","Tôi đến phòng tập ba lần một tuần."),("Our team won the match.","Đội chúng tôi đã thắng trận."),("He runs every morning.","Sáng nào anh ấy cũng chạy bộ.")])
top("m-05","Quần áo","Váy, áo khoác, thử đồ, cỡ số",[
("clothes","/kloʊðz/","quần áo"),("dress","/dres/","váy liền"),("skirt","/skɜːrt/","chân váy"),("jacket","/ˈdʒækɪt/","áo khoác"),("T-shirt","/ˈtiː ʃɜːrt/","áo phông"),("jeans","/dʒiːnz/","quần bò"),
("hat","/hæt/","cái mũ"),("socks","/sɑːks/","đôi tất"),("wear","/wer/","mặc, đội, đeo"),("try on","/traɪ ɑːn/","thử (đồ)"),("size","/saɪz/","cỡ, kích cỡ"),("fit","/fɪt/","vừa")],
[("Can I try on this jacket?","Tôi thử cái áo khoác này được không?"),("What size do you wear?","Bạn mặc cỡ nào?"),("This dress fits you well.","Chiếc váy này rất vừa với bạn."),("I always wear a hat in the sun.","Tôi luôn đội mũ khi trời nắng.")])
top("m-06","Phương tiện","Ô tô, tàu, xe máy, giao thông",[
("car","/kɑːr/","ô tô"),("train","/treɪn/","tàu hỏa"),("bike","/baɪk/","xe đạp"),("motorbike","/ˈmoʊtərbaɪk/","xe máy"),("boat","/boʊt/","con thuyền"),("drive","/draɪv/","lái (xe)"),
("ride","/raɪd/","đi, cưỡi (xe đạp, xe máy)"),("walk","/wɔːk/","đi bộ"),("traffic","/ˈtræfɪk/","giao thông"),("late","/leɪt/","muộn"),("fast","/fæst/","nhanh"),("slow","/sloʊ/","chậm")],
[("I go to work by motorbike.","Tôi đi làm bằng xe máy."),("The traffic is bad today.","Hôm nay giao thông tệ quá."),("Please drive slowly.","Làm ơn lái chậm thôi."),("Sorry, I am late.","Xin lỗi, tôi đến muộn.")])
top("m-07","Ở trường","Lớp học, bài tập, câu hỏi, kỳ thi",[
("class","/klæs/","lớp học, buổi học"),("lesson","/ˈlesən/","bài học"),("homework","/ˈhoʊmwɜːrk/","bài tập về nhà"),("exam","/ɪɡˈzæm/","kỳ thi"),("question","/ˈkwestʃən/","câu hỏi"),("answer","/ˈænsər/","câu trả lời; trả lời"),
("learn","/lɜːrn/","học"),("teach","/tiːtʃ/","dạy"),("understand","/ˌʌndərˈstænd/","hiểu"),("pencil","/ˈpensəl/","bút chì"),("dictionary","/ˈdɪkʃəneri/","từ điển"),("classroom","/ˈklæsruːm/","phòng học")],
[("I have a question.","Tôi có một câu hỏi."),("Did you do your homework?","Bạn đã làm bài tập về nhà chưa?"),("I don't understand. Can you say it again?","Tôi không hiểu. Bạn nói lại được không?"),("We have an exam tomorrow.","Ngày mai chúng ta có bài thi.")])
top("m-08","Điện thoại và mạng","Tin nhắn, mật khẩu Wi-Fi, pin, ứng dụng",[
("internet","/ˈɪntərnet/","mạng internet"),("message","/ˈmesɪdʒ/","tin nhắn"),("call","/kɔːl/","gọi điện"),("send","/send/","gửi"),("password","/ˈpæswɜːrd/","mật khẩu"),("app","/æp/","ứng dụng"),
("video","/ˈvɪdioʊ/","video"),("charge","/tʃɑːrdʒ/","sạc (pin)"),("battery","/ˈbætəri/","pin"),("online","/ˌɑːnˈlaɪn/","trực tuyến"),("download","/ˈdaʊnloʊd/","tải xuống"),("Wi-Fi","/ˈwaɪ faɪ/","mạng Wi-Fi")],
[("What is the Wi-Fi password?","Mật khẩu Wi-Fi là gì?"),("My battery is low.","Điện thoại tôi sắp hết pin."),("I will call you later.","Lát nữa tôi sẽ gọi cho bạn."),("Send me a message when you arrive.","Đến nơi thì nhắn tin cho tôi nhé.")])
top("m-09","Cảm xúc","Giận, sợ, lo lắng, háo hức, tự hào",[
("angry","/ˈæŋɡri/","tức giận"),("scared","/skerd/","sợ"),("worried","/ˈwɜːrid/","lo lắng"),("excited","/ɪkˈsaɪtɪd/","háo hức"),("bored","/bɔːrd/","chán"),("surprised","/sərˈpraɪzd/","ngạc nhiên"),
("nervous","/ˈnɜːrvəs/","hồi hộp"),("calm","/kɑːm/","bình tĩnh"),("proud","/praʊd/","tự hào"),("lonely","/ˈloʊnli/","cô đơn"),("smile","/smaɪl/","mỉm cười"),("cry","/kraɪ/","khóc")],
[("Why are you angry?","Sao bạn giận vậy?"),("Don't worry, everything is OK.","Đừng lo, mọi thứ ổn cả."),("I am so excited about the trip.","Tôi rất háo hức về chuyến đi."),("I am proud of you.","Tôi tự hào về bạn.")])
top("m-10","Bốn mùa và thiên nhiên","Các mùa, tuyết, gió, cây, hoa, núi",[
("spring","/sprɪŋ/","mùa xuân"),("summer","/ˈsʌmər/","mùa hè"),("autumn","/ˈɔːtəm/","mùa thu"),("winter","/ˈwɪntər/","mùa đông"),("season","/ˈsiːzən/","mùa"),("snow","/snoʊ/","tuyết"),
("wind","/wɪnd/","gió"),("cloud","/klaʊd/","mây"),("tree","/triː/","cái cây"),("flower","/ˈflaʊər/","bông hoa"),("mountain","/ˈmaʊntən/","núi"),("river","/ˈrɪvər/","dòng sông")],
[("Which season do you like best?","Bạn thích mùa nào nhất?"),("It often snows in winter.","Mùa đông trời thường có tuyết."),("There are many flowers in spring.","Mùa xuân có rất nhiều hoa."),("We climbed a mountain last summer.","Hè năm ngoái chúng tôi đã leo núi.")])
top("m-11","Nấu ăn","Dao, thìa, bát đĩa, chiên, luộc",[
("cook","/kʊk/","nấu ăn"),("knife","/naɪf/","con dao"),("spoon","/spuːn/","cái thìa"),("plate","/pleɪt/","cái đĩa"),("bowl","/boʊl/","cái bát"),("cup","/kʌp/","cái cốc, tách"),
("fry","/fraɪ/","chiên, rán"),("boil","/bɔɪl/","luộc, đun sôi"),("cut","/kʌt/","cắt"),("vegetable","/ˈvedʒtəbəl/","rau củ"),("meat","/miːt/","thịt"),("sugar","/ˈʃʊɡər/","đường")],
[("Can you help me cook dinner?","Bạn giúp tôi nấu bữa tối được không?"),("Cut the vegetables into small pieces.","Cắt rau thành miếng nhỏ."),("Boil the water first.","Đun sôi nước trước."),("Please pass me a spoon.","Đưa giúp tôi cái thìa.")])
top("m-12","Ngày lễ và bữa tiệc","Sinh nhật, năm mới, quà, lời chúc",[
("holiday","/ˈhɑːlədeɪ/","ngày lễ, kỳ nghỉ"),("birthday","/ˈbɜːrθdeɪ/","sinh nhật"),("party","/ˈpɑːrti/","bữa tiệc"),("gift","/ɡɪft/","món quà"),("cake","/keɪk/","bánh ngọt"),("celebrate","/ˈseləbreɪt/","ăn mừng"),
("invite","/ɪnˈvaɪt/","mời"),("New Year","/nuː jɪr/","năm mới"),("wish","/wɪʃ/","chúc; điều ước"),("candle","/ˈkændəl/","cây nến"),("fireworks","/ˈfaɪərwɜːrks/","pháo hoa"),("congratulations","/kənˌɡrætʃəˈleɪʃənz/","chúc mừng")],
[("Happy birthday to you!","Chúc mừng sinh nhật bạn!"),("Happy New Year!","Chúc mừng năm mới!"),("Would you like to come to my party?","Bạn có muốn đến bữa tiệc của tôi không?"),("Thank you for the gift.","Cảm ơn bạn vì món quà.")])
top("m-13","Ngoại hình và tính cách","Cao thấp, đẹp, tốt bụng, hài hước",[
("tall","/tɔːl/","cao"),("short","/ʃɔːrt/","thấp; ngắn"),("young","/jʌŋ/","trẻ"),("old","/oʊld/","già; cũ"),("beautiful","/ˈbjuːtɪfəl/","đẹp"),("handsome","/ˈhænsəm/","đẹp trai"),
("kind","/kaɪnd/","tốt bụng"),("funny","/ˈfʌni/","hài hước"),("smart","/smɑːrt/","thông minh"),("friendly","/ˈfrendli/","thân thiện"),("shy","/ʃaɪ/","nhút nhát"),("lazy","/ˈleɪzi/","lười")],
[("My brother is tall and handsome.","Anh trai tôi cao và đẹp trai."),("She is very kind and friendly.","Cô ấy rất tốt bụng và thân thiện."),("He is funny. Everyone likes him.","Anh ấy hài hước. Ai cũng quý anh ấy."),("What does your teacher look like?","Thầy cô của bạn trông thế nào?")])
top("m-14","Ngân hàng và bưu điện","Trả tiền, thẻ, gửi bưu kiện, địa chỉ",[
("bank","/bæŋk/","ngân hàng"),("post office","/poʊst ˈɔːfɪs/","bưu điện"),("card","/kɑːrd/","thẻ"),("cash","/kæʃ/","tiền mặt"),("pay","/peɪ/","trả tiền"),("account","/əˈkaʊnt/","tài khoản"),
("letter","/ˈletər/","lá thư"),("package","/ˈpækɪdʒ/","bưu kiện"),("address","/ˈædres/","địa chỉ"),("change","/tʃeɪndʒ/","tiền thừa; thay đổi"),("save","/seɪv/","tiết kiệm"),("ATM","/ˌeɪ tiː ˈem/","cây rút tiền")],
[("Can I pay by card?","Tôi trả bằng thẻ được không?"),("Is there an ATM near here?","Gần đây có cây rút tiền không?"),("I want to send this package to Hanoi.","Tôi muốn gửi bưu kiện này đến Hà Nội."),("What is your address?","Địa chỉ của bạn là gì?")])
top("m-15","Đi khám bệnh","Ốm, sốt, ho, thuốc, đặt lịch hẹn",[
("sick","/sɪk/","ốm"),("fever","/ˈfiːvər/","sốt"),("cough","/kɔːf/","ho"),("medicine","/ˈmedɪsən/","thuốc"),("pain","/peɪn/","cơn đau"),("hurt","/hɜːrt/","đau; làm đau"),
("rest","/rest/","nghỉ ngơi"),("healthy","/ˈhelθi/","khỏe mạnh"),("dentist","/ˈdentɪst/","nha sĩ"),("appointment","/əˈpɔɪntmənt/","lịch hẹn"),("headache","/ˈhedeɪk/","đau đầu"),("sore throat","/sɔːr θroʊt/","đau họng")],
[("I feel sick today.","Hôm nay tôi thấy ốm."),("I have a fever and a cough.","Tôi bị sốt và ho."),("Take this medicine twice a day.","Uống thuốc này hai lần một ngày."),("I would like to make an appointment.","Tôi muốn đặt lịch hẹn.")])
top("m-16","Rủ nhau đi chơi","Hẹn gặp, cuối tuần, đồng ý, từ chối khéo",[
("free","/friː/","rảnh; miễn phí"),("plan","/plæn/","kế hoạch"),("meet","/miːt/","gặp"),("tonight","/təˈnaɪt/","tối nay"),("weekend","/ˈwiːkend/","cuối tuần"),("sure","/ʃʊr/","chắc chắn, được thôi"),
("maybe","/ˈmeɪbi/","có lẽ"),("idea","/aɪˈdiːə/","ý tưởng"),("together","/təˈɡeðər/","cùng nhau"),("join","/dʒɔɪn/","tham gia"),("cinema","/ˈsɪnəmə/","rạp chiếu phim"),("later","/ˈleɪtər/","lát nữa, sau")],
[("Are you free this weekend?","Cuối tuần này bạn rảnh không?"),("Let's go to the cinema together.","Mình cùng đi xem phim nhé."),("That's a good idea!","Ý hay đấy!"),("Maybe next time.","Để lần sau nhé.")])
top("m-17","Việc nhà","Rửa bát, giặt đồ, quét nhà, đổ rác",[
("housework","/ˈhaʊswɜːrk/","việc nhà"),("clean","/kliːn/","dọn dẹp; sạch"),("wash","/wɑːʃ/","rửa, giặt"),("dishes","/ˈdɪʃɪz/","bát đĩa"),("laundry","/ˈlɔːndri/","đồ giặt"),("floor","/flɔːr/","sàn nhà"),
("trash","/træʃ/","rác"),("sweep","/swiːp/","quét"),("tidy","/ˈtaɪdi/","gọn gàng"),("iron","/ˈaɪərn/","là, ủi (quần áo)"),("vacuum","/ˈvækjuːm/","hút bụi"),("dirty","/ˈdɜːrti/","bẩn")],
[("Can you help me wash the dishes?","Bạn giúp tôi rửa bát được không?"),("I do the laundry on Sunday.","Tôi giặt đồ vào Chủ nhật."),("Please take out the trash.","Làm ơn đem rác ra ngoài."),("My room is very dirty.","Phòng tôi bẩn quá.")])
top("m-18","Khi gặp sự cố","Gọi cảnh sát, tai nạn, bị mất đồ",[
("help","/help/","giúp đỡ; cứu với"),("emergency","/ɪˈmɜːrdʒənsi/","trường hợp khẩn cấp"),("police","/pəˈliːs/","cảnh sát"),("fire","/ˈfaɪər/","lửa, đám cháy"),("accident","/ˈæksɪdənt/","tai nạn"),("ambulance","/ˈæmbjələns/","xe cứu thương"),
("danger","/ˈdeɪndʒər/","sự nguy hiểm"),("careful","/ˈkerfəl/","cẩn thận"),("lost","/lɔːst/","bị lạc; bị mất"),("steal","/stiːl/","ăn trộm"),("safe","/seɪf/","an toàn"),("wallet","/ˈwɑːlɪt/","cái ví")],
[("Help! Call the police!","Cứu với! Gọi cảnh sát đi!"),("There was an accident on the street.","Có một vụ tai nạn trên phố."),("Be careful!","Cẩn thận!"),("I lost my wallet.","Tôi bị mất ví.")])
top("m-19","Đi siêu thị","Rau củ, trái cây, chai, cân, giỏ hàng",[
("supermarket","/ˈsuːpərmɑːrkɪt/","siêu thị"),("basket","/ˈbæskɪt/","cái giỏ"),("banana","/bəˈnænə/","quả chuối"),("orange","/ˈɔːrɪndʒ/","quả cam"),("potato","/pəˈteɪtoʊ/","khoai tây"),("tomato","/təˈmeɪtoʊ/","cà chua"),
("onion","/ˈʌnjən/","hành tây"),("butter","/ˈbʌtər/","bơ"),("cheese","/tʃiːz/","phô mai"),("juice","/dʒuːs/","nước ép"),("kilo","/ˈkiːloʊ/","cân, ki-lô"),("bottle","/ˈbɑːtəl/","cái chai")],
[("Where can I find the bananas?","Chuối để ở đâu ạ?"),("I need two kilos of potatoes.","Tôi cần hai cân khoai tây."),("A bottle of orange juice, please.","Cho tôi một chai nước cam."),("Can I have a plastic bag?","Cho tôi xin một cái túi ni lông.")])
top("m-20","Nêu ý kiến","Nghĩ, đồng ý, dễ khó, thú vị, vì sao",[
("think","/θɪŋk/","nghĩ"),("agree","/əˈɡriː/","đồng ý"),("opinion","/əˈpɪnjən/","ý kiến"),("true","/truː/","đúng, thật"),("wrong","/rɔːŋ/","sai"),("important","/ɪmˈpɔːrtənt/","quan trọng"),
("easy","/ˈiːzi/","dễ"),("difficult","/ˈdɪfɪkəlt/","khó"),("interesting","/ˈɪntrəstɪŋ/","thú vị"),("boring","/ˈbɔːrɪŋ/","nhàm chán"),("because","/bɪˈkɔːz/","bởi vì"),("prefer","/prɪˈfɜːr/","thích hơn")],
[("I think English is interesting.","Tôi nghĩ tiếng Anh thú vị."),("I agree with you.","Tôi đồng ý với bạn."),("What is your opinion?","Ý kiến của bạn thế nào?"),("I prefer tea because it is healthy.","Tôi thích trà hơn vì nó tốt cho sức khỏe.")])

G=[("co-ban","Đời sống hằng ngày","Những chủ đề gặp mỗi ngày: chào hỏi, số đếm, gia đình, đồ ăn, thời gian, nhà cửa, thời tiết.",L[:8]+[L[9]]),
("ra-ngoai","Ra ngoài và đi lại","Mua sắm, hỏi đường, đi nhà hàng, du lịch.",[L[8],L[10],L[11],L[12]]),
("cong-viec","Công việc","Nghề nghiệp, văn phòng, họp, email.",[L[13]])]
d={"schema":1,"lang":"en","levels":[{"id":a,"name":b,"desc":c,"lessons":e} for a,b,c,e in G],"topics":T}
ws=[w["w"] for l in L+T for w in l["words"]]
assert len(ws)==len(set(ws)),[x for x in ws if ws.count(x)>1]
print(len(ws))
json.dump(d,open(sys.argv[1],"w"),ensure_ascii=False,indent=0)
