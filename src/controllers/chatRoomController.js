const ChatRoom = require("../models/ChatRoom");
const asyncHandler = require("../utils/asyncHandler");

// START PRIVATE CHAT
const startChat = asyncHandler(async (req, res) => {
  const { _id: currentUserId } = req.user;
  const { userId: otherUserId } = req.params;

  let room = await ChatRoom.findOne({ users: { $all: [currentUserId, otherUserId] }, name: null });

  if (!room) {
    room = await ChatRoom.create({ users: [currentUserId, otherUserId] });
  }

  await room.populate("users", "-password");
  res.status(200).json(room);
});

// GET MY CHATS
const getMyChats = asyncHandler(async (req, res) => {
  const rooms = await ChatRoom.find({ users: req.user._id }).populate("users", "-password");
  res.json(rooms);
});

// GET ROOM BY ID
const getRoomById = asyncHandler(async (req, res) => {
  const room = await ChatRoom.findById(req.params.roomId).populate("users", "-password");
  if (!room) return res.status(404).json({ message: "Room not found" });
  res.json(room);
});

// CREATE GROUP CHAT
const createGroup = asyncHandler(async (req, res) => {
  const { name, userIds } = req.body;

  if (!name || !Array.isArray(userIds)) {
    return res.status(400).json({ message: "Invalid group data" });
  }

  const participants = [...new Set([...userIds, String(req.user._id)])];
  const room = await ChatRoom.create({ name, users: participants });
  await room.populate("users", "-password");

  res.status(201).json(room);
});

module.exports = { startChat, getMyChats, getRoomById, createGroup };
