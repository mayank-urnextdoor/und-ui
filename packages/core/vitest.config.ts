import { playwright } from '@vitest/browser-playwright';
import { undCommands } from '@und-ui/test-utils/commands';
import { defineConfig } from 'vitest/config';

const engines = ['chromium', 'firefox', 'webkit'] as const;

export default defineConfig({
  test: {
    // Firefox sessions fail to connect when many test files open pages at
    // once on a loaded machine; one file at a time per engine is stable.
    fileParallelism: false,
    // Vitest reads the connect timeout from the root config, not the project.
    // Firefox can take over a minute to start while other engines launch.
    browser: { connectTimeout: 180_000 },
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
