const ChatService = require('../../application/chat/chatService');
const ChannelRepository = require('../../infrastructure/repositories/ChannelRepository');
const MessageRepository = require('../../infrastructure/repositories/MessageRepository');

const chatService = new ChatService(new ChannelRepository(), new MessageRepository());

const createChannel = async (req, res, next) => {
  try {
    const channel = await chatService.createChannel({ ...req.body, createdBy: req.userId });
    res.status(201).json({ success: true, channel });
  } catch (err) { next(err); }
};

const listChannels = async (req, res, next) => {
  try {
    const channels = await chatService.listChannels();
    res.status(200).json({ success: true, channels });
  } catch (err) { next(err); }
};

const joinChannel = async (req, res, next) => {
  try {
    const channel = await chatService.joinChannel({ channelId: req.params.id, userId: req.userId });
    res.status(200).json({ success: true, channel });
  } catch (err) { next(err); }
};

const getMessages = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const messages = await chatService.getHistory({ channelId: req.params.id, page });
    res.status(200).json({ success: true, messages });
  } catch (err) { next(err); }
};

module.exports = { createChannel, listChannels, joinChannel, getMessages };
