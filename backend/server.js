const express = require("express");
const http = require("http");
const socketIo = require("socket.io");
const cors = require("cors");

const app = express();

app.use(cors());

const server = http.createServer(app);

const io = socketIo(server, {
  cors: {
    origin: "*"
  }
});

io.on("connection", (socket) => {

  console.log("User Connected");

  socket.on("busLocation", (data) => {

    console.log(data);

    io.emit("liveBusLocation", data);

  });

});

server.listen(3000, () => {

  console.log("Server Running on Port 3000");

});