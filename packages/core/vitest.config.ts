import { playwright } from '@vitest/browser-playwright';
import { undCommands } from '@und-ui/test-utils/commands';
import { defineConfig } from 'vitest/config';

const engines = ['chromium', 'firefox', 'webkit'] as const;

export default defineConfig({
  test: {
    // Firefox sessions fail to connect when many test files open pages at
    // once on a loaded machine; one file at a time per engine is stable.
    fileParallelism: false,
    // Firefox can take more than the default 60 s to attach a session when
    // many test files start at once on a loaded machine (CI or parallel runs).
    browser: { connectTimeout: 300_000 },
    projects: [
      {
        test: {
          name: 'ssr',
          include: ['test/ssr/**/*.test.ts'],
          environment: 'node',
          // Loading every component through Vite SSR is slow on a busy machine.
          testTimeout: 120_000,
        },
      },
      {
        test: {
          name: 'browser',
          include: ['test/**/*.test.ts'],
          exclude: ['test/ssr/**'],
          setupFiles: ['@und-ui/test-utils/setup'],
          // Three engines x many files: cap concurrent sessions so the
          // Playwright command round trips (ARIA snapshots, key presses) stay
          // fast, and give slow machines room before a test times out.
          maxWorkers: 3,
          testTimeout: 30_000,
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
