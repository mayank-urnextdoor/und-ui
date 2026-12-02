import { playwright } from '@vitest/browser-playwright';
import { undCommands } from '@und-ui/test-utils/commands';
import { defineConfig } from 'vitest/config';

// Wrapper smoke tests run in Chromium with Angular's JIT compiler, which binds
// template events exactly as the AOT compiler does. The elements themselves are
// covered on all three engines in @und-ui/core.
export default defineConfig({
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
