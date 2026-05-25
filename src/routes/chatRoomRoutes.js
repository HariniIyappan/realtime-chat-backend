const express = require("express");
const { startChat, getMyChats, getRoomById, createGroup } = require("../controllers/chatRoomController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/start/:userId", protect, startChat);
router.post("/create-group", protect, createGroup);
router.get("/my-chats", protect, getMyChats);
router.get("/:roomId", protect, getRoomById);

module.exports = router;
