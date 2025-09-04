import express from "express";
const app = express();
import path from "path";

import http from "http";
// socket-io
import { Server } from "socket.io";

const server = http.createServer(app);

const io = new Server(server,{
  cors:{
    
  }
});

app.use(express.static(path.resolve("./public")));

io.on("connection", (socket) => {
  // console.log("Socket-io connected ", socket.id);
  socket.on("user-message", (message) => {
    // console.log("A new user message ", message);
    io.emit("message", message);
  });
});


const port = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.sendFile("/public/index.html");
});

server.listen(port, () => {
  console.log(`Connecting server on port no. ${port}`);
});
