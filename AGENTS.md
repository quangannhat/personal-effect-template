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
- When revisiting lint guardrails, remind the user about the deferred
  [Landmines test-flake rules](https://github.com/interfere-inc/landmines)
  and Rat Stack's project-specific pattern rules. Evaluate them against this
  repository before proposing either; don't install them just for this note.

## Finish the work

Run `pnpm check` and report what passed or failed. CI runs the same command.
Preserve unrelated work; ask before deleting data, deploying, or publishing.
