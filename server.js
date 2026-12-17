const express = require("express");
const cors = require("cors");
const { centerInfo, courses } = require("./data/centerData");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Route gốc giới thiệu hệ thống và danh sách endpoints
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Chào mừng đến với Backend API Trung tâm Đào tạo Tin học SmartTech",
    endpoints: {
      health: "GET /health",
      center: "GET /api/center",
      allCourses: "GET /api/courses",
      openCourses: "GET /api/courses?status=true",
      searchCourses: "GET /api/courses/search?name=React",
      courseDetail: "GET /api/courses/:id",
    },
  });
});

// Chức năng 1: Kiểm tra trạng thái Server
// Endpoint: GET /health
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Server đang hoạt động bình thường",
    timestamp: new Date().toISOString(),
  });
});

// Chức năng 2: Lấy thông tin trung tâm
// Endpoint: GET /api/center
app.get("/api/center", (req, res) => {
  res.status(200).json({
    message: "Lấy thông tin trung tâm thành công",
    data: centerInfo,
  });
});

// Chức năng 3: Hiển thị danh sách khóa học (có hỗ trợ lọc các khóa học đang mở)
// Endpoint: GET /api/courses hoặc GET /api/courses?status=true (hoặc ?open=true)
app.get("/api/courses", (req, res) => {
  const { status, open } = req.query;
  const filterParam = status !== undefined ? status : open;

  if (filterParam !== undefined) {
    const normalized = String(filterParam).trim().toLowerCase();

    if (normalized === "true" || normalized === "1" || normalized === "open") {
      const openCourses = courses.filter((course) => course.status === true);
      return res.status(200).json({
        message: "Lấy danh sách các khóa học đang mở thành công",
        filter: "status=true",
        total: openCourses.length,
        data: openCourses,
      });
    }

    if (normalized === "false" || normalized === "0" || normalized === "closed") {
      const closedCourses = courses.filter((course) => course.status === false);
      return res.status(200).json({
        message: "Lấy danh sách các khóa học chưa mở / đã đóng thành công",
        filter: "status=false",
        total: closedCourses.length,
        data: closedCourses,
      });
    }

    return res.status(400).json({
      message:
        "Tham số lọc không hợp lệ. Vui lòng sử dụng ?status=true để lọc khóa học đang mở hoặc ?status=false để lọc khóa học đã đóng.",
    });
  }

  return res.status(200).json({
    message: "Lấy toàn bộ danh sách khóa học thành công",
    total: courses.length,
    data: courses,
  });
});

// Chức năng 5: Tìm kiếm khóa học theo tên (không phân biệt chữ hoa / chữ thường)
// Lưu ý: Khai báo trước /api/courses/:id để tránh bị nhầm "search" là ":id"
// Endpoint: GET /api/courses/search?name=React
app.get("/api/courses/search", (req, res) => {
  const rawName = req.query.name;

  if (!rawName || String(rawName).trim() === "") {
    return res.status(400).json({
      message:
        "Vui lòng nhập từ khóa tìm kiếm trong tham số 'name' (ví dụ: /api/courses/search?name=React)",
    });
  }

  const keyword = String(rawName).trim().toLowerCase();
  const matchedCourses = courses.filter((course) =>
    course.courseName.toLowerCase().includes(keyword)
  );

  if (matchedCourses.length === 0) {
    return res.status(404).json({
      message: `Không tìm thấy khóa học nào phù hợp với từ khóa "${String(rawName).trim()}"`,
      keyword: String(rawName).trim(),
      total: 0,
      data: [],
    });
  }

  return res.status(200).json({
    message: `Tìm thấy ${matchedCourses.length} khóa học phù hợp với từ khóa "${String(rawName).trim()}"`,
    keyword: String(rawName).trim(),
    total: matchedCourses.length,
    data: matchedCourses,
  });
});

// Chức năng 4: Xem chi tiết khóa học theo mã id
// Endpoint: GET /api/courses/:id
app.get("/api/courses/:id", (req, res) => {
  const courseId = Number(req.params.id);

  if (!Number.isInteger(courseId) || courseId <= 0) {
    return res.status(400).json({
      message: `Mã khóa học "${req.params.id}" không hợp lệ. Mã khóa học phải là số nguyên dương.`,
    });
  }

  const course = courses.find((item) => item.id === courseId);

  if (!course) {
    return res.status(404).json({
      message: `Không tìm thấy khóa học có mã id = ${courseId}`,
    });
  }

  return res.status(200).json({
    message: "Lấy thông tin chi tiết khóa học thành công",
    data: course,
  });
});

// Xử lý route không tồn tại (404)
app.use((req, res) => {
  res.status(404).json({
    message: `Không tìm thấy đường dẫn ${req.method} ${req.originalUrl}`,
  });
});

// Khởi động Server
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
