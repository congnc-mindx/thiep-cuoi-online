// =============================================================
//  Nội dung thiệp: sửa ở đây, không cần đụng vào code giao diện.
//  Đường dẫn ảnh/nhạc tính từ thư mục public/ (ví dụ public/assets/photos/01.jpg
//  thì ghi 'assets/photos/01.jpg').
// =============================================================

export const wedding = {
  groom: 'Thanh Huân',
  bride: 'Dương Hạnh',

  // Ảnh bìa toàn màn hình.
  hero: 'assets/photos/cover.jpg',
  // Vị trí lấy nét của ảnh bìa trên điện thoại (ảnh ngang bị cắt thành dọc).
  heroFocus: '52% 40%',

  // Ảnh cô dâu chú rể: dùng cho album và rải khắp thiệp (khung polaroid, dải ảnh,
  // thẻ xác nhận, chân trang). Càng nhiều ảnh thiệp càng sinh động.
  // Nên nén ảnh còn cạnh dài khoảng 1600px, dưới 400KB mỗi ảnh.
  // album-01 … album-12 là ảnh demo cắt từ ảnh bìa để xem hiệu ứng: thay bằng ảnh thật.
  // Ảnh thu nhỏ trong thumbs/ được tự tạo khi chạy npm run dev / build.
  photos: [
    'assets/photos/cover.jpg',
    ...Array.from({ length: 12 }, (_, i) => `assets/photos/album-${String(i + 1).padStart(2, '0')}.jpg`),
  ],

  // Ảnh tĩnh cạnh hộp quà mừng ở cuối thiệp.
  giftPhoto: 'assets/photos/cover.jpg',

  // Bố mẹ hai bên. Để trống "" thì tự ẩn.
  families: [
    { side: 'Nhà trai', father: '', mother: '', addr: '' },
    { side: 'Nhà gái', father: '', mother: '', addr: '' },
  ],

  // Các buổi + lịch trình từng buổi. Đếm ngược chạy tới buổi gần nhất (giờ Việt Nam).
  events: [
    {
      id: 'tiec-cuoi',
      name: 'Tiệc cưới',
      day: '2026-12-16',
      time: '17:00',
      venue: 'Nhà văn hóa thôn Đặng',
      addr: '',
      schedule: [
        { time: '16:30', title: 'Đón khách', desc: 'Gia đình hai bên đón tiếp quan khách' },
        { time: '17:00', title: 'Khai tiệc', desc: 'Mời quý khách nhập tiệc' },
        { time: '17:30', title: 'Cô dâu chú rể ra mắt', desc: 'Lời cảm ơn và nâng ly chúc mừng' },
        { time: '18:00', title: 'Giao lưu văn nghệ', desc: 'Các tiết mục do khách mời đăng ký', stage: true },
        { time: '20:00', title: 'Chụp ảnh lưu niệm', desc: 'Tiễn khách, hẹn gặp lại' },
      ],
    },
    {
      id: 'le-cuoi',
      name: 'Lễ cưới',
      day: '2026-12-17',
      time: '15:00',
      venue: 'Nhà văn hóa thôn Đặng',
      addr: '',
      schedule: [
        { time: '14:30', title: 'Đón khách', desc: 'Quan khách và họ hàng hai bên có mặt' },
        { time: '15:00', title: 'Làm lễ thành hôn', desc: 'Nghi lễ trao nhẫn, ra mắt hai họ' },
        { time: '15:30', title: 'Phát biểu', desc: 'Đại diện hai gia đình và khách mời phát biểu', stage: true },
        { time: '16:00', title: 'Cắt bánh, rót rượu', desc: 'Nâng ly chúc phúc đôi uyên ương' },
        { time: '16:30', title: 'Giao lưu & chụp ảnh', desc: 'Văn nghệ góp vui, chụp ảnh cùng cô dâu chú rể', stage: true },
      ],
    },
  ],

  // Hộp mừng cưới. Đặt ảnh QR vào public/assets/qr/. Dòng nào để trống "" sẽ tự ẩn.
  gifts: [
    { role: 'Chú rể', name: 'Thanh Huân', qr: 'assets/qr/chu-re.jpg', bank: '', account: '', holder: '' },
    { role: 'Cô dâu', name: 'Dương Hạnh', qr: 'assets/qr/co-dau.jpg', bank: '', account: '', holder: '' },
  ],

  // Dải ảnh toàn chiều ngang xen giữa thiệp. Nên dùng ảnh ngang, cạnh dài từ 2000px để luôn nét.
  bands: [
    { src: 'assets/photos/cover.jpg', quote: 'Từ hôm nay, mọi con đường đều là đường về nhà.' },
    { src: 'assets/photos/album-12.jpg', quote: 'Cảm ơn vì đã đến, đã ở lại, và đã chọn nhau mỗi ngày.' },
  ],

  // Nhạc nền: đặt file mp3 bài "Yes I Do" vào public/assets/music/yes-i-do.mp3.
  // Chưa có file thì thiệp tự phát bài dự phòng phía sau.
  music: {
    title: 'Yes I Do',
    src: ['assets/music/yes-i-do.mp3', 'assets/music/sweetheart.mp3'],
  },

  // Email Google được vào trang quản trị (…/#/admin). Nhớ thêm cả vào firestore.rules.
  adminEmails: [],

  credit: 'Nguyễn Chí Công',
};

// =============================================================
//  Firebase: Firebase Console → Project settings → Your apps → Web app → Config.
//  Cấu hình web này không phải bí mật, an toàn nhờ firestore.rules.
//  Để trống apiKey thì phản hồi chỉ lưu trên trình duyệt của từng khách.
// =============================================================
export const firebaseConfig = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: '',
  appId: '',
};
