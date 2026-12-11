# Effect agent template

Agent instructions and checks for a project that uses Effect v4.

| File | Merge into the project |
| --- | --- |
| `AGENTS.md` | Add both sections. `## Learning more about Effect` is the block from Effect's [`effect-ts` skill](https://github.com/Effect-TS/skills/blob/main/skills/effect-ts/SKILL.md). |
| `tsconfig.json` | Add `$schema` and the `plugins` entry to the existing `compilerOptions`. |
| `package.json` | Add `"type": "module"`, the scripts and the dependencies. Keep `typecheck` if one exists. |
| `oxlint.config.ts` | Copy as is. |
| `src/telemetry.ts` | Copy; provide `TelemetryLive` at the program edge. |
| `.gitignore` | Add missing lines. |

## Requirements

- Node `^22.18.0 || >=24` and `"type": "module"`: oxlint loads `oxlint.config.ts` natively.
- `effect` 4.x installed: `node_modules/effect/AGENTS.md` ships with it.

## Checks

| Script | Tool | Notes |
| --- | --- | --- |
| `lint:effect` | [`@effect/language-service`](https://github.com/Effect-TS/language-service) CLI | Same diagnostics the editor plugin shows. No TypeScript patching. |
| `lint` | [`@cloudflare/oxlint-config`](https://github.com/cloudflare/oxlint-config) | Type-aware rules need `tsrs`. `import/no-namespace` is off for Effect imports. |

## Local Sentry

`npm run debug -- <command>` runs the command under [Sentry Local](https://local.sentry.dev/) (`sentry local run`). It sets `SENTRY_SPOTLIGHT` and `SENTRY_TRACES_SAMPLE_RATE=1`; spans and logs land in the session `app`, readable after the process exits. Add `--open` to the script for the web viewer.

## Caveats

- `@sentry/effect` is alpha. `Sentry.layer` does not flush on shutdown; `src/telemetry.ts` adds the flush.

- `@cloudflare/oxlint-config` is 0.x (0.2.0, first published 2026-11-20); `^0.2.0` will not pick up 0.3. Review its changelog before bumping.
- `tsrs` is a pre-release (7.1.0-rc). Pin exactly if a new rc breaks lint.
- Adopting the preset in an existing project: follow its migration skill, `node_modules/@cloudflare/oxlint-config/skills/migrate-oxlint-config/SKILL.md` (turn failing rules off, then enable one per commit).
- Alternative to `lint:effect`: `effect-language-service patch` in `prepare` makes plain `tsc` report Effect diagnostics, but rewrites `node_modules/typescript` on every install.
