# Basic Adoption Example

This example shows the minimum repository layout needed to adopt
`spec-driven-superpowers` without changing the default OpenSpec command surface.

## Layout

```text
examples/basic-adoption/
├── package.json
└── openspec/
    ├── config.yaml
    ├── config.spec-driven.yaml
    ├── config.spec-driven-superpowers.yaml
    └── project.md
```

In a real repository you would also copy:

- `schemas/spec-driven-superpowers/`
- `scripts/switch-openspec-config.mjs`

into your own repository root.

## Usage

Keep the live default conservative:

```bash
pnpm openspec:profile:spec-driven
```

Temporarily switch the repository default:

```bash
pnpm openspec:profile:spec-driven-superpowers
```

Or keep the repository default conservative and select the stronger schema on a
single change when the work is cross-cutting or high-risk.
