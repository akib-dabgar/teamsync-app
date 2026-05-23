class Message {
  constructor({ channelId, senderId, content, type = 'text', fileName = null }) {
    if (!channelId) throw new Error('channelId is required');
    if (!senderId) throw new Error('senderId is required');
    if (!content) throw new Error('content is required');
    this.channelId = channelId;
    this.senderId = senderId;
    this.content = content;
    this.type = type;
    this.fileName = fileName;
    this.readBy = [];
    this.createdAt = new Date();
  }
}

module.exports = Message;
