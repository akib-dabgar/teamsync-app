const app = require('./app');
const env = require('./config/env');
const mongoose = require('mongoose');

mongoose.connect(env.mongoUri)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(env.port, () => {
      console.log(`Server running on port ${env.port}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  });
