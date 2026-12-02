import { defineConfig } from '@rslib/core';

// @ai codex:other
export default defineConfig({
  lib: [{ bundle: false, dts: true }],
  source: { entry: { index: ['./src/*.ts'] }, tsconfigPath: './tsconfig.build.json' },
});
// @end-ai
