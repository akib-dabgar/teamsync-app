const express = require('express');
const cors = require('cors');
const env = require('./config/env');

const authRoutes = require('./interfaces/http/routes/authRoutes');
const channelRoutes = require('./interfaces/http/routes/channelRoutes');

const app = express();

app.use(cors({ origin: env.clientUrl, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/channels', channelRoutes);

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
