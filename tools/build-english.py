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
G=[("co-ban","Đời sống hằng ngày","Những chủ đề gặp mỗi ngày: chào hỏi, số đếm, gia đình, đồ ăn, thời gian, nhà cửa, thời tiết.",L[:8]+[L[9]]),
("ra-ngoai","Ra ngoài và đi lại","Mua sắm, hỏi đường, đi nhà hàng, du lịch.",[L[8],L[10],L[11],L[12]]),
("cong-viec","Công việc","Nghề nghiệp, văn phòng, họp, email.",[L[13]])]
d={"schema":1,"lang":"en","levels":[{"id":a,"name":b,"desc":c,"lessons":e} for a,b,c,e in G],"topics":[]}
ws=[w["w"] for l in L for w in l["words"]]
assert len(ws)==len(set(ws)),[x for x in ws if ws.count(x)>1]
print(len(ws))
json.dump(d,open(sys.argv[1],"w"),ensure_ascii=False,indent=0)
