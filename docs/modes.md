# Modes

`spec-driven-superpowers` keeps the artifact graph stable and activates stronger
apply behavior through fields in `review.md`.

## Common Modes

- `Execution Mode`
  - standard
  - tdd-preferred
  - tdd-required
- `Verification Mode`
  - inline-only
  - retained-recommended
  - retained-required
- `Debug Mode`
  - standard
  - systematic-debugging
- `Review Status`
  - not-requested
  - requested
  - findings-received
  - resolved
- `Delegation Mode`
  - single-agent
  - subagent-eligible
  - subagent-required
- `Parallelization Mode`
  - serial-only
  - parallel-eligible
  - parallel-required
- `Worktree Mode`
  - same-tree
  - worktree-eligible
  - worktree-required
- `Branch Finish Mode`
  - not-needed
  - finish-recommended
  - finish-required

## General Rule

Only enable a mode when the corresponding sections are present in `review.md`
and `plan.md`. The schema contract assumes:

- modes are conditional, not always-on
- missing required sections should stop apply
- unavailable superpowers capabilities should fall back to the same artifact paths
