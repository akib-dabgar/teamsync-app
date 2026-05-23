const ChatService = require('../../application/chat/chatService');
const ChannelRepository = require('../../infrastructure/repositories/ChannelRepository');
const MessageRepository = require('../../infrastructure/repositories/MessageRepository');
const { createMentionNotifications } = require('../../application/notification/notificationService');
const UserModel = require('../../infrastructure/database/UserSchema');

const chatService = new ChatService(new ChannelRepository(), new MessageRepository());

const registerChatHandlers = (io, socket) => {
  // Join a channel room
  socket.on('join_channel', async ({ channelId }) => {
    try {
      await chatService.joinChannel({ channelId, userId: socket.userId });
      socket.join(channelId);
      socket.emit('joined_channel', { channelId });
    } catch (err) {
      socket.emit('error', { message: err.message });
    }
  });

  // Leave a channel room
  socket.on('leave_channel', ({ channelId }) => {
    socket.leave(channelId);
    socket.emit('left_channel', { channelId });
  });

  // Send a message — persist and broadcast to room
  socket.on('send_message', async ({ channelId, content, type = 'text', fileName = null }) => {
    try {
      const message = await chatService.sendMessage({
        channelId,
        senderId: socket.userId,
        content,
        type,
        fileName,
      });
      // Populate sender info so frontend can show username
      const populated = await message.populate('senderId', 'username avatar');
      io.to(channelId).emit('receive_message', { message: populated });
      // Async mention detection — non-blocking
      createMentionNotifications({
        content,
        messageId: message._id,
        channelId,
        senderUsername: socket.username,
        UserModel,
        io,
      }).catch(console.error);
    } catch (err) {
      socket.emit('error', { message: err.message });
    }
  });

  // Typing indicator
  socket.on('typing', ({ channelId }) => {
    socket.to(channelId).emit('user_typing', { userId: socket.userId, channelId });
  });

  socket.on('stop_typing', ({ channelId }) => {
    socket.to(channelId).emit('user_stop_typing', { userId: socket.userId, channelId });
  });
};

module.exports = registerChatHandlers;
