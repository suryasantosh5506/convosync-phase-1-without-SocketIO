const mongoose = require("mongoose");
const Conversation = require("./../models/ConversationModel");
const Message = require("./../models/MessageModel");

const getConversation = async (req, res) => {
  try {
    const receiverId = req.params.id;

    if (req.user === receiverId) {
      return res.status(400).json({
        message: "You cannot start a conversation with yourself",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(receiverId)) {
      return res.status(400).json({
        message: "Invalid user id",
      });
    }

    let conversation = await Conversation.findOne({
      participants: {
        $all: [req.user, receiverId],
      },
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [req.user, receiverId],
      });
      return res.status(201).json({
        conversation,
      });
    }

    return res.status(200).json({
      conversation,
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

const sendMessage = async (req, res) => {
  try {
    const receiverId = req.params.id;
    const senderId = req.user;
    const { text } = req.body;

    if (!mongoose.Types.ObjectId.isValid(receiverId)) {
      return res.status(400).json({
        message: "Invalid receiver ID",
      });
    }

    if (senderId === receiverId) {
      return res.status(400).json({
        message: "You cannot send messages to yourself",
      });
    }

    if (!text || !text.trim()) {
      return res.status(400).json({
        message: "Message cannot be empty",
      });
    }

    let conversation = await Conversation.findOne({
      participants: {
        $all: [senderId, receiverId],
      },
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [senderId, receiverId],
      });
    }

    const newMessage = new Message({
      conversation: conversation._id,
      sender: senderId,
      text: text.trim(),
    });

    await newMessage.save();

    conversation.lastMessage = newMessage._id;
    await conversation.save();

    return res.status(201).json({
      message: "Message sent successfully",
      newMessage,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getMessages = async (req, res) => {
  try {
    const receiverId = req.params.id;
    const senderId = req.user;

    if (senderId === receiverId) {
      return res.status(400).json({
        message: "You cannot view messages with yourself",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(receiverId)) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    const conversation = await Conversation.findOne({
      participants: {
        $all: [senderId, receiverId],
      },
    });

    if (!conversation) {
      return res.status(200).json({
        messages: [],
      });
    }

    const messages = await Message.find({
      conversation: conversation._id,
    }).sort({ createdAt: 1 });

    return res.status(200).json({
      messages,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getRecentChats = async (req, res) => {
  try {
    let conversations = await Conversation.find({
      participants: req.user,
    })
      .populate("participants", "-password -email")
      .populate("lastMessage")
      .sort({ updatedAt: -1 });

    conversations = conversations.map((conversation) => ({
      ...conversation.toObject(),

      participants: conversation.participants.filter(
        (participant) => participant._id.toString() !== req.user,
      ),
    }));

    return res.status(200).json({
      conversations,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = { getConversation, sendMessage, getMessages, getRecentChats };
