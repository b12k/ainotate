# Ainotate

Ainotate counts nonblank lines attributed to AI tools through `@ai <harness>:<model>` markers.

## Getting started

Build from the source repository:

```sh
pnpm install
pnpm build
node dist/index.js ./src
```

## Usage

Pass a path to scan or omit it to scan the current directory. Add `--json` for a machine-readable report.

```ts
// @ai codex:gpt-5-5
function add(left: number, right: number) {
  return left + right;
}
// @end-ai
```

## Reference

See the [project README](https://github.com/b12k/ainotate#readme) for the complete usage and configuration reference.
