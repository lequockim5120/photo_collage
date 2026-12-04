// 1. Import thư viện
const { dir } = require("console");
const express = require("express");
const path = require("path");

// 2. Khởi tạo Express
const app = express();

// 3. Khai báo cổng
const PORT = process.env.PORT || 3000;

// 4. Phục vụ website: Nó cho phép trình duyệt truy cập các file HTML,
// CSS và JavaScript nằm trong thư mục public.
app.use(express.static(path.join(__dirname, "public")));

// 5. Khởi chạy server
app.listen(PORT, () => {
  console.log(`Server is running in http://localhost:${PORT}`);
});
