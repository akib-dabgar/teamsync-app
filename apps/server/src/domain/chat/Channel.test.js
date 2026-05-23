const Channel = require('./Channel');

describe('Channel domain entity', () => {
  it('creates a valid channel', () => {
    const ch = new Channel({ name: 'general', createdBy: 'user1' });
    expect(ch.name).toBe('general');
    expect(ch.isPrivate).toBe(false);
    expect(ch.members).toContain('user1');
  });
  it('throws if name is missing', () => {
    expect(() => new Channel({ createdBy: 'u' })).toThrow('name is required');
  });
  it('throws if createdBy is missing', () => {
    expect(() => new Channel({ name: 'test' })).toThrow('createdBy is required');
  });
});
