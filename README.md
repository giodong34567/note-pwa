# 📝 Notes PWA - Ứng dụng ghi chú Progressive Web App

## 📋 Mô tả dự án

Notes PWA là một ứng dụng ghi chú hiện đại được xây dựng như một Progressive Web App (PWA), cho phép người dùng tạo, chỉnh sửa và quản lý ghi chú với khả năng hoạt động offline và hỗ trợ Markdown.

## ✨ Tính năng chính

### 🔧 Chức năng cơ bản
- ✅ **Tạo ghi chú mới**: Tạo và lưu ghi chú với tiêu đề và nội dung
- ✅ **Chỉnh sửa ghi chú**: Cập nhật nội dung ghi chú hiện có
- ✅ **Xóa ghi chú**: Xóa ghi chú không cần thiết với xác nhận
- ✅ **Tìm kiếm**: Tìm kiếm ghi chú theo tiêu đề và nội dung
- ✅ **Sắp xếp**: Ghi chú được sắp xếp theo thời gian cập nhật mới nhất

### 🎨 Hỗ trợ Markdown
- ✅ **Render Markdown**: Hiển thị nội dung Markdown với định dạng đẹp
- ✅ **Xem trước**: Chuyển đổi giữa chế độ chỉnh sửa và xem trước
- ✅ **Cú pháp hỗ trợ**: 
  - Tiêu đề (# ## ###)
  - **In đậm** và *in nghiêng*
  - `Code inline`
  - [Liên kết](URL)

### 📱 Progressive Web App
- ✅ **Offline Support**: Hoạt động hoàn toàn offline
- ✅ **Installable**: Có thể cài đặt như ứng dụng native
- ✅ **Service Worker**: Cache tài nguyên để tải nhanh
- ✅ **Responsive**: Giao diện thích ứng với mọi thiết bị
- ✅ **App Manifest**: Cấu hình PWA đầy đủ

### 💾 Lưu trữ dữ liệu
- ✅ **IndexedDB**: Lưu trữ dữ liệu local với IndexedDB
- ✅ **Auto-save**: Tự động lưu khi chỉnh sửa
- ✅ **Persistent Storage**: Dữ liệu được lưu trữ bền vững

## 🛠️ Công nghệ sử dụng

- **Frontend**: TypeScript, HTML5, CSS3
- **Build Tool**: Vite
- **PWA**: Service Worker, Web App Manifest
- **Storage**: IndexedDB
- **Styling**: CSS Custom Properties, Flexbox, Grid

## 🚀 Cách chạy dự án

### Yêu cầu hệ thống
- Node.js (phiên bản 16 trở lên)
- npm hoặc yarn

### Cài đặt và chạy

1. **Clone repository**
```bash
git clone <repository-url>
cd my-pwa-app
```

2. **Cài đặt dependencies**
```bash
npm install
```

3. **Chạy development server**
```bash
npm run dev
```

4. **Build cho production**
```bash
npm run build
```

5. **Preview build**
```bash
npm run preview
```

## 📱 Cài đặt PWA

### Trên Desktop (Chrome/Edge)
1. Mở ứng dụng trong trình duyệt
2. Nhấn vào biểu tượng "Install" trên thanh địa chỉ
3. Hoặc vào Menu > Install App

### Trên Mobile (Android)
1. Mở ứng dụng trong Chrome
2. Nhấn "Add to Home Screen" từ menu
3. Ứng dụng sẽ xuất hiện như app native

### Trên Mobile (iOS)
1. Mở ứng dụng trong Safari
2. Nhấn nút "Share" > "Add to Home Screen"
3. Ứng dụng sẽ được thêm vào màn hình chính

## 🎯 Hướng dẫn sử dụng

### Tạo ghi chú mới
1. Nhấn nút "**+ Tạo ghi chú mới**"
2. Nhập tiêu đề và nội dung
3. Ghi chú sẽ được tự động lưu

### Chỉnh sửa ghi chú
1. Nhấn vào ghi chú trong danh sách bên trái
2. Chỉnh sửa tiêu đề hoặc nội dung
3. Nhấn "**Lưu**" hoặc để tự động lưu

### Sử dụng Markdown
- **Tiêu đề**: `# Tiêu đề lớn`, `## Tiêu đề vừa`, `### Tiêu đề nhỏ`
- **In đậm**: `**văn bản**`
- **In nghiêng**: `*văn bản*`
- **Code**: `` `code` ``
- **Liên kết**: `[text](URL)`

### Tìm kiếm
- Sử dụng ô tìm kiếm ở đầu danh sách ghi chú
- Tìm kiếm theo tiêu đề và nội dung

## 🔧 Cấu trúc dự án

```
my-pwa-app/
├── public/
│   ├── manifest.json      # PWA manifest
│   ├── sw.js             # Service Worker
│   └── vite.svg          # App icon
├── src/
│   ├── main.ts           # Entry point
│   ├── notes-app.ts      # Main application logic
│   └── style.css         # Styles
├── index.html            # HTML template
├── package.json         # Dependencies
└── README.md            # Documentation
```

## 🌟 Tính năng nổi bật

### 1. **Offline First**
- Ứng dụng hoạt động hoàn toàn offline
- Dữ liệu được đồng bộ khi có kết nối mạng

### 2. **Modern UI/UX**
- Giao diện hiện đại, thân thiện
- Responsive design cho mọi thiết bị
- Dark mode support

### 3. **Performance**
- Tải nhanh nhờ Service Worker caching
- Smooth animations và transitions
- Optimized bundle size

### 4. **Accessibility**
- Keyboard navigation
- Screen reader friendly
- High contrast support

## 🚀 Triển khai

### GitHub Pages
1. Build project: `npm run build`
2. Deploy thư mục `dist/` lên GitHub Pages

### Netlify
1. Connect repository với Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`

### Vercel
1. Import project vào Vercel
2. Framework preset: Vite
3. Deploy tự động

## 📄 License

MIT License - Xem file LICENSE để biết thêm chi tiết.

## 👨‍💻 Tác giả

**Tên sinh viên**: [Tên của bạn]
**MSSV**: [Mã số sinh viên]
**Lớp**: [Tên lớp]

## 📞 Liên hệ

- Email: [email@example.com]
- GitHub: [github.com/username]

---

**Lưu ý**: Đây là dự án học tập cho môn học Progressive Web App. Ứng dụng được xây dựng với mục đích học tập và nghiên cứu.
