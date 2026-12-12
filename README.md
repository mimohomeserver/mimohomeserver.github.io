# Mimo Home Server – Trader API EA

Hệ thống hỗ trợ kết nối MetaTrader 5 (MT5) với nền tảng web để theo dõi, quản lý và phân tích dữ liệu giao dịch.

## Giới thiệu

Dự án gồm giao diện web dành cho người dùng và một dịch vụ API riêng. Các Expert Advisor (EA) chạy trong MT5 gửi dữ liệu giao dịch lên API; giao diện web đọc dữ liệu từ API để hiển thị.

## Các thành phần

| Thành phần | Vai trò |
|---|---|
| **Website** | Giao diện quản lý và phân tích giao dịch, được lưu trong thư mục `docs/`. |
| **GitHub Pages** | Xuất bản website từ thư mục `docs/` của nhánh `main`. |
| **Backend API** | Xử lý yêu cầu, nhận dữ liệu từ MT5 và cung cấp dữ liệu cho website. Mã nguồn nằm trong repository [Trader_API_EA](https://github.com/mimohomeserver/Trader_API_EA). |
| **Render** | Vận hành Backend API. |
| **MT5 Expert Advisors** | Chạy trên MetaTrader 5 và đồng bộ dữ liệu với Backend API. |

## Địa chỉ hệ thống

- **Website:** https://mimohomeserver.github.io/
- **Backend API:** https://mimohomeserverapi.onrender.com
- **Repository Backend:** https://github.com/mimohomeserver/Trader_API_EA

## Cấu trúc repository này

```text
.
└── docs/
    ├── index.html       # Trang chính của website
    ├── settings.html   # Trang cấu hình
    ├── auth.js         # Xử lý xác thực phía giao diện
    ├── config.js       # Cấu hình Firebase phía client
    └── ...             # Tài nguyên giao diện và mã hỗ trợ
```

GitHub Pages hiện được cấu hình xuất bản từ `docs/`. Vì vậy, `README.md` ở thư mục gốc chỉ dùng để giới thiệu dự án trên GitHub, không phải là trang chủ của website.

## Dữ liệu và bảo mật

- Website giao tiếp với Backend API qua HTTPS.
- SQLite là cơ sở dữ liệu vận hành chính của Backend.
- MongoDB Atlas được dùng để lưu các bản sao lưu SQLite và hỗ trợ khôi phục.
- Firebase Authentication và Firestore được sử dụng cho xác thực, phân quyền và mẫu cấu hình cá nhân.
- Không đưa API key bí mật, mật khẩu, token hoặc thông tin kết nối riêng tư vào mã nguồn công khai. Các bí mật phía máy chủ cần được lưu trong biến môi trường của dịch vụ.

## Lưu ý

README này chỉ mô tả tổng quan kiến trúc và cách tổ chức repository. Không thay đổi chức năng website, Backend API hay các EA.
