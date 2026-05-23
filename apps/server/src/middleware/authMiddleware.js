const { verifyAccessToken } = require('../application/auth/tokenHelper');

const authMiddleware = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'No token provided', code: 'NO_TOKEN' });
  }
  const token = header.split(' ')[1];
  try {
    const payload = verifyAccessToken(token);
    req.userId = payload.sub;
    next();
  } catch {
    return res.status(401).json({ success: false, message: 'Token invalid or expired', code: 'INVALID_TOKEN' });
  }
};

module.exports = authMiddleware;
