# Adoption

## Recommended Setup

Use a layered setup:

- install and use OpenSpec in the target repository
- ensure the target agent or runtime can access `superpowers` if you want full instruction-bridge behavior
- keep `openspec/config.yaml` conservative
- copy the stronger schema into your repository
- use change-level schema selection for higher-risk work
- optionally add live profile switching for teams that want temporary repo-wide defaults

## Recommended Repository Layout

```text
openspec/
├── config.yaml
├── config.spec-driven.yaml
├── config.spec-driven-superpowers.yaml
└── schemas/
    └── spec-driven-superpowers/
        ├── schema.yaml
        ├── README.md
        └── templates/
```

## Suggested Defaults

- default repository profile: `spec-driven`
- stronger workflow: `spec-driven-superpowers`
- change-level schema selection for cross-cutting or high-risk work

## Dependency Model

This workflow is intentionally split:

- `OpenSpec` is mandatory because it owns the artifact graph and command surface.
- `superpowers` is mandatory only if you want the named preferred skills to execute at runtime.

Without `superpowers`, the schema still works, but it runs as a stronger
artifact contract with fallback instructions instead of full skill-backed
execution.

## Validation

Validate the schema itself:

```bash
openspec schema validate spec-driven-superpowers
```

Then validate the workflow in your own repository with:

- your narrowest automated checks
- your narrowest targeted feature checks
- focused manual verification on the affected flows
