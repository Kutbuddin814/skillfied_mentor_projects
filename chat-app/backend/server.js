const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const http = require("http");
const { Server } = require("socket.io");


const app = express();
const server = http.createServer(app);

const PORT = process.env.PORT || 5000;

// Routes
const authRoutes = require("./routes/authRoutes");
const chatRoutes = require("./routes/chatRoutes");
const userRoutes = require("./routes/userRoutes");
const groupRoutes = require("./routes/groupRoutes");


// Models
const Message = require("./models/Message");

// Middleware
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/users", userRoutes);
app.use("/api/groups", groupRoutes);

// Socket.IO
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

let users = {};

io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);

  // User joins
  socket.on("join", (userId) => {
    users[userId] = socket.id;

    console.log(
      `User ${userId} joined with socket ${socket.id}`
    );

    io.emit(
      "onlineUsers",
      Object.keys(users)
    );
  });
  socket.on("joinGroup", (groupId) => {
    socket.join(groupId);

    console.log(`Joined group ${groupId}`);
  });

  socket.on("sendGroupMessage", async (data) => {
    try {
      const message = await Message.create({
        sender: data.sender,
        groupId: data.groupId,
        text: data.text,
        status: "sent",
      });

      io.to(data.groupId).emit(
        "receiveGroupMessage",
        message
      );

    } catch (error) {
      console.log(error);
    }
  });

  // Send Message
  socket.on("sendMessage", async (data) => {
    try {
      const message = await Message.create({
        sender: data.sender,
        receiver: data.receiver,
        text: data.text,
        status: "sent",
      });

      const receiverSocket = users[data.receiver];

      if (receiverSocket) {

        message.status = "delivered";
        await message.save();

        io.to(receiverSocket).emit(
          "receiveMessage",
          message
        );
      }

      socket.emit("messageSent", message);

    } catch (error) {
      console.log(error);
    }
  });

  // Disconnect
  socket.on("disconnect", () => {
    console.log("User Disconnected:", socket.id);

    for (let userId in users) {
      if (users[userId] === socket.id) {
        delete users[userId];
        break;
      }
    }

    io.emit(
      "onlineUsers",
      Object.keys(users)
    );
  });
});

// Start Server
server.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`);
});