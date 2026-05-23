const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const ChannelRepository = require('./ChannelRepository');

let mongod;
beforeAll(async () => { mongod = await MongoMemoryServer.create(); await mongoose.connect(mongod.getUri()); });
afterAll(async () => { await mongoose.disconnect(); await mongod.stop(); });
afterEach(async () => { await mongoose.connection.db.dropDatabase(); });

describe('ChannelRepository', () => {
  const repo = new ChannelRepository();

  it('creates and finds a channel by name', async () => {
    await repo.create({ name: 'general', createdBy: new mongoose.Types.ObjectId() });
    const found = await repo.findByName('general');
    expect(found).not.toBeNull();
    expect(found.name).toBe('general');
  });

  it('adds member to channel', async () => {
    const userId = new mongoose.Types.ObjectId();
    const ch = await repo.create({ name: 'dev', createdBy: userId });
    const newMember = new mongoose.Types.ObjectId();
    await repo.addMember(ch._id, newMember);
    const found = await repo.findById(ch._id);
    expect(found.members.map(String)).toContain(String(newMember));
  });

  it('lists all channels', async () => {
    const u = new mongoose.Types.ObjectId();
    await repo.create({ name: 'ch1', createdBy: u });
    await repo.create({ name: 'ch2', createdBy: u });
    const all = await repo.findAll();
    expect(all.length).toBe(2);
  });
});
