const express = require("express");
const app = express();

// Render yêu cầu PORT lấy từ biến môi trường
const PORT = process.env.PORT || 3000;

// Route mặc định
app.get("/", (req, res) => {
  res.send("🚀 Hello from Node.js app on Render!");
});

// Route khác (ví dụ API)
app.get("/api", (req, res) => {
  res.json({ message: "This is a sample API" });
});

app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});
