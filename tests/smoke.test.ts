import { describe, expect, it } from '@rstest/core';
import { execFile } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';
import { z } from 'zod';

import packageJson from '../package.json' with { type: 'json' };

// @ai codex:other
const execFileAsync = promisify(execFile);

describe('built executable', () => {
  it('contains a shebang and emits valid JSON', async () => {
    const executable = path.resolve(process.cwd(), 'dist/index.js');
    const builtSource = await readFile(executable, 'utf8');

    expect(builtSource.startsWith('#!/usr/bin/env node\n')).toBe(true);

    const { stderr, stdout } = await execFileAsync(process.execPath, [
      executable,
      path.resolve(process.cwd(), 'src'),
      '--json',
    ]);
    const report: unknown = JSON.parse(stdout);
    const schema = z.object({
      lines: z.object({ ai: z.number().positive(), total: z.number().positive() }),
      schemaVersion: z.literal(1),
    });

    expect(stderr).toBe('');
    expect(schema.safeParse(report).success).toBe(true);
  });

  it('reports the package version', async () => {
    const executable = path.resolve(process.cwd(), 'dist/index.js');
    const { stdout } = await execFileAsync(process.execPath, [executable, '--version']);

    expect(stdout.trim()).toBe(packageJson.version);
  });
});
// @end-ai
