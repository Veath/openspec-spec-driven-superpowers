# agent-openspec-superpowers-bridge Specification

## Purpose

Define how a repository can prefer superpowers capabilities through schema instructions while keeping the default OpenSpec command surface unchanged.

## Requirements

### Requirement: The repository SHALL provide a schema-instruction superpowers bridge for OpenSpec workflows

The repository SHALL provide a schema-instruction bridge that can invoke selected superpowers capabilities for OpenSpec changes without requiring modifications to the default OpenSpec `openspec-*` skills or introducing a parallel wrapper command surface.

#### Scenario: Bridge coexists with default OpenSpec workflow

- **WHEN** a contributor uses the repository's OpenSpec workflow with the custom `spec-driven-superpowers` schema
- **THEN** the default OpenSpec `/opsx:*` command surface remains available and unchanged
- **AND** the schema instruction layer adds superpowers invocation guidance without requiring new wrapper commands

#### Scenario: Explore uses companion-file guidance instead of a new artifact

- **WHEN** a contributor explores a `spec-driven-superpowers` change before proposal or design is finalized
- **THEN** the workflow MAY invoke superpowers `brainstorming`
- **AND** any retained output is written to `openspec/changes/<change>/brainstorm.md`
- **AND** `brainstorm.md` remains a companion file rather than a schema artifact

### Requirement: The schema-instruction bridge SHALL redirect retained outputs into the OpenSpec change directory

The schema-instruction bridge SHALL write any retained superpowers outputs into the current OpenSpec change directory so that planning, exploration, and verification records do not drift into a parallel tool-owned location.

#### Scenario: Brainstorming output is redirected into the change

- **WHEN** schema instruction invokes a superpowers brainstorming capability for a change
- **THEN** the retained output is written to `openspec/changes/<change>/brainstorm.md`
- **AND** the change keeps a single source of truth for exploratory context

#### Scenario: Planning output is redirected into the change

- **WHEN** schema instruction invokes a superpowers planning capability for a change
- **THEN** the retained output is written into the change's planning artifacts such as `review.md` or `plan.md`
- **AND** contributors do not need to maintain a separate superpowers document tree

#### Scenario: Instruction bridge references concrete superpowers capabilities

- **WHEN** the repository documents or implements the first bridge phase
- **THEN** the instruction bridge explicitly references `brainstorming`, `pre-implementation review`, `writing-plans`, and `verification`
- **AND** fallback behavior is documented for each capability

### Requirement: The schema-instruction bridge SHALL preserve schema-owned artifact contracts

The schema-instruction bridge SHALL treat the active OpenSpec schema as the source of truth for artifact structure and readiness, and SHALL only generate, enrich, or update artifacts that the schema or repository companion-file conventions already define.

#### Scenario: Bridge respects schema-owned artifacts

- **WHEN** the schema-instruction bridge runs against a change using `spec-driven-superpowers`
- **THEN** the schema remains responsible for defining `review.md`, `tasks.md`, and `plan.md`
- **AND** it only fills or enhances those artifacts instead of redefining the workflow contract

#### Scenario: Bridge uses deterministic writeback behavior

- **WHEN** the instruction bridge updates `review.md`, `plan.md`, or `verification.md`
- **THEN** each file is rewritten to represent the current state rather than accumulating scattered partial notes
- **AND** fallback writeback uses the same target path and structure as bridge-enabled writeback
- **AND** changes to `plan.md` that alter task boundaries or completion definition also update `tasks.md`
- **AND** explicitly reserved manual sections such as `Manual Adjustments` are preserved during apply-time writeback

#### Scenario: Apply writes progress back without redefining task ownership

- **WHEN** the bridge invokes apply-time execution guidance for a `spec-driven-superpowers` change
- **THEN** `plan.md` remains the execution-level driver
- **AND** `tasks.md` remains the coarse-grained progress truth consumed by OpenSpec apply
- **AND** `plan.md` explicitly declares which task IDs each execution section covers
- **AND** bridge-enabled execution updates `tasks.md` only when the corresponding plan work satisfies the task completion definition

#### Scenario: Bridge semantics survive concise schema wording

- **WHEN** repetitive explanation is removed from `schema.yaml`
- **THEN** the same named capabilities remain preferred for the same workflow situations
- **AND** fallback still uses the same artifact paths and deterministic writeback rules

### Requirement: The schema-instruction bridge SHALL degrade gracefully when superpowers is unavailable

The schema-instruction bridge SHALL support an equivalent fallback path so that contributors can continue the same change workflow even when superpowers tooling cannot be invoked.

#### Scenario: Fallback path preserves artifact continuity

- **WHEN** schema instruction cannot access the desired superpowers capability
- **THEN** the contributor can still create or update the target OpenSpec artifact using the repository's schema templates and instructions
- **AND** the change directory structure remains consistent with bridge-enabled runs

### Requirement: The schema-instruction bridge SHALL support phased capability adoption

The schema-instruction bridge SHALL allow the repository to introduce superpowers capabilities incrementally instead of requiring one all-or-nothing integration.

#### Scenario: First-phase bridge focuses on high-value planning capabilities

- **WHEN** the repository implements the first bridge phase
- **THEN** the schema instruction layer supports `brainstorming`, `pre-implementation review`, `writing-plans`, and retained verification evidence
- **AND** more coupled execution features such as subagent orchestration may remain out of scope for that phase

#### Scenario: Second-phase bridge adds plan execution without wrapper commands

- **WHEN** the repository extends the bridge for apply behavior
- **THEN** the schema instruction layer MAY invoke `executing-plans`
- **AND** the integration continues to rely on the default `/opsx:apply` command surface
- **AND** no repository-local wrapper command is required

#### Scenario: TDD bridge adds test-first execution without wrapper commands

- **WHEN** the repository extends the bridge for high-risk apply behavior
- **THEN** the schema instruction layer MAY invoke `test-driven-development`
- **AND** the integration continues to rely on the default `/opsx:apply` command surface
- **AND** no repository-local wrapper command is required

#### Scenario: Apply passes explicit execution context to `executing-plans`

- **WHEN** the bridge invokes `executing-plans` during apply
- **THEN** the execution context includes the current `review.md`, `tasks.md`, and `plan.md`
- **AND** the context also includes the current task coverage mapping and apply writeback rules
- **AND** bridge-enabled execution does not infer these inputs from a parallel document tree

#### Scenario: Apply passes TDD execution context

- **WHEN** the bridge invokes `test-driven-development` during apply
- **THEN** the execution context includes `review.md`, `tasks.md`, and `plan.md`
- **AND** the context includes the declared execution mode, current task coverage, and validation-first writeback rules
- **AND** fallback execution uses the same artifact paths and structure

### Requirement: The schema-instruction bridge SHALL degrade apply execution gracefully when `executing-plans` is unavailable

The schema-instruction bridge SHALL support a deterministic fallback for apply execution so that contributors can continue using the same change artifacts even when superpowers `executing-plans` cannot be invoked.

#### Scenario: Apply falls back to manual plan-driven execution

- **WHEN** apply instruction cannot resolve or invoke `executing-plans`
- **THEN** the contributor can continue by manually executing `plan.md` in order
- **AND** the same writeback rules for `tasks.md`, `plan.md`, and optional `verification.md` still apply
- **AND** artifact paths remain unchanged

### Requirement: The schema-instruction bridge SHALL pass explicit verification-before-completion context

The schema-instruction bridge SHALL provide enough retained-verification context for completion discipline without relying on a parallel document tree.

#### Scenario: Completion verification uses the named superpowers capability

- **WHEN** retained evidence is recommended or required for a change
- **THEN** the schema instruction layer MAY invoke `verification-before-completion`
- **AND** the invocation uses the default `/opsx:apply` or `/opsx:verify` command surface rather than a wrapper command

#### Scenario: Verification-before-completion receives explicit context

- **WHEN** the bridge invokes `verification-before-completion`
- **THEN** the context includes `review.md`, `plan.md`, and the current evidence path
- **AND** the context includes `Verification Mode`, `Validation Focus`, `Completion Verification`, and deterministic writeback rules
- **AND** fallback verification uses the same artifact path and structure

### Requirement: The schema-instruction bridge SHALL pass explicit debugging context during apply

The schema-instruction bridge SHALL provide enough bugfix context for systematic debugging without relying on a parallel document tree.

#### Scenario: Systematic-debugging receives explicit context

- **WHEN** the bridge invokes `systematic-debugging`
- **THEN** the context includes `review.md`, `plan.md`, and current task coverage
- **AND** the context includes `Observed Failure`, `Validation Focus`, `Debugging Trail`, and deterministic writeback rules
- **AND** fallback debugging uses the same artifact paths and structure

### Requirement: The schema-instruction bridge SHALL pass explicit code-review context

The schema-instruction bridge SHALL provide enough review context to request and receive code review without relying on a parallel document tree.

#### Scenario: Requesting-code-review receives explicit context

- **WHEN** the bridge invokes `requesting-code-review`
- **THEN** the context includes `review.md`, `plan.md`, and current task coverage
- **AND** the context includes review scope, review focus, risks, and expected feedback mode

#### Scenario: Receiving-code-review writes back findings deterministically

- **WHEN** the bridge invokes `receiving-code-review`
- **THEN** the context includes the current review status and findings summary target
- **AND** accepted findings are written back into existing change artifacts rather than a parallel document tree
- **AND** fallback review processing uses the same artifact paths and structure

### Requirement: The schema-instruction bridge SHALL pass explicit delegation context during apply

The schema-instruction bridge SHALL provide enough delegation context for subagent-driven execution without relying on a parallel document tree.

#### Scenario: Subagent-driven-development receives explicit context

- **WHEN** the bridge invokes `subagent-driven-development`
- **THEN** the context includes `review.md`, `plan.md`, current task coverage, and delegation mode
- **AND** the context includes delegation units, ownership boundaries, and deterministic writeback rules
- **AND** fallback execution uses the same artifact paths and structure

### Requirement: The schema-instruction bridge SHALL pass explicit parallelization context during apply

The schema-instruction bridge SHALL provide enough parallelization context for `dispatching-parallel-agents` without relying on a parallel document tree.

#### Scenario: Dispatching-parallel-agents receives explicit context

- **WHEN** the bridge invokes `dispatching-parallel-agents`
- **THEN** the context includes `review.md`, `plan.md`, current task coverage, and parallelization mode
- **AND** the context includes parallel units, isolation boundaries, aggregation ownership, and deterministic writeback rules
- **AND** fallback execution uses the same artifact paths and structure

### Requirement: The schema-instruction bridge SHALL pass explicit worktree-isolation context during apply

The schema-instruction bridge SHALL provide enough isolation context for `using-git-worktrees` without relying on a parallel document tree.

#### Scenario: Using-git-worktrees receives explicit context

- **WHEN** the bridge invokes `using-git-worktrees`
- **THEN** the context includes `review.md`, `plan.md`, current task coverage, and worktree mode
- **AND** the context includes worktree units, isolation reason, integration ownership, and deterministic writeback rules
- **AND** fallback execution uses the same artifact paths and structure

### Requirement: The schema-instruction bridge SHALL pass explicit finish-ready context during apply

The schema-instruction bridge SHALL provide enough finish context for `finishing-a-development-branch` without relying on a parallel document tree.

#### Scenario: Finishing-a-development-branch receives explicit context

- **WHEN** the bridge invokes `finishing-a-development-branch`
- **THEN** the context includes `review.md`, `plan.md`, current task coverage, and branch finish mode
- **AND** the context includes finish checklist, delivery handoff, verification state, and deterministic writeback rules
- **AND** fallback execution uses the same artifact paths and structure

## ADDED Requirements

### Requirement: The schema-instruction bridge SHALL degrade apply execution gracefully when `executing-plans` is unavailable

The schema-instruction bridge SHALL support a deterministic fallback for apply execution so that contributors can continue using the same change artifacts even when superpowers `executing-plans` cannot be invoked.

#### Scenario: Apply falls back to manual plan-driven execution

- **WHEN** apply instruction cannot resolve or invoke `executing-plans`
- **THEN** the contributor can continue by manually executing `plan.md` in order
- **AND** the same writeback rules for `tasks.md`, `plan.md`, and optional `verification.md` still apply
- **AND** artifact paths remain unchanged
