# Thiệp cưới online · Thanh Huân & Dương Hạnh

Website thiệp mời cưới một trang, thiết kế ưu tiên điện thoại, dựng bằng **React** (Vite) và lưu phản hồi, lời chúc bằng **Firebase**. Đăng lên GitHub Pages là dùng được.

- **Tiệc cưới:** 17h00, thứ Tư 16/12/2026 (8/11 năm Bính Ngọ)
- **Lễ cưới:** 15h00, thứ Năm 17/12/2026 (9/11 năm Bính Ngọ)
- **Địa điểm:** Nhà văn hóa thôn Đặng

## Thiệp có gì

| Phần | Mô tả |
| --- | --- |
| Mở thiệp | Phong bì có dấu sáp ghi tên khách, chạm để mở và bật nhạc nền |
| Bìa | Ảnh cưới toàn màn hình phóng chậm, tên cô dâu chú rể, ngày cưới |
| Lời mời | Ảnh polaroid (băng dính, dấu sáp, cành hoa khô), lời mời theo tên khách, bố mẹ hai bên |
| Dải ảnh | Ảnh cô dâu chú rể toàn chiều ngang trôi theo cuộn, kèm câu chữ |
| Sự kiện cưới | Giờ, thứ, ngày, ngày âm lịch tự tính, địa điểm, nút Google Maps |
| Lịch trình | Dòng thời gian từng buổi, chuyển tab giữa các buổi, danh sách tiết mục khách đã đăng ký |
| Lịch & đếm ngược | Lịch tháng đánh dấu tim ngày cưới, đếm ngược tới buổi gần nhất theo giờ Việt Nam |
| Album | Coverflow 3D vuốt được, tự chạy, lưới ảnh, xem ảnh lớn và phóng to bằng hai ngón |
| Xác nhận tham dự | Bên mời, tham dự hay không, số người, **đăng ký tiết mục âm nhạc / phát biểu** (tên tiết mục, người biểu diễn, buổi, thời lượng, ghi chú cho MC), lời chúc |
| Sổ lời chúc | Cập nhật tức thì khi có khách gửi |
| Hộp quà mừng | Phong bì nhấn để mở, bảng QR trượt từ dưới lên, lưu QR, sao chép số tài khoản |
| Thanh điều hướng | Thanh dưới đáy kiểu ứng dụng điện thoại, nút đĩa nhạc xoay |
| Trang quản trị | `…/#/admin`: thống kê số khách, danh sách phản hồi, tiết mục theo từng buổi cho MC, ẩn lời chúc, xuất CSV |

Khách bật chế độ giảm chuyển động trên máy thì các hiệu ứng tự tắt.

## Công nghệ

React 18 · Vite 5 · Firebase (Firestore, Authentication) · Framer Motion (hiệu ứng) · Swiper (coverflow) · Yet Another React Lightbox (xem ảnh) · Lucide (biểu tượng). Font Playfair Display, Lora, Montserrat, Great Vibes từ Google Fonts.

## Cấu trúc

```
index.html               Khung trang, font, thẻ chia sẻ mạng xã hội
src/config.js            Nội dung thiệp: tên, ảnh, các buổi, lịch trình, mừng cưới, cấu hình Firebase
src/App.jsx              Ghép các phần của thiệp, nhạc nền
src/components/          Từng phần: Opening, Hero, Invitation, Events, Schedule, Countdown, Gallery, RsvpForm, Wishes, GiftBox…
src/admin/Admin.jsx      Trang quản trị cho cô dâu chú rể
src/lib/db.js            Đọc, ghi Firebase (tự lưu trên trình duyệt khi chưa cấu hình)
src/lib/lunar.js         Đổi ngày dương sang âm lịch Việt Nam
src/styles/global.css    Giao diện, màu sắc
public/assets/photos/    Ảnh cô dâu chú rể
public/assets/qr/        Ảnh QR mừng cưới (chu-re.jpg, co-dau.jpg)
public/assets/music/     Nhạc nền
firestore.rules          Luật bảo mật Firestore
.github/workflows/       Tự build và đăng lên GitHub Pages
```

## Chạy trên máy

```bash
npm install
npm run dev
```

Mở địa chỉ hiện ra (thường là http://localhost:5173). Điện thoại cùng Wi-Fi mở địa chỉ `Network` để xem thử.

## Tùy chỉnh nhanh

Hầu hết nội dung nằm trong `src/config.js`:

- `photos`: chép ảnh vào `public/assets/photos/` rồi liệt kê. Ảnh được rải khắp thiệp, càng nhiều càng đẹp.
- `events`: các buổi và `schedule` (lịch trình từng buổi). Mục có `stage: true` được đánh dấu là phần giao lưu.
- `families`, `gifts`, `quotes`: bố mẹ hai bên, thông tin mừng cưới, câu chữ trên dải ảnh.
- Gửi thiệp kèm tên khách: thêm `?name=Tên khách` vào cuối đường dẫn, ví dụ `.../?name=Anh%20C%C3%B4ng`.

## Kết nối Firebase

1. Vào https://console.firebase.google.com, tạo dự án.
2. **Build → Firestore Database → Create database** (chọn vùng `asia-southeast1`).
3. **Build → Authentication → Get started**, bật **Anonymous** và **Google**.
4. **Authentication → Settings → Authorized domains**: thêm `<tên-github>.github.io`.
5. **Project settings → Your apps → Web (</>)**, sao chép `firebaseConfig` dán vào `src/config.js`.
6. Mở `firestore.rules`, thay `email-cua-ban@gmail.com` bằng Gmail của cô dâu, chú rể; dán vào **Firestore → Rules → Publish**. Thêm cùng email vào `adminEmails` trong `src/config.js`.

Mỗi khách được cấp một mã ẩn danh trên máy, gửi lại thì cập nhật phản hồi cũ chứ không tạo bản trùng. Phản hồi đầy đủ chỉ cô dâu chú rể xem được; sổ lời chúc chỉ công khai tên, lời chúc và tên tiết mục.

## Đăng lên GitHub Pages

Repo → **Settings → Pages → Source: GitHub Actions**. Mỗi lần đẩy code lên nhánh `main`, thiệp tự build và cập nhật.

Để Zalo, Facebook hiện ảnh khi gửi link, sửa `og:image` trong `index.html` thành đường dẫn đầy đủ tới ảnh bìa.

## Ghi chú

- Nhạc nền: bản thu *Let Me Call You Sweetheart* năm 1911, nguồn https://www.loc.gov/item/jukebox-646117/

---

Thiết kế bởi **Nguyễn Chí Công**.
