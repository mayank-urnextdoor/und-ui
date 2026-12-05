// @ts-check

/** Exit codes: 0 ok, 1 the command failed or found problems, 2 usage error. */
export const EXIT = Object.freeze({ OK: 0, FAIL: 1, USAGE: 2 });

/** An expected failure with a stable `code` that agents can branch on. */
export class UndCliError extends Error {
  /**
   * @param {string} code      stable, kebab-case (for example `unknown-component`)
   * @param {string} message   one or two plain sentences
   * @param {{ exit?: number, hint?: string, details?: Record<string, unknown> }} [extra]
   */
  constructor(code, message, extra = {}) {
    super(message);
    this.name = 'UndCliError';
    this.code = code;
    this.exit = extra.exit ?? EXIT.FAIL;
    this.hint = extra.hint;
    this.details = extra.details;
  }
}

/**
 * @param {string} message
 * @param {string} [hint]
 */
export function usageError(message, hint) {
  return new UndCliError('usage', message, { exit: EXIT.USAGE, ...(hint ? { hint } : {}) });
}
