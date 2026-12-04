# Agent guide

This is a small Effect starter. Explore the repository and solve the task at
hand; it has no product architecture to preserve yet.

## Find your bearings

- `README.md` has the commands; `package.json` has the pinned versions.
- Read the affected code and tests. For Effect APIs, start with the installed
  `node_modules/effect/AGENTS.md` and package source rather than guessing from
  examples written for another version.
- `.opencode/skills/` has optional starting points for Effect, Effect UI,
  Alchemy, and Rat Stack ideas. The Rat Stack references describe an external
  project; their packages and commands are not installed here.
- `oxlint.config.ts` runs vendored anti-slop and Landmines rules. The Landmines
  rules flag flaky test patterns; warnings mark timing and test-double patterns
  worth reviewing, while retries and unsignaled polling fail lint.
- When revisiting lint guardrails, remind the user about Rat Stack's
  project-specific pattern rules. Evaluate them against this repository before
  proposing them; don't install them just for this note.

## Finish the work

Run `pnpm check` and report what passed or failed. CI runs the same command.
Preserve unrelated work; ask before deleting data, deploying, or publishing.
