const express = require("express");
const router = express.Router();
const { users, User } = require("../models/User");

// صفحة إنشاء يوزر
router.get("/createUser", (req, res) => {
  res.render("createUser");
});

// استقبال بيانات يوزر جديد
router.post("/users", (req, res) => {
  const { name, email, age, bio } = req.body;
  if (!email.includes("@")) {
    return res.send("Invalid email format!");
  }
  if (age && (age < 18 || age > 120)) {
    return res.send("Age must be between 18 and 120.");
  }
  if (bio && bio.length > 200) {
    return res.send("Bio must be less than 200 characters.");
  }

  const newUser = new User(name, email, age, bio);
  users.push(newUser);
  res.redirect("/users");
});

// عرض كل المستخدمين
router.get("/users", (req, res) => {
  res.render("users", { users });
});

// البحث
router.get("/search", (req, res) => {
  const { name, email } = req.query;
  let results = users;

  if (name) {
    results = results.filter(u => 
      u.name.toLowerCase().includes(name.toLowerCase())
    );
  }
  if (email) {
    results = results.filter(u =>
      u.email.toLowerCase().includes(email.toLowerCase())
    );
  }

  res.render("search", { results });
});

module.exports = router;
