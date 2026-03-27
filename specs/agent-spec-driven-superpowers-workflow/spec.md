# agent-spec-driven-superpowers-workflow Specification

## Purpose

Define the stronger `spec-driven-superpowers` OpenSpec workflow contract without modifying upstream OpenSpec behavior.

## Requirements

### Requirement: The repository SHALL provide a repo-local `spec-driven-superpowers` OpenSpec schema

The repository SHALL define a custom OpenSpec schema named `spec-driven-superpowers` under `openspec/schemas/` so that contributors can adopt a stronger planning workflow without modifying OpenSpec upstream.

#### Scenario: Contributors discover the custom schema

- **WHEN** a contributor or agent inspects the repository OpenSpec configuration and local schemas
- **THEN** the repository exposes a schema named `spec-driven-superpowers`
- **AND** the schema is discoverable without changing OpenSpec upstream
- **AND** the schema can coexist with the default `spec-driven` schema

### Requirement: The custom schema SHALL separate change tracking from execution planning

The `spec-driven-superpowers` schema SHALL keep coarse-grained change tracking and execution planning in different artifacts so that implementation progress does not collapse into one overloaded checklist.

#### Scenario: Preparing an apply-ready change

- **WHEN** a contributor creates a change with the `spec-driven-superpowers` schema
- **THEN** the workflow produces `tasks.md` for change-level tracking
- **AND** the workflow also produces `plan.md` before apply
- **AND** the apply phase requires `plan.md` to exist before implementation begins

#### Scenario: Plan changes preserve task-level truth

- **WHEN** a contributor updates `plan.md` during implementation
- **THEN** local execution-detail changes MAY stay in `plan.md`
- **AND** any change affecting task boundaries, ordering, or completion definition MUST also update `tasks.md`

#### Scenario: Apply treats plan as the execution driver

- **WHEN** a contributor runs apply for a `spec-driven-superpowers` change
- **THEN** `tasks.md` remains the progress source of truth
- **AND** `plan.md` drives the ordered execution steps used during implementation
- **AND** `plan.md` explicitly maps execution sections to the coarse-grained task IDs they cover
- **AND** task completion is written back to `tasks.md` only after the corresponding plan work is complete

#### Scenario: TDD plans encode test-first execution

- **WHEN** `review.md` marks a change as `tdd-required` or `tdd-preferred`
- **THEN** `plan.md` defines a failing-check step before the related implementation step
- **AND** `plan.md` defines a proving check or regression step after implementation
- **AND** the plan still maps these steps to the coarse-grained task IDs they cover

### Requirement: The custom schema SHALL define an explicit pre-implementation review artifact

The `spec-driven-superpowers` schema SHALL provide a stable `review.md` artifact so that readiness, blockers, and validation focus are recorded before execution planning is finalized.

#### Scenario: Reviewing readiness before coding

- **WHEN** proposal, specs, and design are complete for a change
- **THEN** the workflow includes `review.md` before `tasks.md` and `plan.md`
- **AND** the review captures readiness, blockers, validation focus, and key risks

#### Scenario: Review outputs carry into execution artifacts

- **WHEN** `review.md` identifies blockers or validation focus areas
- **THEN** blockers are resolved or tracked in `tasks.md`
- **AND** validation focus areas are reflected in `plan.md`

#### Scenario: Review declares execution mode for high-risk changes

- **WHEN** a change is high-risk, cross-module, or validation-intensive
- **THEN** `review.md` declares an execution mode such as `tdd-required` or `tdd-preferred`
- **AND** the execution mode guides later plan and apply behavior

### Requirement: Optional brainstorming SHALL never block a clearly scoped change

The `spec-driven-superpowers` workflow SHALL support optional exploration notes without forcing every change through brainstorming before proposal generation.

#### Scenario: Proposal starts without brainstorming

- **WHEN** a change already has clear scope, motivation, and success criteria
- **THEN** the workflow MAY skip `brainstorm.md`
- **AND** proposal generation remains unblocked

#### Scenario: Brainstorming is stored as a companion file

- **WHEN** a contributor captures exploratory work for a change
- **THEN** the workflow stores that output at `openspec/changes/<change>/brainstorm.md`
- **AND** the file is not treated as a required schema artifact

### Requirement: Verification evidence SHALL be optional companion context rather than a schema gate

The `spec-driven-superpowers` workflow SHALL treat retained verification evidence as an optional companion file so that the schema remains compatible with the default OpenSpec command surface without repository-local skill changes.

#### Scenario: Verification evidence is retained manually

- **WHEN** a contributor wants to preserve verification evidence with the change
- **THEN** the repository convention stores it at `openspec/changes/<change>/verification.md`
- **AND** the file records commands run, manual checks, evidence paths, or residual risks as needed

#### Scenario: Missing verification companion does not block schema progress

- **WHEN** `verification.md` is absent
- **THEN** schema status and apply readiness remain unaffected
- **AND** the change can still use default OpenSpec verify and archive behavior

### Requirement: The custom workflow SHALL stay compatible with the default OpenSpec command surface

The repository's `spec-driven-superpowers` workflow SHALL use OpenSpec change and artifact management as the primary control plane without requiring repository-local modifications to default `/opsx:*` skill behavior.

#### Scenario: Propose reaches apply-ready using only schema artifacts

- **WHEN** a contributor runs the propose workflow for a `spec-driven-superpowers` change
- **THEN** the workflow creates proposal, specs, design, review, tasks, and plan
- **AND** apply readiness depends only on schema-managed artifacts

#### Scenario: Continue follows the schema artifact queue

- **WHEN** a contributor continues a `spec-driven-superpowers` change
- **THEN** the next artifact is determined by the schema artifact graph
- **AND** no repository-local branching is required to hide post-apply artifacts

#### Scenario: Apply performs a review-aware preflight

- **WHEN** a contributor starts apply for a `spec-driven-superpowers` change
- **THEN** the workflow checks `review.md` for `Readiness Decision` and `Blocked By`
- **AND** apply pauses when readiness is `blocked`
- **AND** apply requires any `ready with conditions` items to be resolved or tracked before implementation continues
- **AND** apply requires each high-priority `Validation Focus` item to be mapped into `plan.md` execution or verification steps
- **AND** apply does not start when `plan.md` does not yet cover the current `tasks.md`

#### Scenario: TDD preflight respects review execution mode

- **WHEN** a contributor starts apply for a `spec-driven-superpowers` change
- **THEN** the workflow reads `Execution Mode` from `review.md`
- **AND** apply uses test-first execution rules when the mode is `tdd-required`
- **AND** apply may use test-first execution rules when the mode is `tdd-preferred`

### Requirement: The custom workflow SHALL keep schema contract concise while preserving behavior

The `spec-driven-superpowers` workflow SHALL keep `schema.yaml` focused on
enforceable workflow behavior and move non-essential examples or operator
guidance into templates and repository documentation.

#### Scenario: Schema slimming preserves workflow semantics

- **WHEN** the repository refactors `spec-driven-superpowers/schema.yaml`
- **THEN** artifact order, apply gates, companion-file conventions, and
  mode-triggered behavior remain unchanged
- **AND** explanatory prose MAY move into templates or docs

### Requirement: The custom workflow SHALL make apply verification-aware without making verification a schema gate

The `spec-driven-superpowers` workflow SHALL let apply hand off to retained verification evidence without turning `verification.md` into a schema artifact or archive gate.

#### Scenario: Apply completes with optional retained verification evidence

- **WHEN** implementation reaches a done state for the current tasks
- **THEN** the workflow MAY record retained evidence in `openspec/changes/<change>/verification.md`
- **AND** the file remains outside schema status
- **AND** default OpenSpec verify and archive behavior remain unchanged

#### Scenario: Apply recommends retained verification for high-signal changes

- **WHEN** a change is high-risk, crosses module boundaries, or `review.md` contains explicit `Validation Focus`
- **THEN** apply SHOULD recommend creating or updating `openspec/changes/<change>/verification.md`
- **AND** the recommendation does not convert the file into a schema artifact or archive gate

### Requirement: The custom workflow SHALL support validation-first fallback when strict TDD is impractical

The `spec-driven-superpowers` workflow SHALL require validation to be planned before implementation for TDD-qualified changes, even when strict automated TDD is not feasible.

#### Scenario: Fallback still preserves validation-before-implementation

- **WHEN** a `tdd-required` or `tdd-preferred` change cannot express the failing check as an automated test
- **THEN** the workflow still records an explicit failing expectation before implementation
- **AND** the plan records the implementation step after that expectation
- **AND** the workflow records a proving check after implementation

### Requirement: The custom workflow SHALL support retained verification-before-completion without making verification a schema gate

The `spec-driven-superpowers` workflow SHALL support stronger retained completion evidence while keeping `verification.md` outside schema status and outside archive gating.

#### Scenario: Review declares verification mode

- **WHEN** a change needs explicit retained completion evidence
- **THEN** `review.md` declares `Verification Mode` as `inline-only`, `retained-recommended`, or `retained-required`
- **AND** later planning and apply behavior consume that mode explicitly

#### Scenario: Plan encodes completion verification

- **WHEN** `Verification Mode` is `retained-recommended` or `retained-required`
- **THEN** `plan.md` records `Completion Verification`
- **AND** the section explains which checks or retained evidence must exist before the work can be presented as complete

#### Scenario: Apply reports verification pending when retained evidence is required

- **WHEN** implementation is complete
- **AND** `Verification Mode` is `retained-required`
- **AND** current retained evidence is missing from `openspec/changes/<change>/verification.md`
- **THEN** apply reports the change as implemented with verification pending
- **AND** the workflow does not describe the change as fully complete yet

#### Scenario: Stable retained evidence structure

- **WHEN** `verification.md` is written or updated
- **THEN** it records `Completion Decision`, `Commands Run`, `Manual Checks`, `Evidence`, and `Residual Risks`
- **AND** the file remains a companion file rather than a schema artifact

### Requirement: The custom workflow SHALL support systematic debugging for bugfix changes

The `spec-driven-superpowers` workflow SHALL support a debugging-oriented execution contract for bugfix or diagnosis changes without requiring a separate schema.

#### Scenario: Review records the observed failure

- **WHEN** a change is bugfix- or diagnosis-oriented
- **THEN** `review.md` may declare `Debug Mode` as `systematic-debugging`
- **AND** `review.md` records an `Observed Failure` section before apply begins

#### Scenario: Plan records debugging trail before fix implementation

- **WHEN** `Debug Mode` is `systematic-debugging`
- **THEN** `plan.md` records `Debugging Trail`
- **AND** the ordered steps start with reproduction or inspection before implementation steps

#### Scenario: Apply does not jump straight to code changes in debugging mode

- **WHEN** `Debug Mode` is `systematic-debugging`
- **THEN** apply requires a reproduction signal, inspection boundary, or explicit current hypothesis before implementation begins
- **AND** apply records regression proof after the fix

### Requirement: The custom workflow SHALL support an explicit review request and response loop

The `spec-driven-superpowers` workflow SHALL support a lightweight review loop so that a change can request review explicitly and write findings back into existing change artifacts.

#### Scenario: Review records request metadata

- **WHEN** a change needs explicit review before or during implementation
- **THEN** `review.md` records `Review Request`, `Review Scope`, `Review Focus`, and `Review Status`
- **AND** the review loop remains inside the existing artifact set

#### Scenario: Findings are written back into change artifacts

- **WHEN** review findings are received
- **THEN** `review.md` records a findings summary
- **AND** accepted findings are written back into `tasks.md`, `plan.md`, or `verification.md` as appropriate

#### Scenario: Findings cannot remain purely conversational

- **WHEN** `Review Status` becomes `findings-received`
- **THEN** the workflow requires an explicit disposition such as accepted, deferred, or rejected with reason
- **AND** the change does not rely only on conversational memory for those findings

### Requirement: The custom workflow SHALL support delegation-aware execution for eligible changes

The `spec-driven-superpowers` workflow SHALL support delegation-aware apply behavior for changes whose execution can be partitioned without changing artifact ownership.

#### Scenario: Review declares delegation mode

- **WHEN** a change is large enough or modular enough to benefit from delegation
- **THEN** `review.md` declares `Delegation Mode` as `single-agent`, `subagent-eligible`, or `subagent-required`
- **AND** later planning and apply behavior consume that mode explicitly

#### Scenario: Plan records delegation units

- **WHEN** `Delegation Mode` is `subagent-eligible` or `subagent-required`
- **THEN** `plan.md` records `Delegation Units`
- **AND** each unit includes ownership and writeback expectations

#### Scenario: Main agent remains source-of-truth owner

- **WHEN** delegated execution is used
- **THEN** `tasks.md` remains the coarse-grained source of truth
- **AND** `plan.md` remains the execution driver
- **AND** subagent results are written back through the main agent rather than redefining the workflow contract

### Requirement: The custom workflow SHALL support safe parallel execution for eligible changes

The `spec-driven-superpowers` workflow SHALL support parallel agent execution only when work can be partitioned safely without fragmenting artifact truth.

#### Scenario: Review declares parallelization mode

- **WHEN** a change has disjoint ownership boundaries and explicit aggregation points
- **THEN** `review.md` declares `Parallelization Mode` as `serial-only`, `parallel-eligible`, or `parallel-required`
- **AND** later planning and apply behavior consume that mode explicitly

#### Scenario: Plan records parallel units and isolation boundaries

- **WHEN** `Parallelization Mode` is `parallel-eligible` or `parallel-required`
- **THEN** `plan.md` records `Parallel Units` and `Isolation Boundaries`
- **AND** each unit includes an aggregation owner

#### Scenario: Unsafe parallelization falls back to serial execution

- **WHEN** write scopes overlap, aggregation ownership is unclear, or validation must stay serial
- **THEN** the workflow falls back to serial execution
- **AND** the change does not attempt ambiguous parallel execution

### Requirement: The custom workflow SHALL support worktree-isolated execution for eligible changes

The `spec-driven-superpowers` workflow SHALL support worktree-isolated apply behavior only when execution-environment isolation improves clarity or safety.

#### Scenario: Review declares worktree mode

- **WHEN** a change benefits from execution-environment isolation
- **THEN** `review.md` declares `Worktree Mode` as `same-tree`, `worktree-eligible`, or `worktree-required`
- **AND** later planning and apply behavior consume that mode explicitly

#### Scenario: Plan records worktree units and integration owner

- **WHEN** `Worktree Mode` is `worktree-eligible` or `worktree-required`
- **THEN** `plan.md` records `Worktree Units`, `Isolation Reason`, and `Integration Owner`
- **AND** the main agent remains the owner of final artifact integration

#### Scenario: Missing isolation reason falls back to same-tree execution

- **WHEN** no clear isolation reason exists or integration ownership is unclear
- **THEN** the workflow falls back to same-tree execution
- **AND** the change does not create unnecessary worktree complexity

### Requirement: The custom workflow SHALL support explicit finish-ready behavior for eligible changes

The `spec-driven-superpowers` workflow SHALL support an explicit finishing contract so changes can reach a branch-ready state before archive without redefining archive behavior.

#### Scenario: Review declares branch finish mode

- **WHEN** a change needs explicit delivery or closure discipline
- **THEN** `review.md` declares `Branch Finish Mode` as `standard`, `finish-recommended`, or `finish-required`
- **AND** later planning and apply behavior consume that mode explicitly

#### Scenario: Plan records finish checklist and handoff

- **WHEN** `Branch Finish Mode` is `finish-recommended` or `finish-required`
- **THEN** `plan.md` records `Finish Checklist` and `Delivery Handoff`
- **AND** the workflow uses those sections to decide whether the change is finish-ready

#### Scenario: Finish-ready state aligns with verification state

- **WHEN** retained or inline verification evidence still indicates pending work
- **THEN** the workflow does not describe the change as fully finish-ready yet
- **AND** finish-ready remains distinct from the default archive command surface

## ADDED Requirements

### Requirement: The custom workflow SHALL make apply verification-aware without making verification a schema gate

The `spec-driven-superpowers` workflow SHALL let apply hand off to retained verification evidence without turning `verification.md` into a schema artifact or archive gate.

#### Scenario: Apply completes with optional retained verification evidence

- **WHEN** implementation reaches a done state for the current tasks
- **THEN** the workflow MAY record retained evidence in `openspec/changes/<change>/verification.md`
- **AND** the file remains outside schema status
- **AND** default OpenSpec verify and archive behavior remain unchanged

#### Scenario: Apply recommends retained verification for high-signal changes

- **WHEN** a change is high-risk, crosses module boundaries, or `review.md` contains explicit `Validation Focus`
- **THEN** apply SHOULD recommend creating or updating `openspec/changes/<change>/verification.md`
- **AND** the recommendation does not convert the file into a schema artifact or archive gate

### Requirement: The repository SHALL support gradual adoption of the custom schema

The repository SHALL support piloting `spec-driven-superpowers` on selected changes before making it the default schema.

#### Scenario: Piloting the custom schema on one change

- **WHEN** a contributor opts one change into `spec-driven-superpowers`
- **THEN** existing changes that continue using `spec-driven` remain valid and unaffected
- **AND** the repository can compare artifact quality and execution outcomes between the two schemas

#### Scenario: Deferring a default-schema switch

- **WHEN** the team has not yet validated the custom schema through real changes
- **THEN** the repository can keep `openspec/config.yaml` pointing at `spec-driven`
- **AND** the custom schema remains available for explicit per-change selection
