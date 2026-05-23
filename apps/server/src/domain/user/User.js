class User {
  constructor({ email, username, passwordHash, avatar = null, status = 'offline' }) {
    if (!email) throw new Error('email is required');
    if (!username) throw new Error('username is required');
    if (!passwordHash) throw new Error('passwordHash is required');

    this.email = email;
    this.username = username;
    this.passwordHash = passwordHash;
    this.avatar = avatar;
    this.status = status;
    this.last_seen = null;
    this.refreshTokenHash = null;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}

module.exports = User;
