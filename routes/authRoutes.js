const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");
const User = require("../models/User");


router.post("/registerUser", registerUser);


router.post("/login", loginUser);


router.get("/profile", authMiddleware, async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json(user);
});


router.post("/logout", (req, res) => {
  res.json({ msg: "Logout successful (handled on client)" });
});

module.exports = router;