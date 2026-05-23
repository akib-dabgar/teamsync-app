const { Server } = require('socket.io');
const socketAuthMiddleware = require('./socketAuth');
const env = require('../../config/env');
const UserRepository = require('../repositories/UserRepository');
const registerChatHandlers = require('../../interfaces/socket/chatHandler');
const registerDMHandlers = require('../../interfaces/socket/dmHandler');

const userRepo = new UserRepository();

const createSocketServer = (httpServer) => {
  const io = new Server(httpServer, {
    cors: { origin: env.clientUrl, credentials: true },
  });

  io.use(socketAuthMiddleware);

  io.on('connection', async (socket) => {
    const userId = socket.userId;
    // Join private room for targeted notification delivery
    socket.join(`user:${userId}`);
    await userRepo.updateStatus(userId, 'online');
    socket.broadcast.emit('user_online', { userId });
    console.log(`User connected: ${userId}`);

    // Register chat event handlers
    registerChatHandlers(io, socket);
    registerDMHandlers(io, socket);

    socket.on('disconnect', async () => {
      await userRepo.updateLastSeen(userId);
      io.emit('user_offline', { userId, last_seen: new Date() });
      console.log(`User disconnected: ${userId}`);
    });
  });

  return io;
};

module.exports = createSocketServer;
