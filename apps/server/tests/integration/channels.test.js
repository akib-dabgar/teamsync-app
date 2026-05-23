const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

process.env.MONGODB_URI = 'mongodb://localhost:27017/test_channels';
process.env.JWT_ACCESS_SECRET = 'test_access_secret';
process.env.JWT_REFRESH_SECRET = 'test_refresh_secret';
process.env.JWT_ACCESS_EXPIRES_IN = '15m';
process.env.JWT_REFRESH_EXPIRES_IN = '7d';

const app = require('../../src/app');
const { generateAccessToken } = require('../../src/application/auth/tokenHelper');

let mongod, token, userId;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
  userId = new mongoose.Types.ObjectId().toString();
  token = generateAccessToken(userId);
});
afterAll(async () => { await mongoose.disconnect(); await mongod.stop(); });
afterEach(async () => { await mongoose.connection.db.dropDatabase(); });

describe('POST /api/channels', () => {
  it('creates a channel when authenticated', async () => {
    const res = await request(app)
      .post('/api/channels')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'general', description: 'Main channel' });
    expect(res.status).toBe(201);
    expect(res.body.channel).toHaveProperty('name', 'general');
  });

  it('returns 401 without token', async () => {
    const res = await request(app).post('/api/channels').send({ name: 'test' });
    expect(res.status).toBe(401);
  });

  it('returns 409 for duplicate channel name', async () => {
    await request(app).post('/api/channels').set('Authorization', `Bearer ${token}`).send({ name: 'dup' });
    const res = await request(app).post('/api/channels').set('Authorization', `Bearer ${token}`).send({ name: 'dup' });
    expect(res.status).toBe(409);
  });
});

describe('GET /api/channels', () => {
  it('lists all channels', async () => {
    await request(app).post('/api/channels').set('Authorization', `Bearer ${token}`).send({ name: 'ch1' });
    const res = await request(app).get('/api/channels').set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.channels)).toBe(true);
    expect(res.body.channels.length).toBe(1);
  });
});

describe('GET /api/channels/:id/messages', () => {
  it('returns message history for a channel', async () => {
    const createRes = await request(app)
      .post('/api/channels').set('Authorization', `Bearer ${token}`).send({ name: 'history-ch' });
    const channelId = createRes.body.channel._id;
    const res = await request(app)
      .get(`/api/channels/${channelId}/messages`).set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.messages)).toBe(true);
  });
});
