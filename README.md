# Ôn Thi Lập Trình Đa Nền Tảng (Dart & Flutter) — DUT

Ứng dụng web tĩnh (PWA hỗ trợ offline) phục vụ ôn tập lý thuyết cơ bản, luyện tập ngân hàng câu hỏi theo chương và thi thử trắc nghiệm môn **Lập trình Đa nền tảng (Dart & Flutter)**.

## Cấu trúc thư mục

```text
Web/
├── index.html                           # Trang chính (entry point của web & PWA)
├── manifest.json                        # Cấu hình Progressive Web App (PWA)
├── sw.js                                # Service Worker cache offline (scope tại root)
├── README.md                            # Tài liệu hướng dẫn dự án
├── src/                                 # Mã nguồn và dữ liệu ứng dụng
│   ├── css/
│   │   └── style.css                    # Giao diện (Dark / Light mode)
│   ├── js/
│   │   └── app.js                       # Logic học tập, thi thử, lưu tiến độ
│   └── data/
│       └── data.js                      # Lý thuyết & ngân hàng câu hỏi 11 chương
├── assets/                              # Tài nguyên tĩnh (hình ảnh, icon)
│   └── icons/
│       ├── book_icon.ico
│       └── book_icon.png
├── dist/                                # Bản đóng gói phát hành độc lập
│   └── On_Thi_Dart_Flutter_DUT_AllInOne.html
└── docs/                                # Tài liệu gốc & đề cương tham khảo
    ├── slides/
    │   ├── chapter1.pdf
    │   ├── chapter2.pdf
    │   ├── chapter3.pdf
    │   └── chapter4.pdf
    └── De_Cuong_Ly_Thuyet_Co_Ban_Dart_Flutter_MoiNhat.docx
```

## Cách chạy cục bộ

- **Mở nhanh bằng server tĩnh** (khuyên dùng để PWA & Service Worker hoạt động đầy đủ):
  - Dùng VS Code Live Server tại thư mục gốc (`Web/`), hoặc
  - Chạy lệnh tại thư mục gốc:
    ```bash
    npx serve .
    # hoặc
    python -m http.server 8000
    ```
  - Sau đó mở trình duyệt tại địa chỉ tương ứng (ví dụ `http://localhost:8000`).
- **Bản 1 file không cần server:** mở trực tiếp `dist/On_Thi_Dart_Flutter_DUT_AllInOne.html`.

## Triển khai (Deploy)

Do `index.html`, `manifest.json` và `sw.js` nằm trực tiếp ở thư mục gốc, dự án có thể deploy thẳng lên **GitHub Pages**, **Netlify**, **Vercel** hoặc **Cloudflare Pages** mà không cần bước build.
