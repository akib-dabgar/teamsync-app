const { getNotifications, markRead, markAllRead, countUnread } = require('../../application/notification/notificationService');

const list = async (req, res, next) => {
  try {
    const [notifications, unread] = await Promise.all([
      getNotifications(req.userId),
      countUnread(req.userId),
    ]);
    res.status(200).json({ success: true, notifications, unread });
  } catch (err) { next(err); }
};

const readOne = async (req, res, next) => {
  try {
    const notification = await markRead(req.params.id, req.userId);
    res.status(200).json({ success: true, notification });
  } catch (err) { next(err); }
};

const readAll = async (req, res, next) => {
  try {
    await markAllRead(req.userId);
    res.status(200).json({ success: true, message: 'All notifications marked read' });
  } catch (err) { next(err); }
};

module.exports = { list, readOne, readAll };
