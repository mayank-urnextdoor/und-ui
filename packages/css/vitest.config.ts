import { playwright } from '@vitest/browser-playwright';
import { undCommands } from '@und-ui/test-utils/commands';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Firefox sessions fail to connect when many test files open pages at
    // once on a loaded machine; one file at a time per engine is stable.
    fileParallelism: false,
    include: ['test/**/*.test.ts'],
    setupFiles: ['@und-ui/test-utils/setup'],
    browser: {
      // Firefox can take more than the default 60 s to attach on a busy machine.
      connectTimeout: 300_000,
      enabled: true,
      headless: true,
      provider: playwright(),
      commands: undCommands,
      screenshotFailures: false,
      instances: (['chromium', 'firefox', 'webkit'] as const).map((browser) => ({
        browser,
        name: browser,
      })),
    },
  },
});
