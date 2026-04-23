require("dotenv").config();
const express = require("express");
const cors = require("cors");

// 🔥 create app FIRST
const app = express();

// 🔥 http + socket
const http = require("http");
const { Server } = require("socket.io");

const server = http.createServer(app);
const io = new Server(server);

// DB
const connectDB = require("./config/db");

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Connect DB
connectDB();

// Routes
app.use("/auth", require("./routes/auth"));
app.use("/projects", require("./routes/project"));
app.use("/tasks", require("./routes/task"));

// 🔥 SOCKET LOGIC
io.on("connection", (socket) => {
  console.log("User connected");

  socket.on("taskUpdated", () => {
    io.emit("refreshTasks");
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

// Start server
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});