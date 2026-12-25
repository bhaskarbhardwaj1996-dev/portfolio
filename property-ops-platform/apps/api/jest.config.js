module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  moduleFileExtensions: ['ts', 'js'],
  testRegex: '(/__tests__/.*|(\.|/)(test|spec))\\.ts$',
};
