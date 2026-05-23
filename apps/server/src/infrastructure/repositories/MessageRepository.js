const MessageModel = require('../database/MessageSchema');

class MessageRepository {
  async create({ channelId, senderId, content, type = 'text', fileName = null }) {
    return MessageModel.create({ channelId, senderId, content, type, fileName });
  }
  async findByChannel(channelId, page = 1, limit = 50) {
    return MessageModel.find({ channelId })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate('senderId', 'username avatar')
      .lean();
  }
  async markRead(messageId, userId) {
    return MessageModel.findByIdAndUpdate(
      messageId,
      { $addToSet: { readBy: userId } },
      { new: true }
    );
  }
}

module.exports = MessageRepository;
