const NotificationModel = require('../database/NotificationSchema');

class NotificationRepository {
  async create({ userId, type, messageId, channelId }) {
    return NotificationModel.create({ userId, type, messageId, channelId });
  }
  async findByUser(userId) {
    return NotificationModel.find({ userId }).sort({ createdAt: -1 }).limit(50).lean();
  }
  async markRead(notificationId, userId) {
    return NotificationModel.findOneAndUpdate(
      { _id: notificationId, userId },
      { read: true },
      { returnDocument: 'after' }
    );
  }
  async markAllRead(userId) {
    return NotificationModel.updateMany({ userId, read: false }, { read: true });
  }
  async countUnread(userId) {
    return NotificationModel.countDocuments({ userId, read: false });
  }
}

module.exports = NotificationRepository;
