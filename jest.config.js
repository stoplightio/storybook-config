const { globals, transform, ...preset } = require('@stoplight/scripts/jest-preset');

module.exports = {
  ...preset,
  testEnvironment: 'jsdom',
  testMatch: ['<rootDir>/src/**/__tests__/*.(ts|js)?(x)', '<rootDir>/tests/**/*.test.js'],
  transform: { '^.+\\.tsx?$': ['ts-jest', { diagnostics: { ignoreCodes: [151001] } }] },
  setupFilesAfterEnv: ['./setupTests.ts'],
  snapshotSerializers: ['enzyme-to-json/serializer'],
};
