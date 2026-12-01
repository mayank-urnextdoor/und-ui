import { playwright } from '@vitest/browser-playwright';
import { undCommands } from '@und-ui/test-utils/commands';
import { defineConfig } from 'vitest/config';

// Wrapper smoke tests run in Chromium; the elements themselves are covered
// on all three engines in @und-ui/core.
export default defineConfig({
  // Vue's esm-bundler build warns (and the test setup fails on console output)
  // unless its compile-time feature flags are defined.
  define: {
    __VUE_OPTIONS_API__: 'true',
    __VUE_PROD_DEVTOOLS__: 'false',
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
  },
  test: {
    include: ['test/**/*.test.ts'],
    setupFiles: ['@und-ui/test-utils/setup'],
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      commands: undCommands,
      screenshotFailures: false,
      instances: [{ browser: 'chromium', name: 'chromium' }],
    },
  },
});
