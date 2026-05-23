const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    username: { type: String, required: true },
    passwordHash: { type: String, required: true },
    avatar: { type: String, default: null },
    status: { type: String, enum: ['online', 'offline'], default: 'offline' },
    last_seen: { type: Date, default: null },
    refreshTokenHash: { type: String, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
