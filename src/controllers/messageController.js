const Message = require("../models/Message");
const asyncHandler = require("../utils/asyncHandler");

// SEND MESSAGE
const sendMessage = asyncHandler(async (req, res) => {
  const { chatRoomId, content } = req.body;

  const message = await Message.create({ chatRoom: chatRoomId, sender: req.user._id, content });
  const populated = await Message.findById(message._id)
    .populate("sender", "username")
    .populate("chatRoom");

  res.status(201).json(populated);
});

// GET MESSAGES
const getMessages = asyncHandler(async (req, res) => {
  const messages = await Message.find({ chatRoom: req.params.roomId })
    .populate("sender", "username")
    .sort({ createdAt: 1 });

  res.json(messages);
});

// MARK AS READ
const markAsRead = asyncHandler(async (req, res) => {
  await Message.updateMany(
    { chatRoom: req.params.roomId, sender: { $ne: req.user._id }, isRead: false },
    { $set: { isRead: true } }
  );

  res.json({ message: "Messages marked as read" });
});

module.exports = { sendMessage, getMessages, markAsRead };
