const NotificationRepository = require('../../infrastructure/repositories/NotificationRepository');
const notifRepo = new NotificationRepository();

const extractMentions = (content) => {
  const regex = /@(\w+)/g;
  const mentions = [];
  let match;
  while ((match = regex.exec(content)) !== null) {
    mentions.push(match[1]);
  }
  return mentions;
};

const createMentionNotifications = async ({ content, messageId, channelId, senderUsername, UserModel, io }) => {
  const mentions = extractMentions(content);
  if (!mentions.length) return;
  for (const username of mentions) {
    const user = await UserModel.findOne({ username });
    if (!user || user.username === senderUsername) continue;
    const notification = await notifRepo.create({ userId: user._id, type: 'mention', messageId, channelId });
    if (io) io.to(`user:${user._id}`).emit('notification', { notification });
  }
};

const getNotifications = async (userId) => notifRepo.findByUser(userId);
const markRead = async (id, userId) => notifRepo.markRead(id, userId);
const markAllRead = async (userId) => notifRepo.markAllRead(userId);
const countUnread = async (userId) => notifRepo.countUnread(userId);

module.exports = { createMentionNotifications, getNotifications, markRead, markAllRead, countUnread, extractMentions };
