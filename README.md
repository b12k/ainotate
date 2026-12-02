<!-- @ai codex:other -->

# ainotate

`ainotate` scans a codebase for `@ai <agent-harness>:<model>` markers and
reports how many nonblank lines are attributed to each harness, model, and
pair.

## Install and run

```sh
pnpm install
pnpm build
node dist/index.js [path]
```

The path is optional and defaults to the current directory:

```sh
ainotate
ainotate ./src
ainotate . --json
```

The default output contains a summary followed by a harness-by-model matrix.
Each matrix cell shows attributed lines and percentage of total lines.
`--json` writes a stable machine-readable report to stdout.

## Marker format

Markers must be standalone native-comment lines. Harness and model identifiers
must use lowercase kebab-case.

```ts
// @ai codex:gpt-5-5
function add(left: number, right: number): number {
  return left + right;
}
// @end-ai
```

Supported wrappers are `//`, `#`, `--`, `/* */`, `<!-- -->`, and JSX
`{/* */}` comments. Nested spans are valid; their content belongs to the
innermost pair. Malformed, unmatched, or unclosed markers fail the analysis
without producing a partial report.

## Configuration

Configuration is loaded with Cosmiconfig. Supported locations include an
`ainotate` property in `package.json`, `.ainotaterc`,
`.ainotaterc.json`, `.ainotaterc.yaml`, `.ainotaterc.yml`,
`.ainotaterc.{js,ts,mjs,cjs}`, `.config/ainotaterc*`, and
`ainotate.config.{js,ts,mjs,cjs}`.

```yaml
fileTypes:
  - '**/*.{ts,tsx,js,jsx}'
  - '!**/*.generated.ts'
ignore:
  - '**/fixtures/**'
```

- `fileTypes` contains Globby patterns relative to the scan target. When
  present, it replaces the default `["**/*"]`.
- `ignore` adds Globby ignore patterns to `.gitignore` and the built-in
  `.git`, `build`, `coverage`, `dist`, and `node_modules` ignores.
- Dotfiles are included, symbolic links are not followed, and binary files are
  skipped.

Without configuration, every non-binary text file is included. This can include
JSON, lockfiles, and project metadata; use `fileTypes` when those files should
not contribute to total lines.

## Counting rules

- Blank and whitespace-only lines do not count.
- Marker lines do not count.
- Lines outside markers are reported as `unattributed`, not assumed to be
  human-authored.
- Each percentage uses all counted lines as its denominator and is rounded to
  the nearest integer.
- A zero-line repository reports `0`, never `NaN`.

## Development

Use Node.js 26 (`.nvmrc`) and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm check
```

`pnpm check` runs type checking, Oxlint, Oxfmt, and the Rstest suite, including
smoke tests against the Rslib build. GitHub runs the same checks on Linux, macOS,
and Windows.

<!-- @end-ai -->

<!-- @ai opencode:gpt-6-2-sol -->

## Releases

The Release workflow publishes through npm trusted publishing. For the first
release, run `pnpm check` and `npm publish` from a clean checkout. When a
releasable commit (`fix:` or `feat:`) is ready, configure the
[npm trusted publisher](https://docs.npmjs.com/trusted-publishers/) for
`b12k/ainotate` and `release.yml` with permission to run `npm publish`. Set the
GitHub Actions variable `NPM_PUBLISH_ENABLED` to `true` and run **Release**
for the new commit on `master` within two days to validate the connection.

Telegram notifications use the optional `TELEGRAM_BOT_TOKEN` and
`TELEGRAM_CHAT_ID` Actions secrets.

<!-- @end-ai -->
