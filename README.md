# Học tiếng Trung HSK

Web app học tiếng Trung theo lộ trình HSK, giao diện tiếng Việt.

- **Từ vựng**: pinyin tô màu theo thanh điệu, âm Hán Việt, nghe phát âm
- **Nghe**: nghe và chọn đúng chữ / nghĩa, nghe và gõ lại (pinyin không dấu, có số thanh, hoặc chữ Hán đều được)
- **Viết**: tập viết theo thứ tự nét (Hanzi Writer), xếp từ thành câu (chia câu theo pinyin; câu nào không chia được thì xếp từng chữ)
- **Nói**: ghi âm bằng micro, chấm thanh điệu theo đường cao độ giọng
- **Thẻ ghi nhớ**: ôn tập lặp lại ngắt quãng theo thuật toán FSRS (`lib/fsrs.js`, bản 4.5 với tham số mặc định, dùng chung cho hai phần): mỗi thẻ có độ ổn định `s`, độ khó `df`, ngày ôn trước `lr`, vẫn giữ `d` (ngày đến hạn) và `b` (số lần nhớ liền nhau). Thẻ cũ theo khoảng cố định 1, 2, 4, 7, 15, 30, 60 ngày được chuyển sang ở lần chấm kế tiếp. Nút chấm hiện thẻ sẽ quay lại sau bao lâu, khoảng ôn tối đa 1 năm. Trang chính có "⚡ Ôn nhanh 3 phút" (`#on-nhanh`): thẻ đến hạn trước, rồi thẻ dễ quên nhất
- **Sổ từ của tôi** (`#so-tu`, cả hai phần): nút ☆ cạnh mỗi từ trong bài học (cả bài tạo từ ảnh) và trên thẻ nhớ để lưu từ, ô tìm trong toàn bộ từ của app (không dấu cũng được) để thêm từ. Từ đã lưu nằm trong `S.saved` (khóa → thời điểm lưu) của `hanngu.v1` hoặc `eng.v1`, nên sao lưu tiến độ có luôn. Lưu một từ chưa có thẻ thì thêm thẻ đến hạn hôm nay, để từ đó vào mục Ôn tập theo lịch FSRS; bỏ lưu không xóa thẻ. Trang Sổ từ có nút ôn riêng các từ trong sổ
- **Bài đọc phân cấp** (phần Trung, `#bai-doc`, `#doc-<mã>`): 8 đoạn văn ngắn chia 2 cấp, chạm vào từ để xem pinyin, nghĩa tiếng Việt, âm Hán Việt và nghe đọc; bật tắt pinyin (nhớ lựa chọn trong `S.readPy`), hiện bản dịch, nghe cả bài, nút ☆ lưu từ vào Sổ từ (từ chỉ có trong bài đọc được giữ ở `S.savedx` để ôn được), đánh dấu đã đọc (`S.read`, tính vào chuỗi ngày). Nội dung soạn ở `tools/readings-zh.txt` (từ cách nhau bằng dấu cách, mỗi câu kèm bản dịch, dòng `@` ghi đè nghĩa hoặc pinyin), dựng thành `data/readings.json` bằng `node tools/build-readings.mjs` (pinyin theo ngữ cảnh bằng pinyin-pro; nghĩa và Hán Việt lấy từ bài học trước, rồi tới `data/dict-vi.txt`)
- **Kiểm tra và thi thử** (`lib/kiemtra.js`, cả hai phần): mục "📝 Kiểm tra và thi thử" ở trang chính. Kiểm tra trình độ 15 câu chia 3 chặng từ dễ đến khó (dừng sớm nếu chặng đầu sai từ 3 câu), xong gợi ý bài nên bắt đầu và có nút mở bài đó. Đề thi thử 20 câu trong 10 phút, 4 phần: nghe từ, nghe câu, đọc hiểu, điền từ (máy không có giọng đọc thì phần nghe đổi thành đọc); 5 điểm mỗi câu, đạt từ 60/100, cuối đề xem lại câu sai. Phần Trung lấy câu hỏi từ HSK 1 (chặng 3 của kiểm tra dùng HSK 2 và chủ đề mới), phần Anh từ các bài giao tiếp. Kết quả lưu ở localStorage `test.v1` (sao lưu tiến độ có luôn)
- **Nhiệm vụ và huy hiệu** (`lib/quests.js`, tính chung cho hai phần, chạy hoàn toàn trên máy): mục "🎯 Nhiệm vụ hôm nay" ngay dưới thẻ mục tiêu. Mỗi ngày 3 nhiệm vụ (luôn có Đạt mục tiêu ngày, cộng 2 nhiệm vụ đổi theo ngày như ôn 20 thẻ, học 5 từ mới, lưu 2 từ, đọc 1 bài, làm 1 đề thi thử, học cả hai thứ tiếng), mỗi tuần 4 nhiệm vụ (học 5 ngày, ôn 100 thẻ, học 20 từ mới, xong 10 nhiệm vụ ngày) và 15 huy hiệu giữ mãi. Tiến độ là phần tăng thêm so với số đếm lúc đầu ngày hoặc đầu tuần, đọc từ `hanngu.v1`, `eng.v1`, `days.v1`, `test.v1`, `tones.v1`; trạng thái lưu ở `quests.v1` (sao lưu tiến độ có luôn). Tệp bọc `Goal.onStudy` để kiểm tra sau mỗi lượt học và báo khi xong nhiệm vụ hoặc được huy hiệu
- **Tạo bài từ ảnh**: chụp trang sách, app đọc chữ Hán ngay trên máy (Tesseract.js), tra pinyin, nghĩa tiếng Việt, Hán Việt rồi lưu thành bài mới (localStorage key `hanngu.my`)

Tiến độ lưu trong trình duyệt (localStorage). Bài học ở `data/lessons.json`.

**HSK 2** đang soạn dần, mỗi lần vài bài (31/12/2026: 3 bài đầu, Thể thao và sở thích, Hỏi đường, Ốm và nghỉ ngơi). Từ chọn theo từ HSK 2 thông dụng, không trùng từ của HSK 1; pinyin đã so với pinyin-pro bằng `tools/check-pinyin.mjs`. Nét chữ của chữ mới thêm vào `data/strokes.json` (cùng nguồn `hanzi-writer-data`).

**Chủ đề mới mở dần**: mỗi khi người học xong một bài (đủ 4 phần Từ vựng, Nghe, Viết, Nói), app tự mở thêm một chủ đề từ kho. Chủ đề mới học theo cụm từ và mẫu câu thông dụng (mỗi chủ đề 8 cụm từ + 6 mẫu câu), không học từ rời. Kho nằm ở `topics` trong `data/lessons.json` và `data/english.json`; app báo "Mở khóa chủ đề mới". Số chủ đề đã mở lưu ở `unlk` trong `hanngu.v1` / `eng.v1`. Thêm chủ đề: tiếng Trung viết vào cuối `tools/topics-zh.txt` rồi chạy `tools/build-topics.py` và `tools/build-strokes.py`; tiếng Anh thêm `top(...)` vào cuối kho trong `tools/build-english.py`. Chủ đề mới thêm vào kho sẽ tự mở cho người đã học hết kho cũ.

Dữ liệu nét chữ: [Hanzi Writer](https://github.com/chanind/hanzi-writer) / Make Me a Hanzi (Arphic Public License).

Bài từ ảnh dùng:
- Nhận chữ: [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache 2.0), dữ liệu `chi_sim` trong `lib/tesseract/`.
- Từ điển: [CVDICT](https://github.com/ph0ngp/CVDICT) của Phong Phan (CC BY-SA 4.0), rút gọn thành `data/dict-vi.txt` (cũng theo CC BY-SA 4.0).
- Hán Việt: [hanviet-pinyin-words](https://github.com/ph0ngp/hanviet-pinyin-words) (MIT).
- Nét chữ cho chữ ngoài bài HSK: tải từ `hanzi-writer-data` qua jsDelivr.

Tạo lại dữ liệu: `tools/build-dict.py` (từ điển), `tools/build-strokes.py` (nét chữ của các bài trong `lessons.json`).

## Cài như app và học offline

App là một PWA: `manifest.webmanifest` (tên, icon trong `icons/`, màu), `sw.js` (lưu tệp để học khi mất mạng) và `lib/pwa.js` (đăng ký service worker, nút "📲 Cài app" trên thanh đầu trang, hướng dẫn cài trên iPhone/iPad và trong Zalo/Facebook, báo khi mất mạng).

- Trang, bài học và thư viện nhỏ được lưu sẵn ngay lần mở đầu. Khi có mạng, app luôn tải bản mới nhất (mạng chậm quá 3 giây thì dùng bản đã lưu), nên đăng bản mới không cần đổi gì trong `sw.js`.
- Từ điển và bộ đọc chữ (bài từ ảnh) chỉ lưu khi dùng lần đầu.
- Thêm tệp mới mà muốn có sẵn khi offline: thêm vào danh sách `CORE` trong `sw.js`. Chỉ đổi `CACHE` khi sửa cách lưu trong `sw.js`.
- Tạo lại icon: `python3 tools/build-icons.py icons` (cần Pillow).

## Sao lưu và khôi phục tiến độ

`lib/backup.js` thêm mục "💾 Sao lưu tiến độ" ở cuối trang chính của cả hai phần. "Tải file sao lưu" tạo một file JSON (`hoc-tieng-sao-luu-NGÀY.json`) chứa `hanngu.v1`, `eng.v1`, `hanngu.my` và `days.v1`; trên điện thoại app mở bảng chia sẻ để lưu vào Tệp, Drive hay gửi qua Zalo. "Khôi phục từ file" hỏi lại trước khi thay, giữ tiến độ cũ ở `backup.undo` để bấm "Quay lại bản trước khi khôi phục". Ngày sao lưu gần nhất lưu ở `backup.v1`.

## Góp ý của người học

`lib/feedback.js` thêm mục "💬 Góp ý cho app" trên trang chính và nút "🐞 Báo lỗi hoặc góp ý cho bài này" cuối mỗi bài, ở cả hai phần. Người học chọn loại (Góp ý, Báo lỗi, Muốn có bài mới), viết nội dung, có thể để lại email. Ý kiến gửi qua [Web3Forms](https://web3forms.com) về email chủ app, cùng khóa với `lib/visit.js`, kèm phần và bài đang học, loại máy, trình duyệt. Mất mạng thì giữ ở `feedback.queue` và tự gửi khi có mạng. Gói miễn phí của Web3Forms có 250 lượt gửi mỗi tháng, dùng chung với thống kê lượt mở.

## Đóng băng chuỗi và mục tiêu ngày

`lib/goal.js` dùng chung cho hai phần, nạp trước mã của trang. Trang chính có thẻ "🎯 Mục tiêu hôm nay" (vòng tiến độ, chọn 5, 10, 20 hoặc 40 lượt học mỗi ngày) và số lượt đóng băng chuỗi. Mỗi lần app gọi `studied()` là một lượt học. Nghỉ học mà còn lượt đóng băng thì chuỗi được giữ (mỗi ngày nghỉ dùng một lượt); cứ đủ 7 ngày liên tiếp được thêm một lượt, giữ tối đa 2, ai cũng có sẵn 1 lượt. Chuỗi ngày, lượt đóng băng và mục tiêu là chung cho cả hai phần (học tiếng nào cũng giữ chuỗi), lưu ở `days.v1`; lần đầu mở, chuỗi cũ riêng của từng phần (`S.days`) được gộp vào, và `S.days` vẫn được chép theo để bản sao lưu cũ đọc được. Thẻ mục tiêu cũng hiện số thẻ cần ôn của phần còn lại, bấm để chuyển sang.

## Học song song Trung và Anh

`lib/parallel.js` thêm mục "🔀 Học song song Trung và Anh" ở trang chính của cả hai phần. Màn riêng liệt kê 20 cặp chủ đề cùng nội dung (danh sách `PAIRS` theo tên chủ đề; cặp chỉ mở khi đã mở khóa ở cả hai phần), bảng 3 cột Việt, Trung, Anh (từ cùng nghĩa tiếng Việt đứng chung một hàng, xếp đầu bảng) và câu đố chọn từ tiếng Anh cho chữ Hán và ngược lại, dùng mọi cặp từ cùng nghĩa trong hai kho (hiện khoảng 80 cặp). Làm xong một câu đố tính một lượt học. Thêm chủ đề mới mà muốn ghép cặp thì thêm tên vào `PAIRS`.

## Luyện cặp thanh điệu

`lib/tones.js` (chỉ phần Trung) thêm mục "🎵 Luyện cặp thanh điệu" ở trang chính. Câu đố 10 câu: nghe một từ hai âm tiết (giọng đọc của máy) và chọn cặp thanh, ví dụ thanh 2 + thanh 4; đáp án nhiễu ưu tiên cặp chỉ khác một thanh. Có bảng 20 cặp thanh (4 thanh × 4 thanh và thanh nhẹ), mỗi ô một từ mẫu lấy từ bài học, bấm để nghe, kèm hình đường thanh. Từ lấy tự động từ `data/lessons.json` (từ đúng 2 chữ Hán, 2 âm tiết; hiện 85 từ phủ đủ 20 cặp). Cặp hay nhầm được hỏi nhiều hơn, lưu ở `tones.v1` (có trong file sao lưu). Xong một câu đố tính một lượt học.

## Học tiếng Anh (`en.html`)

Phần tiếng Anh giao tiếp, mở từ nút "Aa Học tiếng Anh" trên thanh đầu trang. Học theo chủ đề (không chia cấp), 14 chủ đề, 168 từ.

- **Từ vựng**: từ, phiên âm IPA (giọng Mỹ), nghĩa tiếng Việt, câu mẫu, nghe phát âm
- **Nghe**: nghe chọn từ / nghĩa, nghe câu, nghe và gõ lại
- **Viết**: gõ từ tiếng Anh theo nghĩa tiếng Việt (có gợi ý từng chữ cái), xếp từ thành câu
- **Nói**: máy nghe bằng SpeechRecognition (en-US) và chấm điểm 0-100 theo từng từ; đạt từ 80. Trình duyệt không hỗ trợ thì ghi âm, nghe lại và tự đánh giá. Chưa đạt thì `lib/entips.js` liệt kê các từ máy chưa nghe ra kèm phiên âm IPA của từ, nút nghe riêng từ đó và mẹo sửa theo lỗi người Việt hay gặp (âm cuối, th, sh/ch, r, l cuối, s/z cuối, cụm phụ âm, /æ/, trọng âm); mẹo dựa vào cách viết và phiên âm vì trình duyệt chỉ trả về chữ
- **Thẻ ghi nhớ** và **Ôn tập** như phần tiếng Trung

Bài học ở `data/english.json`, tạo bằng `tools/build-english.py`. Tiến độ lưu riêng trong localStorage key `eng.v1`.
