# Nächster Halt: B1

**30 trạm ôn thi B1 · K49**

Trang ôn thi telc Deutsch B1 cho người Việt: từ vựng, cụm từ, cấu trúc, động từ bất quy tắc, luyện nghe, nói và viết, chia thành 30 trạm.

## Đưa lên GitHub Pages

Settings → Pages → Deploy from a branch → `main`, thư mục `/ (root)` → Save.

## Chạy trên máy

```
python3 -m http.server 8000
```

Mở http://localhost:8000. Mở thẳng `index.html` sẽ không chạy, vì trang phải tải các file `.json`.

## Người học

Mở trang, gõ đúng tên trong `nguoi-dung.json` là vào học (không phân biệt hoa thường, có dấu hay không dấu; gõ riêng tên cũng được nếu không trùng ai). Muốn đổi: mở file đó trên GitHub, bấm biểu tượng bút chì, sửa tên trong dấu ngoặc kép rồi Commit. Đổi tên sau khi đã học thì tiến độ của tên cũ không tự chuyển sang.

Tên chỉ để chia ngăn tiến độ, không phải mật khẩu: ai mở repo cũng đọc được danh sách. Nên dùng biệt danh.

## Tiến độ

Mỗi tên một ngăn riêng. Mặc định tiến độ chỉ lưu trong trình duyệt của từng máy. Muốn lưu chung để đổi máy vẫn học tiếp, nối với một Google Sheet:

1. Tạo một Google Sheet trống, ví dụ "Tiến độ học B1".
2. Tiện ích mở rộng → Apps Script. Xóa hết chữ có sẵn, dán toàn bộ `ma-google-sheet.txt`, bấm Lưu.
3. Triển khai → Tùy chọn triển khai mới → bánh răng → Ứng dụng web. "Thực thi bằng tên": Tôi. "Ai có quyền truy cập": Bất kỳ ai. Bấm Triển khai và cho phép.
4. Chép đường dẫn kết thúc bằng `/exec`, dán vào `luu-tru.json`: `{ "url": "https://script.google.com/macros/s/…/exec" }`.

Sheet có tab TienDo: tên, lần học cuối, số ngày xong, số mục đã nhớ. Đường dẫn này nằm công khai trong repo, nên ai cố tìm cũng đọc hoặc ghi được tiến độ và bài viết nháp. Đừng ghi thông tin riêng tư vào bài viết.
