#!/usr/bin/env node
import { runCli } from './cli';

// @ai codex:other
process.exitCode = await runCli();
// @end-ai
