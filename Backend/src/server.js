const http = require("http");
const app = require("./app");
const { initSocket } = require("./config/socket");
const { registerQRSocket } = require("./sockets/qr.socket");
const { PORT } = require("./config");

const server = http.createServer(app);
const io = initSocket(server);

registerQRSocket(io);

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});