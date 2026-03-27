# Migration

## From `spec-driven` to `spec-driven-superpowers`

Move when a change needs:

- explicit readiness review
- stronger execution planning
- stronger apply verification discipline
- clearer delegation, debugging, or review loops

## Main Differences

`spec-driven`:

- lighter workflow
- fewer artifacts
- good for direct or low-risk changes

`spec-driven-superpowers`:

- adds `review.md`
- adds `plan.md`
- treats `design.md` as required
- introduces optional `brainstorm.md` and `verification.md` companion files
- can prefer superpowers skills through schema instructions

## Migration Guidance

- start by adopting the schema for one change, not the whole repository
- keep your repository default conservative until the stronger workflow feels natural
- keep repository-specific rules in your profile config, not in the schema
