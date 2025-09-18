const express = require("express");
const path = require("path");

const indexRouter = require("./routers/index");

const app = express();

// Middleware لفهم بيانات الفورم
app.use(express.urlencoded({ extended: true }));

// إعداد EJS

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// استخدام الراوتر
app.use("/", indexRouter);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});
