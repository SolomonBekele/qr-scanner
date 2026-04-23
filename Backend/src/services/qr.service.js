const crypto = require("crypto");

const uuidv4 = () => crypto.randomUUID();
const { createSession, getSession, updateSession } = require("../store/session.store");

const createQRSession = (deviceId, socketId) => {
  const sessionId = uuidv4();

  const session = {
    sessionId,
    deviceId,
    socketId,
    status: "PENDING",
    expiresAt: Date.now() + 60000
  };

  createSession(session);

  return session;
};

const verifySession = (sessionId, deviceId, userId) => {
  const session = getSession(sessionId);

  if (!session) throw new Error("Invalid session");
  if (session.deviceId !== deviceId) throw new Error("Device mismatch");
  if (session.expiresAt < Date.now()) throw new Error("Expired");

  updateSession(sessionId, {
    status: "VERIFIED",
    userId
  });

  return session;
};

module.exports = {
  createQRSession,
  verifySession
};