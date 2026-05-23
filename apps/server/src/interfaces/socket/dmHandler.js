const DMRepository = require('../../infrastructure/repositories/DMRepository');
const dmRepo = new DMRepository();

const registerDMHandlers = (io, socket) => {
  // Join DM conversation room
  socket.on('join_dm', async ({ conversationId }) => {
    socket.join(`dm:${conversationId}`);
    // Mark messages as read when user joins
    await dmRepo.markRead(conversationId, socket.userId).catch(console.error);
    socket.emit('joined_dm', { conversationId });
  });

  // Send a direct message
  socket.on('send_dm', async ({ conversationId, content, type = 'text', fileName = null }) => {
    try {
      const message = await dmRepo.saveMessage({ conversationId, senderId: socket.userId, content, type, fileName });
      // Emit to both users in the DM room
      io.to(`dm:${conversationId}`).emit('receive_dm', { message, conversationId });
      // Also emit to recipient's private room for notification even if not in room
      const conv = await dmRepo.getConversationById(conversationId);
      const recipientId = conv.participants.find((p) => String(p._id) !== String(socket.userId))?._id;
      if (recipientId) {
        io.to(`user:${recipientId}`).emit('dm_notification', {
          conversationId,
          message,
          from: { _id: socket.userId, username: socket.username },
        });
      }
    } catch (err) {
      socket.emit('error', { message: err.message });
    }
  });

  // DM typing indicator
  socket.on('dm_typing', ({ conversationId }) => {
    socket.to(`dm:${conversationId}`).emit('dm_user_typing', { userId: socket.userId, conversationId });
  });

  socket.on('dm_stop_typing', ({ conversationId }) => {
    socket.to(`dm:${conversationId}`).emit('dm_user_stop_typing', { userId: socket.userId, conversationId });
  });
};

module.exports = registerDMHandlers;
