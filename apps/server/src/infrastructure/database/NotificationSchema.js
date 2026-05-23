const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  type: { type: String, enum: ['mention', 'message'], default: 'mention' },
  messageId: { type: mongoose.Schema.Types.ObjectId, ref: 'Message' },
  channelId: { type: mongoose.Schema.Types.ObjectId, ref: 'Channel' },
  read: { type: Boolean, default: false },
}, { timestamps: true });
module.exports = mongoose.model('Notification', schema);
