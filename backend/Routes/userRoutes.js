const express = require("express");
const router = express.Router();
const { getAllUsers } = require("./../Controllers/userContoller");
const authMiddleware = require("./../Middleware/authMiddleware");

router.get("/", authMiddleware, getAllUsers);

module.exports = router;
