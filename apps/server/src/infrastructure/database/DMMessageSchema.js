const mongoose = require('mongoose');
const dmMessageSchema = new mongoose.Schema({
  conversationId: { type: mongoose.Schema.Types.ObjectId, ref: 'DMConversation', required: true, index: true },
  senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  type: { type: String, enum: ['text', 'file'], default: 'text' },
  fileName: { type: String, default: null },
  read: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('DMMessage', dmMessageSchema);
