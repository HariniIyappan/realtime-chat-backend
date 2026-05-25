const User = require("../models/User");
const ChatRoom = require("../models/ChatRoom");
const Message = require("../models/Message");
const asyncHandler = require("../utils/asyncHandler");

const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find({ _id: { $ne: req.user._id } }).select("-password").lean();

  const usersWithUnread = await Promise.all(
    users.map(async (u) => {
      const room = await ChatRoom.findOne({ users: { $all: [req.user._id, u._id] } });
      const unreadCount = room
        ? await Message.countDocuments({ chatRoom: room._id, sender: u._id, isRead: false })
        : 0;
      return { ...u, unreadCount };
    })
  );

  res.json(usersWithUnread);
});

module.exports = { getUsers };
