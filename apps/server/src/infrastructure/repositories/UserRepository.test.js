const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const UserRepository = require('./UserRepository');

let mongod;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});

afterEach(async () => {
  await mongoose.connection.db.dropDatabase();
});

describe('UserRepository', () => {
  const repo = new UserRepository();

  it('creates and finds a user by email', async () => {
    await repo.create({
      email: 'a@a.com',
      username: 'alice',
      passwordHash: 'hash123',
    });
    const found = await repo.findByEmail('a@a.com');
    expect(found).not.toBeNull();
    expect(found.username).toBe('alice');
  });

  it('returns null for non-existent email', async () => {
    const found = await repo.findByEmail('nobody@nowhere.com');
    expect(found).toBeNull();
  });

  it('updates user status', async () => {
    const created = await repo.create({
      email: 'b@b.com',
      username: 'bob',
      passwordHash: 'hash456',
    });
    await repo.updateStatus(created._id, 'online');
    const found = await repo.findById(created._id);
    expect(found.status).toBe('online');
  });
});
