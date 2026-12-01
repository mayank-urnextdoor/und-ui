import { playwright } from '@vitest/browser-playwright';
import { undCommands } from '@und-ui/test-utils/commands';
import { defineConfig } from 'vitest/config';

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
      instances: (['chromium', 'firefox', 'webkit'] as const).map((browser) => ({
        browser,
        name: browser,
      })),
    },
  },
});
