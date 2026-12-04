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

- `effect-discovery`: find and verify an existing solution in the pinned Effect
  version before implementing common functionality from scratch.
- `effect-work`: Effect services, schemas, errors, and tests.
- `effect-ui`: guidance for a future UI, without installing one now.
- `alchemy-infra`: guidance for future cloud resources, without deploying now.
- `learn`, `learn-alchemy`, `learn-rat-stack`: explain concepts during work or
  explore Rat Stack as a separate reference project.
- `add-a-capability`, `add-a-store`: adapt Rat Stack design ideas to the task
  without assuming its packages or storage already exist here.

The skills are starting points, not copied application code. The five Rat Stack
skills keep their original text under `references/` for comparison; their
project-local entrypoints explain which parts apply to this starter.

## Solutions index

Keep this index small and add entries when work discovers a useful,
version-verified project pattern. Link to the implementation and tests rather
than copying documentation.

| Problem                                       | Preferred starting point                     | Example                                                                     |
| --------------------------------------------- | -------------------------------------------- | --------------------------------------------------------------------------- |
| Effect API or common capability is unfamiliar | `.opencode/skills/effect-discovery/SKILL.md` | Search the installed `effect` package and verify against its pinned version |
