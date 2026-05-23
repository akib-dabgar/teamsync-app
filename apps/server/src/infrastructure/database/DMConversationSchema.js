const mongoose = require('mongoose');
const dmSchema = new mongoose.Schema({
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }],
  lastMessage: { type: mongoose.Schema.Types.ObjectId, ref: 'DirectMessage' },
  lastMessageAt: { type: Date, default: Date.now },
}, { timestamps: true });

// Ensure unique conversation between 2 users
dmSchema.index({ participants: 1 });

module.exports = mongoose.model('DMConversation', dmSchema);
