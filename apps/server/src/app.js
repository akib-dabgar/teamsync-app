const express = require('express');
const cors = require('cors');
const env = require('./config/env');

const path = require('path');
const authRoutes = require('./interfaces/http/routes/authRoutes');
const channelRoutes = require('./interfaces/http/routes/channelRoutes');
const userRoutes = require('./interfaces/http/routes/userRoutes');
const notificationRoutes = require('./interfaces/http/routes/notificationRoutes');
const uploadRoutes = require('./interfaces/http/routes/uploadRoutes');
const dmRoutes = require('./interfaces/http/routes/dmRoutes');

const app = express();

app.use(cors({ origin: env.clientUrl, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// Routes
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/channels', channelRoutes);
app.use('/api/users', userRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/dm', dmRoutes);

// Global error handler
app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
  res.status(status).json({
    success: false,
    message: err.message || 'Internal Server Error',
    code: err.code || 'INTERNAL_ERROR',
  });
});

module.exports = app;
