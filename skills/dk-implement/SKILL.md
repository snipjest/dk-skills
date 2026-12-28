---
name: dk-implement
description: Implement the specific work or plan portion explicitly assigned by the user.
disable-model-invocation: true
---

# Implement

Read [the shared workflow](../dk-ask/shared/workflow.md) first.

Implement the work described by the user in the specification, plan, or direct request. A request to analyze, discuss, specify, or plan is not an implementation request.

## 1. Establish the assignment

Read the assigned task and its relevant requirements. If the reference is ambiguous, ask. For a fresh session, read the saved continuation state and check the actual files before trusting task statuses.

State the assigned scope briefly. Inspect relevant callers, existing behavior, checks, and project instructions before editing. Notice existing user changes; do not overwrite or incorporate unrelated work.

If requirements have a material gap, ask before filling it. Do not restart design for routine choices within an already agreed task.

## 2. Establish the execution method

For planned work, preserve the user's selected method. If none is selected, recommend a method and ask the user to choose before execution. A direct, fully specified small implementation request can be executed by the current agent without a separate orchestration discussion.

If the user selected orchestration, read [orchestration.md](orchestration.md). Otherwise perform the assigned work yourself. A fresh worker assigned a bounded task is an executor, not a new coordinator.

The method does not authorize Git operations or independent review.

## 3. Implement and check

Make the smallest complete change consistent with the codebase. Include the callers, configuration, and existing checks the change actually affects; leave unrelated cleanup alone.

Use the project's existing typechecking, linting, tests, and build commands where relevant. Run narrow checks while working, then the suitable broader checks for the assigned portion. Inspect scripts and instructions to find the actual commands rather than guessing them. Put auxiliary scripts, logs, screenshots, and test results in the task's `.scratch/<topic>/tmp/`, and keep only the outcome needed to support the claim in the report or plan.

TDD is optional, not a required sub-skill. Do not introduce testing infrastructure as a prerequisite. For UI behavior, verify the affected scenarios; for appearance requirements, compare before and after visually.

If a check fails, establish whether this is an existing failure, a defect in the change, or an environmental limitation. Use the diagnosis discipline when needed, within the authorized scope. Do not fix unrelated failures silently.

## 4. Close the assigned portion

Use the shared verification gate. A passing command and a worker report are not substitutes for checking the acceptance criteria.

If a plan exists, update it:

- mark a task done only when the agreed criteria are supported by evidence;
- record blocked or unverified work honestly;
- keep the result concise: verified outcome, checks, remaining limits, needed links, and any changed interface decision rather than a log of individual runs;
- keep current progress and the next action in the plan, with the next action clear for a fresh session.

Report:

1. What changed.
2. What was checked and the result.
3. What remains unverified, blocked, or outside this assignment.
4. The saved plan/state path, when present.

When a completed portion or the full frontend task requires confirmed backend changes for integration, offer to prepare [dk-backend-notes](../dk-backend-notes/SKILL.md). Create or update the note only with the user's approval. Distinguish frontend completion from completed integration while backend work is pending. Make the offer in a progress or closing report without blocking unrelated ready work in an assigned whole plan.

For a substantial completed stage, propose one independent review and wait for permission. Do not invoke it automatically. End after the assigned portion; if the user assigned the whole plan, continue through its ready tasks until that scope is complete or blocked.

Do not commit, create a PR, merge, move, or remove working materials. `tmp/` does not authorize cleanup.
