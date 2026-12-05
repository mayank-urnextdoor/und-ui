import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['test/**/*.test.ts'],
    environment: 'node',
    // Hashing every WOFF2 file is slow on a busy machine.
    testTimeout: 60_000,
  },
});
