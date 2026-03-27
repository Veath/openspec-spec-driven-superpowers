# OpenSpec Spec-Driven Superpowers

A stronger OpenSpec workflow that keeps the default `/opsx:*` command surface,
adds superpowers-grade planning and execution discipline, and still degrades
gracefully when those capabilities are unavailable.

Repository:

- OpenSpec: `https://github.com/Fission-AI/OpenSpec`
- superpowers: `https://github.com/obra/superpowers`

## Requirements

This workflow assumes two layers:

- `OpenSpec` is required.
  It provides the change lifecycle, artifact graph, and `/opsx:*` command surface.
- `superpowers` is required for the full instruction-bridge experience.
  It provides the preferred skills used by this workflow during planning,
  apply, debugging, review, and verification.

Important nuance:

- If you only copy the schema and templates, the workflow still works in
  `schema-only` mode.
- If you want the workflow to actually invoke the preferred superpowers skills,
  your agent or runtime must have `superpowers` available.

## Why This Exists

Default `spec-driven` is intentionally light. That is usually good, but on
cross-cutting or high-risk work teams often need more structure:

- a real readiness gate before implementation
- a real execution plan instead of a single coarse checklist
- stronger apply-time discipline
- stronger verification and review loops
- optional delegation, parallelization, worktree isolation, and finish-ready rules

This project packages those behaviors into a reusable OpenSpec schema without
changing the default OpenSpec command surface.

The model is simple:

- `OpenSpec` owns the control plane
- `superpowers` upgrades the working discipline

## Core Selling Points

### Keep the default `/opsx:*` surface

No parallel wrapper command set. No local patching of default OpenSpec skills.
Teams keep using:

- `/opsx:explore`
- `/opsx:propose`
- `/opsx:continue`
- `/opsx:apply`
- `/opsx:verify`
- `/opsx:archive`

### Bring superpowers discipline into OpenSpec

The stronger workflow can prefer these superpowers skills through schema
instructions:

- `brainstorming`
- `writing-plans`
- `executing-plans`
- `test-driven-development`
- `verification-before-completion`
- `systematic-debugging`
- `requesting-code-review`
- `receiving-code-review`
- `subagent-driven-development`
- `dispatching-parallel-agents`
- `using-git-worktrees`
- `finishing-a-development-branch`

### Keep OpenSpec as the control plane

State, artifact order, and change lifecycle remain owned by OpenSpec:

- `review.md` becomes the readiness gate
- `tasks.md` stays the coarse-grained source of truth
- `plan.md` becomes the apply-time execution driver
- `brainstorm.md` and `verification.md` stay optional companion files

### Graceful fallback instead of hard dependency

If a preferred superpowers capability is unavailable, the workflow falls back
to the same artifact paths and structure. You do not lose artifact continuity,
and the workflow does not stall just because a runtime capability is missing.

That fallback matters, but the full intended experience assumes both
`OpenSpec` and `superpowers`.

### Stronger than default `spec-driven`, safer than patching skills

This workflow gives you:

- explicit readiness review
- explicit execution planning
- stronger apply preflight
- deterministic writeback
- optional advanced execution modes

without forcing you to maintain a fork of the default OpenSpec command layer.

## What You Get

Main schema artifacts:

- `proposal.md`
- `specs/**/*.md`
- `design.md`
- `review.md`
- `tasks.md`
- `plan.md`

Companion files:

- `openspec/changes/<change>/brainstorm.md`
- `openspec/changes/<change>/verification.md`

Key contract:

- `review.md` is the readiness gate
- `tasks.md` is the coarse-grained source of truth
- `plan.md` is the apply-time execution driver
- `verification.md` is optional retained evidence, not a schema artifact

## Repository Contents

- reusable schema: [`schemas/spec-driven-superpowers/schema.yaml`](schemas/spec-driven-superpowers/schema.yaml)
- reusable templates: [`schemas/spec-driven-superpowers/templates`](schemas/spec-driven-superpowers/templates)
- workflow specs: [`specs`](specs)
- example profile configs: [`profiles`](profiles)
- minimal adoption example: [`examples/basic-adoption`](examples/basic-adoption)
- profile switch helper: [`scripts/switch-openspec-config.mjs`](scripts/switch-openspec-config.mjs)
- adoption docs: [`docs`](docs)

## Quick Start

Clone:

```bash
git clone https://github.com/Veath/openspec-spec-driven-superpowers.git
cd openspec-spec-driven-superpowers
```

1. Copy [`schemas/spec-driven-superpowers`](schemas/spec-driven-superpowers) into your repository's OpenSpec schema directory.
2. Copy or adapt:
   - [`profiles/config.spec-driven.yaml.example`](profiles/config.spec-driven.yaml.example)
   - [`profiles/config.spec-driven-superpowers.yaml.example`](profiles/config.spec-driven-superpowers.yaml.example)
3. Copy or adapt [`scripts/switch-openspec-config.mjs`](scripts/switch-openspec-config.mjs)
4. Add package scripts similar to:

```json
{
  "scripts": {
    "openspec:profile": "node scripts/switch-openspec-config.mjs",
    "openspec:profile:spec-driven": "node scripts/switch-openspec-config.mjs spec-driven",
    "openspec:profile:spec-driven-superpowers": "node scripts/switch-openspec-config.mjs spec-driven-superpowers"
  }
}
```

5. Keep your live `openspec/config.yaml` conservative by default, and use
   change-level schema selection or temporary profile switches when needed.
6. Ensure the target agent or runtime can access the `superpowers` skill set if
   you want instruction-bridge execution rather than schema-only fallback.

If you want a concrete starting point, see
[`examples/basic-adoption`](examples/basic-adoption).

## When To Use It

Use `spec-driven-superpowers` when a change is:

- cross-cutting
- high-risk
- validation-heavy
- likely to benefit from stronger apply discipline
- likely to benefit from explicit review, delegation, or verification structure

Stay with default `spec-driven` when a change is:

- small
- direct
- low-risk
- not worth the extra planning overhead

## Docs

- [`docs/adoption.md`](docs/adoption.md)
- [`docs/modes.md`](docs/modes.md)
- [`docs/migration.md`](docs/migration.md)

## License

MIT
