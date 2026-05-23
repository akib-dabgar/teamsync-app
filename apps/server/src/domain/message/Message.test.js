const Message = require('./Message');

describe('Message domain entity', () => {
  it('creates a text message', () => {
    const m = new Message({ channelId: 'c1', senderId: 'u1', content: 'hello' });
    expect(m.type).toBe('text');
    expect(m.readBy).toEqual([]);
    expect(m.createdAt).toBeInstanceOf(Date);
  });
  it('throws if channelId is missing', () => {
    expect(() => new Message({ senderId: 'u1', content: 'x' })).toThrow('channelId is required');
  });
  it('throws if senderId is missing', () => {
    expect(() => new Message({ channelId: 'c1', content: 'x' })).toThrow('senderId is required');
  });
  it('throws if content is missing', () => {
    expect(() => new Message({ channelId: 'c1', senderId: 'u1' })).toThrow('content is required');
  });
});
