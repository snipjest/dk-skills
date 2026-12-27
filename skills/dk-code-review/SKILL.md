---
name: dk-code-review
description: Review changes against project standards and agreed requirements when the user requests or explicitly authorizes review. Also use to evaluate received review feedback before authorized fixes.
---

# Code Review

Read [the shared workflow](../dk-ask/shared/workflow.md) first.

If the assignment is to evaluate or fix received review feedback, read [feedback.md](feedback.md). Otherwise use the two-axis review below.

Two-axis review:

- **Standards**: does the code conform to this repo's documented coding standards?
- **Spec**: does the code faithfully implement the originating request or specification?

A change can pass one axis and fail the other. Reporting them separately stops one axis from masking the other.

Both axes belong in the assessment; they do not require two agents. Review in the current agent unless an independent reviewer has been explicitly authorized. Label self-review versus independent review. Do not spawn further reviewers.

## 1. Pin the scope and fixed point

Use the fixed point the user supplied: a commit SHA, branch, tag, or merge-base. Confirm it resolves before reviewing. For an explicitly uncommitted-change review, `HEAD` can be proposed as the base; if the intended range is unclear, ask interactively.

For a repository-wide range, inspect:

- `git diff --merge-base <fixed-point>` for tracked changes;
- `git ls-files --others --exclude-standard` for untracked files;
- `git log <fixed-point>..HEAD --oneline` for commits.

Resolve and inspect user-provided references safely; do not interpolate untrusted text into shell syntax. Include staged and unstaged work in the stated scope. Distinguish unrelated existing work rather than silently treating it as this task's implementation.

Explicit file or artifact reviews do not require a Git range. Inspect paths the user actually supplied even if ignored: Git listings omit `.scratch/` artifacts. Do not report "no changes" merely because the requested files are ignored.

Confirm the actual review input is non-empty. If empty or unavailable, report that rather than dispatching a reviewer.

## 2. Identify requirements

Use, in order:

1. Requirements or a specification the user explicitly supplied.
2. The assigned plan and its linked specification or discussion record.
3. A clearly matching project specification, including `.scratch/`.
4. Relevant issue references, if the user supplied them and access is available.

Do not require an issue tracker or a setup skill. A direct request can be the requirements source for a small change. If no requirements source is available, ask; if the user confirms none exists, skip the Spec axis and report "no requirements available".

## 3. Identify standards

Read applicable project instructions and documented standards. When `CODING_STANDARDS.md` or `CONTRIBUTING.md` exists and applies to the scope, include it.

Use [the smell baseline](smell-baseline.md) as a secondary reference:

- **The repo overrides.** A documented repo standard always wins; where it endorses something the baseline would flag, suppress the smell.
- **Always a judgement call.** A baseline smell is a labelled heuristic, never a hard violation. Skip anything tooling already enforces.

## 4. Review the actual change

Inspect the diff and relevant surrounding code or callers. Do not infer correctness from the executor's summary.

For **Standards**, report:

- violations of documented rules, citing the source and rule;
- relevant baseline smells, labelled as possible smells with the affected code;
- distinguish a hard documented violation from a judgement call.

For **Spec**, report:

- missing or partial requirements;
- behavior that was not asked for;
- requirements that look implemented but are implemented incorrectly.

Cite the requirement and the relevant file or hunk for each finding. Distinguish confirmed defects from unverified risks; explain the observable consequence. Avoid speculative refactors unrelated to the requested outcome.

If an authorized reviewer receives a bounded task, include the range or explicit paths, relevant requirements, standards references, global constraints, and review limits. Do not force a second whole-project discovery pass.

## 5. Report and stop

Present separate `## Standards` and `## Spec` sections. Do not merge the axes into a single pass/fail verdict. Within each, identify actionable defects, judgement calls, and uncertainty.

End with findings per axis, the most serious issue within each axis, and checks performed or unavailable. If none were found, say so without claiming the absence of all bugs.

A review report does not authorize fixes. Do not edit code, create commits, open PRs, or start a fix/review loop unless the user requested those actions.

Source wording and personal changes: [SOURCES.md](../dk-ask/SOURCES.md#dk-code-review).
