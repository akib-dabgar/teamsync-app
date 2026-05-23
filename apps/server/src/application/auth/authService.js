const bcrypt = require('bcryptjs');
const { generateAccessToken, generateRefreshToken, verifyRefreshToken } = require('./tokenHelper');

class AppError extends Error {
  constructor(message, statusCode, code) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

class AuthService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async register({ email, username, password }) {
    const existing = await this.userRepository.findByEmail(email);
    if (existing) throw new AppError('Email already in use', 409, 'EMAIL_TAKEN');

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await this.userRepository.create({ email, username, passwordHash });

    const accessToken = generateAccessToken(user._id.toString());
    const refreshToken = generateRefreshToken(user._id.toString());
    const refreshHash = await bcrypt.hash(refreshToken, 10);
    await this.userRepository.saveRefreshTokenHash(user._id, refreshHash);

    return { accessToken, refreshToken, user: { _id: user._id, email, username } };
  }

  async login({ email, password }) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) throw new AppError('Invalid credentials', 401, 'INVALID_CREDENTIALS');

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) throw new AppError('Invalid credentials', 401, 'INVALID_CREDENTIALS');

    const accessToken = generateAccessToken(user._id.toString());
    const refreshToken = generateRefreshToken(user._id.toString());
    const refreshHash = await bcrypt.hash(refreshToken, 10);
    await this.userRepository.saveRefreshTokenHash(user._id, refreshHash);

    return { accessToken, refreshToken, user: { _id: user._id, email: user.email, username: user.username } };
  }

  async refresh({ refreshToken }) {
    let payload;
    try {
      payload = verifyRefreshToken(refreshToken);
    } catch {
      throw new AppError('Invalid or expired refresh token', 401, 'INVALID_REFRESH_TOKEN');
    }

    const user = await this.userRepository.findById(payload.sub);
    if (!user || !user.refreshTokenHash) throw new AppError('Session expired', 401, 'SESSION_EXPIRED');

    const valid = await bcrypt.compare(refreshToken, user.refreshTokenHash);
    if (!valid) throw new AppError('Invalid refresh token', 401, 'INVALID_REFRESH_TOKEN');

    const newAccessToken = generateAccessToken(user._id.toString());
    return { accessToken: newAccessToken };
  }

  async logout(userId) {
    await this.userRepository.clearRefreshToken(userId);
  }
}

module.exports = AuthService;
