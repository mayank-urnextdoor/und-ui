/** @type {import('jest').Config} */
module.exports = {
  preset: '@react-native/jest-preset',
  // pnpm keeps real package paths under node_modules/.pnpm, so allow-list by package name
  // at any depth. @und-ui/tokens is a workspace symlink and ships ESM, so it is transformed too.
  transformIgnorePatterns: [
    'node_modules/(?!([.]pnpm|(jest-)?react-native|@react-native(-community)?|react-native-reanimated|react-native-worklets|@und-ui)(/|@|[+]))',
  ],
  resolver: '<rootDir>/test/resolver.cjs',
  watchman: false,
  // The first run transforms React Native itself; keep slow cold starts from timing out.
  testTimeout: 30000,
  setupFilesAfterEnv: ['<rootDir>/test/setup.ts'],
  testMatch: ['<rootDir>/test/**/*.test.ts?(x)'],
  modulePathIgnorePatterns: ['<rootDir>/example/', '<rootDir>/dist/'],
};
