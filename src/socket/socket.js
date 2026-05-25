const Message = require("../models/Message");

const socketHandler = (io) => {

  io.on("connection", (socket) => {

    console.log("User Connected:", socket.id);


    //  to join private room 
    socket.on("joinRoom", (roomId) => {

      socket.join(roomId);

      console.log(`Joined room ${roomId}`);

    });


    // TYPING INDICATORS
    socket.on("typing", (data) => {
      socket.to(data.roomId).emit("userTyping", { userId: data.userId, username: data.username });
    });

    socket.on("stopTyping", (data) => {
      socket.to(data.roomId).emit("userStopTyping", { userId: data.userId });
    });

    socket.on("sendMessage", async (data) => {

      try {

        const message = await Message.create({

          chatRoom: data.chatRoomId,

          sender: data.senderId,

          content: data.content,

        });

        const populatedMessage = await Message.findById(
          message._id
        )
          .populate("sender", "username");

        io.to(data.chatRoomId).emit(
          "receiveMessage",
          populatedMessage
        );

      } catch (error) {

        console.log(error.message);

      }

    });


    // DISCONNECT
    socket.on("disconnect", () => {

      console.log("User Disconnected");
    });

  });

};

module.exports = socketHandler;