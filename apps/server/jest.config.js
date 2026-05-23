module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/*.test.js'],
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/server.js',
    '!src/infrastructure/socket/*.js',
    '!src/infrastructure/database/connection.js',
  ],
  coverageThreshold: { global: { lines: 70 } },
};
