const express = require("express");

const {
  sendMessage,
  getMessages,
  markAsRead,
} = require("../controllers/messageController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();


router.post(
  "/",
  protect,
  sendMessage
);


router.get(
  "/:roomId",
  protect,
  getMessages
);

router.put(
  "/read/:roomId",
  protect,
  markAsRead
);

module.exports = router;