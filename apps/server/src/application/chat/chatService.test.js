process.env.MONGODB_URI = 'mongodb://localhost:27017/test';
process.env.JWT_ACCESS_SECRET = 'test_secret';
process.env.JWT_REFRESH_SECRET = 'test_secret';

const ChatService = require('./chatService');

const mockChannelRepo = {
  create: jest.fn(),
  findById: jest.fn(),
  findByName: jest.fn(),
  findAll: jest.fn(),
  addMember: jest.fn(),
};
const mockMessageRepo = {
  create: jest.fn(),
  findByChannel: jest.fn(),
};

const service = new ChatService(mockChannelRepo, mockMessageRepo);

beforeEach(() => jest.clearAllMocks());

describe('ChatService.createChannel', () => {
  it('creates a channel successfully', async () => {
    mockChannelRepo.findByName.mockResolvedValue(null);
    mockChannelRepo.create.mockResolvedValue({ _id: 'c1', name: 'general' });
    const result = await service.createChannel({ name: 'general', createdBy: 'u1' });
    expect(result).toHaveProperty('_id');
    expect(mockChannelRepo.create).toHaveBeenCalledTimes(1);
  });

  it('throws 409 if channel name taken', async () => {
    mockChannelRepo.findByName.mockResolvedValue({ _id: 'c1' });
    await expect(service.createChannel({ name: 'general', createdBy: 'u1' }))
      .rejects.toMatchObject({ statusCode: 409 });
  });
});

describe('ChatService.sendMessage', () => {
  it('saves and returns a message', async () => {
    mockChannelRepo.findById.mockResolvedValue({ _id: 'c1', members: ['u1'] });
    mockMessageRepo.create.mockResolvedValue({ _id: 'm1', content: 'hello', channelId: 'c1', senderId: 'u1' });
    const result = await service.sendMessage({ channelId: 'c1', senderId: 'u1', content: 'hello' });
    expect(result).toHaveProperty('_id');
  });

  it('throws 404 if channel not found', async () => {
    mockChannelRepo.findById.mockResolvedValue(null);
    await expect(service.sendMessage({ channelId: 'x', senderId: 'u1', content: 'hi' }))
      .rejects.toMatchObject({ statusCode: 404 });
  });
});

describe('ChatService.getHistory', () => {
  it('returns paginated messages', async () => {
    mockChannelRepo.findById.mockResolvedValue({ _id: 'c1' });
    mockMessageRepo.findByChannel.mockResolvedValue([{ content: 'hello' }]);
    const result = await service.getHistory({ channelId: 'c1', page: 1 });
    expect(result).toHaveLength(1);
  });
});
