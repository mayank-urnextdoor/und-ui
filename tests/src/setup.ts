// Vitest setup shared by every UND UI browser test project:
// `setupFiles: ['@und-ui/test-utils/setup']`.
import { afterEach, beforeEach, vi, type MockInstance } from 'vitest';

// Lit prints a one-time "dev mode" warning in development builds. Mark it as
// already issued so tests can assert that components log nothing.
const issued = ((globalThis as { litIssuedWarnings?: Set<string> }).litIssuedWarnings ??=
  new Set<string>());
issued.add('dev-mode');

// Quality gate: zero console errors and warnings in every engine.
let warn: MockInstance<typeof console.warn>;
let error: MockInstance<typeof console.error>;

beforeEach(() => {
  warn = vi.spyOn(console, 'warn');
  error = vi.spyOn(console, 'error');
});

afterEach(() => {
  const calls = [...warn.mock.calls, ...error.mock.calls];
  warn.mockRestore();
  error.mockRestore();
  if (calls.length > 0) {
    throw new Error(
      `Unexpected console output:\n${calls.map((args) => args.join(' ')).join('\n')}`,
    );
  }
});
