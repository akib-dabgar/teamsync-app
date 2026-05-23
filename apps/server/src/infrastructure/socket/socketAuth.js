const { verifyAccessToken } = require('../../application/auth/tokenHelper');

const socketAuthMiddleware = (socket, next) => {
  const token = socket.handshake.auth?.token;
  if (!token) return next(new Error('NO_TOKEN'));

  try {
    const payload = verifyAccessToken(token);
    socket.userId = payload.sub;
    next();
  } catch {
    next(new Error('INVALID_TOKEN'));
  }
};

module.exports = socketAuthMiddleware;
