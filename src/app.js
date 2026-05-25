const express = require("express");

const cors = require("cors");

const authRoutes = require("./routes/authRoutes");

const chatRoomRoutes = require("./routes/chatRoomRoutes");

const messageRoutes = require("./routes/messageRoutes");

const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/chatrooms", chatRoomRoutes);

app.use("/api/messages", messageRoutes);

app.use("/api/users", userRoutes);

module.exports = app;