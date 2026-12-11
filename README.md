# Học tiếng Trung HSK

Web app học tiếng Trung theo lộ trình HSK, giao diện tiếng Việt.

- **Từ vựng**: pinyin tô màu theo thanh điệu, âm Hán Việt, nghe phát âm
- **Nghe**: nghe và chọn đúng chữ / nghĩa
- **Viết**: tập viết theo thứ tự nét (Hanzi Writer)
- **Nói**: ghi âm bằng micro, chấm thanh điệu theo đường cao độ giọng
- **Thẻ ghi nhớ**: ôn tập lặp lại ngắt quãng
- **Tạo bài từ ảnh**: chụp trang sách, app đọc chữ Hán ngay trên máy (Tesseract.js), tra pinyin, nghĩa tiếng Việt, Hán Việt rồi lưu thành bài mới (localStorage key `hanngu.my`)

Tiến độ lưu trong trình duyệt (localStorage). Bài học ở `data/lessons.json`.

Dữ liệu nét chữ: [Hanzi Writer](https://github.com/chanind/hanzi-writer) / Make Me a Hanzi (Arphic Public License).

Bài từ ảnh dùng:
- Nhận chữ: [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache 2.0), dữ liệu `chi_sim` trong `lib/tesseract/`.
- Từ điển: [CVDICT](https://github.com/ph0ngp/CVDICT) của Phong Phan (CC BY-SA 4.0), rút gọn thành `data/dict-vi.txt` (cũng theo CC BY-SA 4.0).
- Hán Việt: [hanviet-pinyin-words](https://github.com/ph0ngp/hanviet-pinyin-words) (MIT).
- Nét chữ cho chữ ngoài bài HSK: tải từ `hanzi-writer-data` qua jsDelivr.

Tạo lại dữ liệu: `tools/build-dict.py` (từ điển), `tools/build-strokes.py` (nét chữ của các bài trong `lessons.json`).
