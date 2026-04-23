const { verifySession } = require("../services/qr.service");
const { generateToken } = require("../utils/token.util");
const { getIO } = require("../config/socket");

const verifyQR = (req, res) => {
  try {
    const { sessionId, deviceId, userId } = req.body;

    const session = verifySession(sessionId, deviceId, userId);

    const token = generateToken({ userId });

    const io = getIO();

    io.to(session.socketId).emit("web-sync", [
      "qr-code-verified",
      {
        token: { accessToken: token },
        userId
      }
    ]);

    res.json({ success: true });

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports = { verifyQR };