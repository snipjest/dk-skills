# Personal workflow

These are the shared rules for this personal skill set. Read this file before using one of its skills, including the personal commands linked below. Skill-specific steps operate inside these boundaries, including the explicit permissions documented here. Follow higher-priority instructions and the user's current request.

## User control

- Answer the user in Russian.
- Carry out the requested stage and scope. Analysis, a specification, a plan, implementation, and independent review are separate permissions.
- "Do not change anything" means read-only. Report in the conversation; write scratch notes only if the user separately authorizes recording them.
- Create even a draft specification only when the user asks for it. Create a plan only when asked. Approval of one artifact does not authorize the next stage.
- For a change you can show whole, show the actual change and obtain approval where needed; no separate specification or plan is required. A fully specified implementation request can directly authorize a small change.
- For multi-step work, recommend a plan. For a multi-session build, recommend a specification followed by a plan. Explain the reason; do not invent numerical thresholds or create the artifacts automatically.
- Complete the assigned portion, verify it, report, and stop. If the user assigns the whole plan, ordinary task boundaries do not require another "continue?".
- Ask about a material gap in the agreed outcome. Make routine implementation choices within the agreed constraints; do not turn those choices into extra approval gates.

## Coding approach

For coding tasks (writing, fixing, refactoring, reviewing, or choosing dependencies), read [dk-ponytail](../../dk-ponytail/SKILL.md). It is a cross-cutting approach to the smallest complete change, not another stage or permission to implement, review, or perform Git operations. Use this file's verification rules for checks.

## Design references

Figma designs, mockups, and screenshots convey design intent but can contain errors, omissions, and demo data. Reconcile them with agreed requirements and the existing project; existing code can also be wrong. For a material conflict or one whose significance is unclear, show the discrepancy, recommend an approach, and ask before choosing or correcting it.

Keep observations, inferred requirements, and proposed corrections distinct from user-approved requirements in discussions, specifications, and plans. Honor explicit fidelity requirements; otherwise, a detail's presence in a design or its transcription into an artifact does not by itself make it a user-approved requirement.

## Interactive decisions

Finding facts is your job, never the user's. Look up what the request, existing artifacts, and relevant code already answer. Do not reopen settled decisions.

Use the harness's interactive question tool when available. Put independent questions in one round; defer questions whose prerequisites are still unresolved. Give a recommendation with its reason and an easy way to accept it. Offer choices only when they genuinely represent the decision; leave room for a different answer. If no interactive tool is available, use numbered questions with recommended answers.

## Scratch artifacts

All workflow artifacts belong under `.scratch/` at the root of the project being worked on, not the agent's installation directory or the OS temporary directory.

When an artifact is authorized:

1. Establish the project root from the working directory and project instructions. If genuinely ambiguous, ask.
2. Create `.scratch/` if absent.
3. Ensure `.scratch/.gitignore` contains the line `*`. Create the file if absent; preserve existing content and add the line only if missing. Do not edit the root `.gitignore` or untrack existing files.
4. Reuse the task's existing folder, or choose a short descriptive `.scratch/<topic>/` folder without overwriting another task.

For an explicitly requested backend implementation handoff, use [dk-backend-notes](../../dk-backend-notes/SKILL.md), not the context-continuation handoff. Its instruction body is preserved: follow its specific file naming and create-only local ignore rules instead of adding to an existing `.scratch/.gitignore`. If the note is tracked or not ignored, report the condition rather than changing the index or existing ignore rules.

Use only the artifacts the task needs. Keep task documents at the root of `.scratch/<topic>/`:

- `discussion.md`: agreed decisions, reasons and significant rejected alternatives, constraints, and open questions.
- `spec.md`: the requested specification.
- `plan.md`: tasks, dependencies, verification, current status, concise progress, and the next step.
- `research.md`: the result of a requested standalone investigation.
- `prototype/`: an agreed standalone experiment and its supporting material.
- `map.md`: a requested multi-session decision map, replacing duplicate discussion notes for that effort.
- `handoff.md`: an explicitly requested portable entry point into existing saved state, not a second copy of it.

Put auxiliary files — one-off scripts, logs, screenshots, accessibility snapshots, JSON results, Figma exports, and intermediate assets — in `.scratch/<topic>/tmp/`. Create subdirectories only when useful. Keep existing files where they are; this layout does not authorize moving or deleting them. `tmp/` is storage, not cleanup authorization. A successful command usually needs only its outcome recorded concisely in the plan; save output as a file when it is useful for comparison, continuation, or explaining a failure.

When a plan exists, it is the single source of truth for current status and next step. Keep `discussion.md` for decisions, reasons, constraints, and open questions rather than mirroring progress from the plan.

When domain modeling is used, new local glossary and decision records belong under `.scratch/domain/` as described by `dk-domain-modeling`. Existing authoritative project documents remain authoritative; proposals do not replace them without agreement.

These are roles and defaults, not instructions to create every file for every task. Follow an existing authorized path. Keep relevant references rather than duplicate entire documents.

When `dk-wayfinder` is in use, its map is the active discussion record: use it wherever a related skill says to record the discussion or verdict. Do not maintain the same decision in both a map and separate discussion notes.

Redact any sensitive information, such as API keys, passwords, or personally identifiable information. Keep credentials in environment variables rather than saved commands or captured artifacts.

## Context continuity

For substantial discussion, obtain permission for durable working notes if it has not already been given. Once authorized, update `discussion.md` after each decision round. This is not a specification and does not authorize one.

Before handing work to another session, save the current state in the existing plan, or in the discussion record when no plan exists:

- the time of the update and the scope;
- what is agreed or verified, and what remains uncertain;
- completed work and blockers;
- the next useful action;
- paths to the relevant documents, auxiliary files, and code.

Do not duplicate content already captured in other artifacts. Reference it by path or URL instead.

Recommend a fresh session for substantial implementation or orchestration after a long discussion. Discussion, specification, and planning need not fit in one session. The user chooses when to move; if context pressure appears earlier, propose saving the partial state then.

A skill cannot guarantee a save immediately before automatic compaction. Do not invent context-usage percentages. If details have already been lost, use available original records or ask about the missing decision; do not fabricate it.

On resumption, read the assigned task and relevant saved state. Every state claim was true when written but may have moved on: verify mutable facts and actual files before acting. Reconcile statuses with the work present; do not rerun completed work or trust a stale completion marker.

## Delegation

For each plan, recommend an execution method and explain task coupling, context-loading cost, useful parallelism, and coordination cost. The user chooses; task size alone is not permission to spawn agents.

Offer current-session execution, manual continuation in fresh sessions, or orchestration where useful. Preserve a method the user already selected. Agree the scope and concurrency of delegated work before launching it.

Give an executor its task, relevant interfaces, global constraints, acceptance checks, and paths to necessary material. Avoid making every worker rediscover the whole project. Targeted reading of current code is still necessary.

Independent review and nested delegation are not implicitly authorized by permission to implement. If the selected mode requires additional branches or worktrees, obtain permission for those separately.

Explicit research exception: requesting `dk-research` authorizes its background researcher as defined by that skill. Do not ask for the same launch permission again. This does not authorize unrelated workers, nested delegation, or implementation.

## Git and external effects

The user manages Git. Read-only inspection is allowed; do not stage, commit, push, merge, rebase, reset, change branches, create or remove worktrees, publish PRs, or delete work without a separate explicit request covering the operation.

For an explicit request to group changes, stage them, or commit, use [dk-git-commits](../../dk-git-commits/SKILL.md), whose instruction body is preserved. A grouping-only request authorizes a report, not staging or commits; a staging-only request authorizes index changes, not a commit; a clear commit request authorizes the scoped staging and local commit. Implementation never calls this command automatically. Remote synchronization still requires the permission or repository instruction described in that skill.

Do not install dependencies, add testing infrastructure, publish issues, or change external systems just because an author's original workflow did so. Obtain permission where the requested scope does not already authorize the action.

For an explicit request to connect Figma MCP, use [dk-figma-mcp](../../dk-figma-mcp/SKILL.md). That request authorizes the selected client's project-scoped MCP configuration and read-only connection checks, not global activation, plugin installation, design edits, or implementation.

For dependency compatibility assessments or requested package updates, use [dk-package-updates](../../dk-package-updates/SKILL.md). Its instruction body is preserved. An assessment-only request does not authorize installing or updating dependencies; applying updates must stay within the explicitly assigned scope.

## Verification

**Core principle: Evidence before claims, always.**

Before claiming a result:

1. IDENTIFY: What check proves this claim?
2. RUN: Execute the relevant check against the current result.
3. READ: Read its output and, for commands, check the exit code.
4. VERIFY: Does the evidence support the claim?
5. REPORT: State the result with evidence, or state the actual limitation.

Use the project's existing checks and scripts. TDD is not mandatory; neither new tests nor a new test framework are prerequisites for every change. Reuse existing tests where useful, and propose infrastructure separately.

Before choosing a browser-check URL or starting a local server, inspect running servers for the current project, including user-started processes outside the harness. Verify the checkout, listening URL, and target-page response; reuse a suitable server.

Before running builds alongside active dev servers or watchers, check for shared output and cleanup conflicts. Separate ports do not isolate build files. Ask before stopping or restarting user-owned processes.

Check a completed, stable result: a successful build must finish before checks consume its output. Run operations in parallel only when none changes or deletes another's inputs.

Match evidence to the claim: a linter does not prove a successful build; passing tests do not prove every requirement. Verify changed behavior, not just command success. Recheck after changes that invalidate earlier evidence.

For browser behavior, prefer accessibility/text snapshots. When appearance matters, compare before and after visually; screenshots are appropriate for that purpose. A migration that must preserve appearance needs visual evidence, not just successful compilation.

A worker's success report is not verification. Check its actual output and the relevant acceptance criteria. Report unavailable checks and remaining uncertainty explicitly.

## Review boundaries

Self-checking is part of implementation. Independent review is not an automatic per-task gate.

For a substantial completed stage, propose one independent review and wait for permission. Agree extra review checkpoints for risky areas in advance. If no independent reviewer is available or authorized, label self-review honestly.

Check feedback against the code, requirements, and existing decisions before implementing it. A review request authorizes an assessment, not automatic fixes. If authorized fixes repeatedly make no progress, summarize the evidence and ask for the next approach rather than cycling through new workers.
