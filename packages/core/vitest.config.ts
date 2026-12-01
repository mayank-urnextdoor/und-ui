import { playwright } from '@vitest/browser-playwright';
import { undCommands } from '@und-ui/test-utils/commands';
import { defineConfig } from 'vitest/config';

const engines = ['chromium', 'firefox', 'webkit'] as const;

export default defineConfig({
  test: {
    // Three engines start at once; give loaded hosts time to connect each
    // browser session (read from the root config, not the project).
    browser: { connectTimeout: 180_000 },
    projects: [
      {
        test: {
          name: 'ssr',
          include: ['test/ssr/**/*.test.ts'],
          environment: 'node',
          testTimeout: 30_000,
        },
      },
      {
        test: {
          name: 'browser',
          include: ['test/**/*.test.ts'],
          exclude: ['test/ssr/**'],
          setupFiles: ['@und-ui/test-utils/setup'],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            commands: undCommands,
            screenshotFailures: false,
            instances: engines.map((browser) => ({ browser, name: browser })),
          },
        },
      },
    ],
  },
});
