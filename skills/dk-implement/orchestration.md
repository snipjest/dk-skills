# Orchestration mode

Read this file only when the user has selected delegated execution. It does not authorize launching workers by itself; use the approved scope and concurrency.

## Prepare bounded tasks

Use the approved plan and actual dependency state. Do not automatically create branches, worktrees, a research agent, a merger agent, or per-task reviewers.

Before launching work, agree:

- which tasks the coordinator may execute;
- sequential or parallel execution and the useful worker count;
- where workers can safely make changes;
- any separate permission needed for isolation or review.

Explain the trade-off: a fresh context costs tokens; a new worker is useful when it receives a bounded task rather than repeatedly reconstructing the project. Batch mechanically similar small changes where this preserves an independently verifiable outcome.

Parallelize only tasks whose dependencies and changed files or other mutable state allow it. Dependency readiness alone does not prevent conflicts. If the chosen workspace cannot safely support the proposed concurrency, revise the method with the user.

## Worker brief

Give each worker:

- its task, outcome, and acceptance criteria;
- relevant interfaces and required outputs of completed dependencies;
- global constraints, allowed paths, and existing user changes to preserve;
- the relevant specification and code references;
- the agreed checks;
- its executor-only role and the limits on delegation, review, and Git.

A fresh subagent needs its task, the interfaces it touches, and the global constraints. Do not make it read the whole plan by default. It still needs targeted inspection of actual code and the shared workflow rules.

Avoid separate permanent brief files unless the task needs them; use the dispatch message and existing plan as the record.

## Coordinate and verify

Launch only the agreed workers. Workers do not spawn more workers or reviewers unless separately authorized. Do not inspect or edit the same mutable area concurrently with an active worker.

Ask a worker to report changed files, checks and evidence, unresolved concerns, and blockers. An honest blocker is not a reason to run the same assignment through new workers without diagnosis.

Check the returned work and relevant acceptance criteria. These coordinator checks replace blind trust in the report; they are not an automatic independent-review stage. Reuse valid evidence and rerun checks when integration or later edits invalidate it.

Update task state in the single plan. Pass new interface facts to tasks that depend on them, without copying unrelated conversation history.

When blocked, distinguish missing context, an implementation defect, and a material plan decision. Supply bounded missing facts; take material changes back to the user. If fixes repeat without progress, stop with the evidence and alternatives.

## Finish

Verify the integrated assigned result, report open concerns, and stop. Recommend independent review for a substantial stage, but do not launch it without permission. Do not create commits, integrate branches, close external issues, or clean up worktrees.

This is a personal coordination adaptation, not the full original workflow of either author. See [SOURCES.md](../dk-ask/SOURCES.md#dk-implement).
