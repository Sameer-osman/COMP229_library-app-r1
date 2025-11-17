const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const router = express.Router();

router.post("/register", async (req, res) => {
  const hashedPassword = await bcrypt.hash("project1", 10);
  const user = new User({
    username: "semir",
    password: hashedPassword
  });
  await user.save();
  res.json({ message: "User registered" });
});

router.post("/login", async (req, res) => {
  const user = await User.findOne({ username: req.body.username });
  if (!user) return res.json({ message: "Invalid username" });

  const validPassword = await bcrypt.compare(req.body.password, user.password);
  if (!validPassword) return res.json({ message: "Invalid password" });

  const token = jwt.sign({ id: user._id }, "secretkey");
  res.json({ token });
});

module.exports = router;
