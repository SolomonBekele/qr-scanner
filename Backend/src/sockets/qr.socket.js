const { createQRSession } = require("../services/qr.service");
const { generateQR } = require("../utils/qr.util");

const registerQRSocket = (io) => {
  io.on("connection", (socket) => {
    socket.on("web-sync", async ([event, payload]) => {
      if (event === "generate-qr") {
        const { deviceId } = payload;

        const session = createQRSession(deviceId, socket.id);

        const qr = await generateQR({
          sessionId: session.sessionId,
          deviceId: session.deviceId
        });

        socket.emit("web-sync", [
          "qr-code-generated",
          { status: true, QRCode: qr }
        ]);
      }
    });
  });
};

module.exports = { registerQRSocket };