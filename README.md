# Effect agent starter

A bare-minimum Effect 4 project with a runnable hello-world example and
agent-friendly guardrails. This is a clean starting point, **not Relay**.

## Run

Requires Node 24.18+ and pnpm 11.29.0 (Corepack can provide pnpm).

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm start
corepack pnpm check
```

`start` prints `Hello, world!`. `check` runs strict TypeScript and Effect
diagnostics, type-aware Oxlint, Oxfmt, and Vitest. The same check runs in CI.
If `pnpm` is not on your PATH, enable Corepack shims or use `corepack pnpm`.

## For agents

Read `AGENTS.md` for the repository boundaries. OpenCode discovers the
project-local skills in `.opencode/skills/` automatically:

- `effect-work`: Effect services, schemas, errors, and tests.
- `effect-ui`: guidance for a future UI, without installing one now.
- `alchemy-infra`: guidance for future cloud resources, without deploying now.

The skills are short starting points, not copied application code. Each points
to version-matched sources and asks for proof through the project checks.
