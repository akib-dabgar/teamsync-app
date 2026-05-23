const User = require('./User');

describe('User domain entity', () => {
  it('creates a valid user with required fields', () => {
    const user = new User({
      email: 'test@example.com',
      username: 'testuser',
      passwordHash: 'hashedpassword123',
    });
    expect(user.email).toBe('test@example.com');
    expect(user.username).toBe('testuser');
    expect(user.status).toBe('offline');
    expect(user.createdAt).toBeInstanceOf(Date);
  });

  it('throws if email is missing', () => {
    expect(() => new User({ username: 'u', passwordHash: 'h' }))
      .toThrow('email is required');
  });

  it('throws if username is missing', () => {
    expect(() => new User({ email: 'e@e.com', passwordHash: 'h' }))
      .toThrow('username is required');
  });
});
