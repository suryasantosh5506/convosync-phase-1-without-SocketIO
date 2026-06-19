const express = require("express");
const router = express.Router();
const authMiddleware = require("./../Middleware/authMiddleware");
const {
  registerUser,
  login,
  getUserDetails,
} = require("./../Controllers/authController");

router.post("/signup", registerUser);
router.post("/login", login);
router.get("/me", authMiddleware, getUserDetails);

module.exports = router;
