process.env.MONGODB_URI = 'mongodb://localhost:27017/test';
process.env.JWT_ACCESS_SECRET = 'test_access_secret';
process.env.JWT_REFRESH_SECRET = 'test_refresh_secret';

const AuthService = require('./authService');

const mockRepo = {
  create: jest.fn(),
  findByEmail: jest.fn(),
  findById: jest.fn(),
  saveRefreshTokenHash: jest.fn(),
  clearRefreshToken: jest.fn(),
};

const service = new AuthService(mockRepo);

beforeEach(() => jest.clearAllMocks());

describe('AuthService.register', () => {
  it('hashes password and saves user', async () => {
    mockRepo.findByEmail.mockResolvedValue(null);
    mockRepo.create.mockResolvedValue({
      _id: '123', email: 'a@a.com', username: 'alice',
    });
    const result = await service.register({ email: 'a@a.com', username: 'alice', password: 'pass123' });
    expect(mockRepo.create).toHaveBeenCalledTimes(1);
    expect(result).toHaveProperty('accessToken');
    expect(result).toHaveProperty('refreshToken');
  });

  it('throws 409 if email already taken', async () => {
    mockRepo.findByEmail.mockResolvedValue({ _id: '999' });
    await expect(service.register({ email: 'taken@a.com', username: 'u', password: 'p' }))
      .rejects.toMatchObject({ statusCode: 409, message: 'Email already in use' });
  });
});

describe('AuthService.login', () => {
  it('returns tokens for valid credentials', async () => {
    const bcrypt = require('bcryptjs');
    const hash = await bcrypt.hash('correctpass', 1);
    mockRepo.findByEmail.mockResolvedValue({ _id: '123', email: 'a@a.com', passwordHash: hash });
    mockRepo.saveRefreshTokenHash.mockResolvedValue({});
    const result = await service.login({ email: 'a@a.com', password: 'correctpass' });
    expect(result).toHaveProperty('accessToken');
  });

  it('throws 401 for wrong password', async () => {
    const bcrypt = require('bcryptjs');
    const hash = await bcrypt.hash('realpass', 1);
    mockRepo.findByEmail.mockResolvedValue({ _id: '123', email: 'a@a.com', passwordHash: hash });
    await expect(service.login({ email: 'a@a.com', password: 'wrongpass' }))
      .rejects.toMatchObject({ statusCode: 401 });
  });

  it('throws 401 for unknown email', async () => {
    mockRepo.findByEmail.mockResolvedValue(null);
    await expect(service.login({ email: 'ghost@a.com', password: 'p' }))
      .rejects.toMatchObject({ statusCode: 401 });
  });
});
