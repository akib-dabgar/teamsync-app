const http = require('http');
const app = require('./app');
const env = require('./config/env');
const mongoose = require('mongoose');
const createSocketServer = require('./infrastructure/socket/socketServer');

const httpServer = http.createServer(app);
createSocketServer(httpServer);

mongoose.connect(env.mongoUri)
  .then(() => {
    console.log('MongoDB connected');
    httpServer.listen(env.port, () => {
      console.log(`Server running on port ${env.port}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  });
