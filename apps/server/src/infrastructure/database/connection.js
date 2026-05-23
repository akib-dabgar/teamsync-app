const mongoose = require('mongoose');

const connect = async (uri) => {
  await mongoose.connect(uri);
};

const disconnect = async () => {
  await mongoose.disconnect();
};

module.exports = { connect, disconnect };
