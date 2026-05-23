const DMConversation = require('../database/DMConversationSchema');
const DMMessage = require('../database/DMMessageSchema');

class DMRepository {
  // Get or create a conversation between 2 users
  async getOrCreateConversation(userId1, userId2) {
    const participants = [userId1, userId2].sort(); // sort for consistent lookup
    let conv = await DMConversation.findOne({ participants: { $all: participants, $size: 2 } });
    if (!conv) {
      conv = await DMConversation.create({ participants });
    }
    return conv;
  }

  async getConversationById(id) {
    return DMConversation.findById(id).populate('participants', 'username avatar status');
  }

  // Get all DM conversations for a user
  async getUserConversations(userId) {
    return DMConversation.find({ participants: userId })
      .populate('participants', 'username avatar status')
      .sort({ lastMessageAt: -1 });
  }

  async saveMessage({ conversationId, senderId, content, type = 'text', fileName = null }) {
    const msg = await DMMessage.create({ conversationId, senderId, content, type, fileName });
    // Update conversation lastMessage
    await DMConversation.findByIdAndUpdate(conversationId, {
      lastMessage: msg._id,
      lastMessageAt: new Date(),
    });
    return msg.populate('senderId', 'username avatar');
  }

  async getMessages(conversationId, page = 1, limit = 50) {
    return DMMessage.find({ conversationId })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate('senderId', 'username avatar')
      .lean();
  }

  async markRead(conversationId, userId) {
    return DMMessage.updateMany(
      { conversationId, senderId: { $ne: userId }, read: false },
      { read: true }
    );
  }

  async countUnread(userId) {
    const convs = await DMConversation.find({ participants: userId });
    const convIds = convs.map((c) => c._id);
    return DMMessage.countDocuments({ conversationId: { $in: convIds }, senderId: { $ne: userId }, read: false });
  }
}

module.exports = DMRepository;
