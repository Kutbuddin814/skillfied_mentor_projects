const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const http = require("http");
const { Server } = require("socket.io");

dotenv.config();

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

// Make io available in controllers
app.set("io", io);

// Middleware
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Socket Connection
io.on("connection", (socket) => {
  console.log("🟢 User Connected:", socket.id);

  socket.on("join", (userId) => {
    socket.join(userId);
    console.log(`User ${userId} joined room`);
  });

  socket.on("disconnect", () => {
    console.log("🔴 User Disconnected:", socket.id);
  });
});

// MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log(err));

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/threads", require("./routes/threadRoutes"));
app.use("/api/replies", require("./routes/replyRoutes"));
app.use("/api/votes", require("./routes/voteRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use(
  "/api/notifications",
  require("./routes/notificationRoutes")
);
app.use(
  "/api/notifications",
  require("./routes/notificationRoutes")
);

// Test Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Discussion Forum API Running 🚀",
  });
});

// Start Server
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});