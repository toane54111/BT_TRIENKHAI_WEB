# BT_TRIENKHAI_WEB - Backend API Trung tâm Đào tạo Tin học

Ứng dụng Backend xây dựng bằng **Node.js** và **Express** cung cấp thông tin trung tâm đào tạo tin học và quản lý danh sách khóa học (không dùng React và chưa kết nối Database, dữ liệu lưu bằng mảng đối tượng trong chương trình).

## 1. Cấu trúc dự án

```text
BT_TRIENKHAI_WEB/
├── data/
│   └── centerData.js          # Thông tin trung tâm & danh sách khóa học mẫu
├── postman/
│   ├── BT_TRIENKHAI_WEB.postman_collection.json
│   ├── BT_TRIENKHAI_WEB_Local.postman_environment.json
│   └── BT_TRIENKHAI_WEB_Render.postman_environment.json
├── server.js                  # Khởi tạo Express Server & các API endpoints
├── package.json
└── README.md
```

## 2. Cài đặt và chạy local

```bash
npm install
npm start
```

Server chạy mặc định tại: `http://localhost:3000` (hoặc theo biến môi trường `PORT` khi triển khai lên Render).

## 3. Danh sách API Endpoints

| STT | Chức năng | Method & Endpoint | Mô tả |
|-----|-----------|-------------------|-------|
| 1 | Kiểm tra trạng thái Server | `GET /health` | Trả về trạng thái hoạt động của Server |
| 2 | Lấy thông tin trung tâm | `GET /api/center` | Trả về tên, địa chỉ, SĐT và email trung tâm |
| 3 | Hiển thị danh sách khóa học | `GET /api/courses` | Trả về toàn bộ danh sách khóa học |
| 3b | Lọc khóa học đang mở | `GET /api/courses?status=true` | Chỉ trả về các khóa học có `status = true` |
| 4 | Xem chi tiết khóa học | `GET /api/courses/:id` | Trả về chi tiết khóa học theo `id` (404 nếu không tồn tại) |
| 5 | Tìm kiếm khóa học theo tên | `GET /api/courses/search?name=React` | Tìm kiếm theo `courseName`, không phân biệt hoa/thường |

## 4. Kiểm thử bằng Postman

1. Mở **Postman** -> Chọn **Import**.
2. Chọn file `postman/BT_TRIENKHAI_WEB.postman_collection.json` và file Environment tương ứng (`Local` hoặc `Render`).
3. Chọn Environment ở góc trên bên phải rồi bấm **Send** hoặc **Run collection**.

## 5. Đường dẫn triển khai

- **GitHub Repository:** https://github.com/toane54111/BT_TRIENKHAI_WEB
- **Render Backend URL:** *(sẽ cập nhật sau khi triển khai Render)*
