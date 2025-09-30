const express = require("express");
const cors = require("cors");
const ApiError = require("./app/api-error");   // nhớ import ở đây

const app = express();

app.use(cors());
app.use(express.json());

// route mặc định
app.get("/", (req, res) => {
  res.json({ message: "Welcome to contact book application." });
});

// import và dùng routes
const contactsRouter = require("./app/routes/contact.routes");
app.use("/api/contacts", contactsRouter);

// handle 404 response
app.use((req, res, next) => {
  return next(new ApiError(404, "Resource not found"));
});

// middleware xử lý lỗi tập trung (phải đặt cuối cùng)
app.use((err, req, res, next) => {
  return res.status(err.statusCode || 500).json({
    message: err.message || "Internal Server Error",
  });
});

module.exports = app;
