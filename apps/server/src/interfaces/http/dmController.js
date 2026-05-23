const DMRepository = require('../../infrastructure/repositories/DMRepository');
const dmRepo = new DMRepository();

// GET /api/dm — list all conversations for current user
const listConversations = async (req, res, next) => {
  try {
    const conversations = await dmRepo.getUserConversations(req.userId);
    res.status(200).json({ success: true, conversations });
  } catch (err) { next(err); }
};

// POST /api/dm/start — start or get a DM with another user
const startConversation = async (req, res, next) => {
  try {
    const { userId: targetUserId } = req.body;
    if (!targetUserId) return res.status(400).json({ success: false, message: 'userId required' });
    if (targetUserId === req.userId) return res.status(400).json({ success: false, message: 'Cannot DM yourself' });
    const conversation = await dmRepo.getOrCreateConversation(req.userId, targetUserId);
    const populated = await dmRepo.getConversationById(conversation._id);
    res.status(200).json({ success: true, conversation: populated });
  } catch (err) { next(err); }
};

// GET /api/dm/:id/messages — get messages for a conversation
const getMessages = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const messages = await dmRepo.getMessages(req.params.id, page);
    res.status(200).json({ success: true, messages: [...messages].reverse() });
  } catch (err) { next(err); }
};

// PATCH /api/dm/:id/read — mark messages as read
const markRead = async (req, res, next) => {
  try {
    await dmRepo.markRead(req.params.id, req.userId);
    res.status(200).json({ success: true });
  } catch (err) { next(err); }
};

module.exports = { listConversations, startConversation, getMessages, markRead };
