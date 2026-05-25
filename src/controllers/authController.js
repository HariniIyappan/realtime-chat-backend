const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");

// REGISTER
const register = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  if (await User.findOne({ username })) {
    return res.status(400).json({ message: "User already exists" });
  }

  const user = await User.create({
    username,
    password: await bcrypt.hash(password, 10),
  });

  res.status(201).json({ message: "User registered successfully", user });
});

// LOGIN
const login = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

  res.json({ message: "Login successful", token, user });
});

module.exports = { register, login };
