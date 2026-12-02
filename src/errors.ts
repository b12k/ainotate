import type { AinotateErrorCode, Diagnostic } from './types';

// @ai codex:other
class AinotateError extends Error {
  public readonly code: AinotateErrorCode;
  public readonly diagnostics: Array<Diagnostic>;

  public constructor(
    code: AinotateErrorCode,
    message: string,
    diagnostics: Array<Diagnostic> = [],
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = 'AinotateError';
    this.code = code;
    this.diagnostics = diagnostics;
  }
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

export { AinotateError, errorMessage };
// @end-ai
