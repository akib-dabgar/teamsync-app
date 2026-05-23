const UserModel = require('../database/UserSchema');

class UserRepository {
  async create({ email, username, passwordHash }) {
    return UserModel.create({ email, username, passwordHash });
  }

  async findByEmail(email) {
    return UserModel.findOne({ email: email.toLowerCase() });
  }

  async findById(id) {
    return UserModel.findById(id);
  }

  async updateStatus(id, status) {
    return UserModel.findByIdAndUpdate(id, { status }, { new: true });
  }

  async updateLastSeen(id) {
    return UserModel.findByIdAndUpdate(id, { last_seen: new Date(), status: 'offline' }, { new: true });
  }

  async saveRefreshTokenHash(id, hash) {
    return UserModel.findByIdAndUpdate(id, { refreshTokenHash: hash }, { new: true });
  }

  async clearRefreshToken(id) {
    return UserModel.findByIdAndUpdate(id, { refreshTokenHash: null }, { new: true });
  }
}

module.exports = UserRepository;
