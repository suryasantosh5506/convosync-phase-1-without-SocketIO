const express = require("express");
const router = express.Router();
const authMiddleware = require("./../Middleware/authMiddleware");
const {
  getConversation,
  sendMessage,
  getMessages,
  getRecentChats,
} = require("./../Controllers/conversationController");

router.get("/", authMiddleware, getRecentChats);
router.get("/:id", authMiddleware, getConversation);
router.post("/:id", authMiddleware, sendMessage);
router.get("/:id/messages", authMiddleware, getMessages);

module.exports = router;
