// Thông tin trung tâm đào tạo tin học
const centerInfo = {
  name: "Trung tâm Đào tạo Tin học SmartTech",
  address: "Số 1 Võ Văn Ngân, Phường Linh Chiểu, TP. Thủ Đức, TP. Hồ Chí Minh",
  phone: "028 3896 8641",
  email: "contact@smarttech-edu.vn",
};

// Danh sách các khóa học mẫu
// Thuộc tính: id (Number), courseName (String), duration (Number - giờ),
// tuition (Number - VND), description (String), status (Boolean - trạng thái mở lớp)
const courses = [
  {
    id: 1,
    courseName: "Lập trình ReactJS từ cơ bản đến nâng cao",
    duration: 48,
    tuition: 4500000,
    description:
      "Xây dựng giao diện web hiện đại với React Hooks, React Router, Context API và kết nối RESTful API.",
    status: true,
  },
  {
    id: 2,
    courseName: "Lập trình Backend với Node.js và Express",
    duration: 45,
    tuition: 4200000,
    description:
      "Thiết kế RESTful API chuẩn, xử lý middleware, tổ chức mã nguồn và triển khai lên Internet với Render.",
    status: true,
  },
  {
    id: 3,
    courseName: "Phát triển ứng dụng di động với React Native",
    duration: 54,
    tuition: 5200000,
    description:
      "Xây dựng ứng dụng đa nền tảng cho iOS và Android sử dụng hệ sinh thái React Native.",
    status: true,
  },
  {
    id: 4,
    courseName: "Cơ sở dữ liệu SQL và MongoDB thực chiến",
    duration: 36,
    tuition: 3500000,
    description:
      "Thiết kế lược đồ dữ liệu quan hệ (PostgreSQL/MySQL) và NoSQL (MongoDB) cho hệ thống phần mềm.",
    status: false,
  },
  {
    id: 5,
    courseName: "Kiểm thử phần mềm và kiểm thử API với Postman",
    duration: 30,
    tuition: 3000000,
    description:
      "Lập kịch bản kiểm thử, tự động hóa kiểm thử REST API với Postman Collection và Newman.",
    status: true,
  },
  {
    id: 6,
    courseName: "Lập trình Python cho Phân tích dữ liệu",
    duration: 40,
    tuition: 3800000,
    description:
      "Làm sạch, phân tích và trực quan hóa dữ liệu thực tế bằng Python, NumPy, Pandas và Matplotlib.",
    status: false,
  },
];

module.exports = {
  centerInfo,
  courses,
};
