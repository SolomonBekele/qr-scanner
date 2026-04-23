const { io } = require("socket.io-client");

module.exports = {
  socket: io("http://localhost:4000", {
    transports: ["websocket"]
  })
};