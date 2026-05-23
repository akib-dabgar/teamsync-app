const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const MessageRepository = require('./MessageRepository');

let mongod;
beforeAll(async () => { mongod = await MongoMemoryServer.create(); await mongoose.connect(mongod.getUri()); });
afterAll(async () => { await mongoose.disconnect(); await mongod.stop(); });
afterEach(async () => { await mongoose.connection.db.dropDatabase(); });

describe('MessageRepository', () => {
  const repo = new MessageRepository();
  const ch1 = new mongoose.Types.ObjectId();
  const u1 = new mongoose.Types.ObjectId();
  const u2 = new mongoose.Types.ObjectId();

  it('creates and retrieves messages by channel', async () => {
    await repo.create({ channelId: ch1, senderId: u1, content: 'hello' });
    await repo.create({ channelId: ch1, senderId: u2, content: 'world' });
    const msgs = await repo.findByChannel(ch1, 1, 50);
    expect(msgs.length).toBe(2);
  });

  it('paginates correctly', async () => {
    for (let i = 0; i < 5; i++) {
      await repo.create({ channelId: ch1, senderId: u1, content: `msg${i}` });
    }
    const page1 = await repo.findByChannel(ch1, 1, 3);
    expect(page1.length).toBe(3);
  });
});
