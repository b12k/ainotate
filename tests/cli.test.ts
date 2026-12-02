import { afterEach, describe, expect, it } from '@rstest/core';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import type { CliIo } from '../src/cli';

import { runCli } from '../src/cli';

// @ai codex:other
const AI = '@ai';
const temporaryDirectories: Array<string> = [];

function captureIo(): { io: CliIo; stderr: Array<string>; stdout: Array<string> } {
  const stdout: Array<string> = [];
  const stderr: Array<string> = [];

  return { io: { stderr: (value) => stderr.push(value), stdout: (value) => stdout.push(value) }, stderr, stdout };
}

async function temporaryDirectory(): Promise<string> {
  const directory = await mkdtemp(path.join(tmpdir(), 'ainotate-cli-'));
  temporaryDirectories.push(directory);
  return directory;
}

afterEach(async () => {
  await Promise.all(temporaryDirectories.splice(0).map((directory) => rm(directory, { force: true, recursive: true })));
});

describe('runCli', () => {
  it('writes only the report to stdout in JSON mode', async () => {
    const root = await temporaryDirectory();
    await writeFile(path.join(root, 'source.ts'), 'const value = true;\n');
    const capture = captureIo();

    const exitCode = await runCli([root, '--json'], capture.io);

    expect(exitCode).toBe(0);
    expect(capture.stderr).toEqual([]);
    expect(JSON.parse(capture.stdout.join(''))).toMatchObject({
      files: { scanned: 1, skippedBinary: 0 },
      lines: { ai: 0, total: 1 },
      schemaVersion: 1,
    });
  });

  it('writes structured errors to stderr without a partial report', async () => {
    const root = await temporaryDirectory();
    await writeFile(path.join(root, 'broken.ts'), `// ${AI} codex:gpt-5-5\nconst value = true;\n`);
    const capture = captureIo();

    const exitCode = await runCli([root, '--json'], capture.io);

    expect(exitCode).toBe(1);
    expect(capture.stdout).toEqual([]);
    expect(JSON.parse(capture.stderr.join(''))).toMatchObject({
      error: { code: 'INVALID_MARKERS', diagnostics: [expect.objectContaining({ file: 'broken.ts', line: 1 })] },
    });
  });

  it('uses exit code 2 and JSON for invalid CLI usage', async () => {
    const capture = captureIo();

    const exitCode = await runCli(['--json', '--unknown'], capture.io);

    expect(exitCode).toBe(2);
    expect(capture.stdout).toEqual([]);
    expect(JSON.parse(capture.stderr.join(''))).toMatchObject({ error: { code: 'CLI_USAGE' } });
  });

  it('renders terminal tables by default', async () => {
    const root = await temporaryDirectory();
    await writeFile(path.join(root, 'source.ts'), 'const value = true;\n');
    const capture = captureIo();

    const exitCode = await runCli([root], capture.io);

    expect(exitCode).toBe(0);
    expect(capture.stdout.join('')).toContain('Harness / model');
    expect(capture.stdout.join('')).toContain('Unattributed');
  });
});
// @end-ai
