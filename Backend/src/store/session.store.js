const sessions = new Map();

const createSession = (session) => {
  sessions.set(session.sessionId, session);
};

const getSession = (sessionId) => {
  return sessions.get(sessionId);
};

const updateSession = (sessionId, data) => {
  const session = sessions.get(sessionId);
  if (session) {
    sessions.set(sessionId, { ...session, ...data });
  }
};

module.exports = {
  createSession,
  getSession,
  updateSession
};