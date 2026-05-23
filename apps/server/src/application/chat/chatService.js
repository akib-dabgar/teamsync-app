class AppError extends Error {
  constructor(message, statusCode, code) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

class ChatService {
  constructor(channelRepository, messageRepository) {
    this.channelRepository = channelRepository;
    this.messageRepository = messageRepository;
  }

  async createChannel({ name, description, createdBy, isPrivate }) {
    const existing = await this.channelRepository.findByName(name);
    if (existing) throw new AppError('Channel name already taken', 409, 'CHANNEL_EXISTS');
    return this.channelRepository.create({ name, description, createdBy, isPrivate });
  }

  async joinChannel({ channelId, userId }) {
    const channel = await this.channelRepository.findById(channelId);
    if (!channel) throw new AppError('Channel not found', 404, 'CHANNEL_NOT_FOUND');
    return this.channelRepository.addMember(channelId, userId);
  }

  async sendMessage({ channelId, senderId, content, type, fileName }) {
    const channel = await this.channelRepository.findById(channelId);
    if (!channel) throw new AppError('Channel not found', 404, 'CHANNEL_NOT_FOUND');
    return this.messageRepository.create({ channelId, senderId, content, type, fileName });
  }

  async getHistory({ channelId, page = 1 }) {
    const channel = await this.channelRepository.findById(channelId);
    if (!channel) throw new AppError('Channel not found', 404, 'CHANNEL_NOT_FOUND');
    return this.messageRepository.findByChannel(channelId, page, 50);
  }

  async listChannels() {
    return this.channelRepository.findAll();
  }
}

module.exports = ChatService;
