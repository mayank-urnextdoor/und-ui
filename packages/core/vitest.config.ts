import { playwright } from '@vitest/browser-playwright';
import { undCommands } from '@und-ui/test-utils/commands';
import { defineConfig } from 'vitest/config';

const engines = ['chromium', 'firefox', 'webkit'] as const;

export default defineConfig({
  test: {
    // Firefox sessions time out when a dozen test files open pages at once
    // (more so when turbo runs packages in parallel); two per engine is stable.
    maxWorkers: 2,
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
            // Firefox can take over a minute to start while other engines launch.
            connectTimeout: 180_000,
            instances: engines.map((browser) => ({ browser, name: browser })),
          },
        },
      },
    ],
  },
});
