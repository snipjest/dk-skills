---
name: dk-git-commits
description: Group uncommitted changes into logical commits, stage selected changes, or create commits. Use for every commit request, including a single commit ("cmt", "коммит", "закоммить"), and for requests to review or split intermediate changes into commit groups.
---

# Logical commits

1. Read the applicable repository instructions. Inspect `git status --short`, the staged and unstaged diffs, and relevant untracked files. Respect any scope the user set, including staged-only requests.
2. Group changes by intent. Keep dependent changes together and split unrelated hunks when needed. For a request to review or propose groups, report the groups without staging or committing. For an explicit commit request with clear scope, proceed directly. If ownership or grouping materially affects what goes into a commit and cannot be inferred, ask a focused question about those changes.
3. Run the smallest relevant checks when appropriate. Before staging, compare the existing index with the selected group.
   - If the index is empty or contains only changes from the group, stage the remaining files or hunks. When several in-scope groups are ready and already staged changes form a complete group, commit that group first. Before a normal commit, verify that `git diff --cached` contains exactly the selected group.
   - If preserving staged changes outside the group, and the group consists entirely of whole paths tracked in `HEAD` with no staged edits on those paths, inspect `git diff HEAD -- <paths>` and commit only those paths with `git commit --only -m <message> -- <paths>`. This commits the working-tree version of each named path. Confirm after the commit that the previously staged changes outside the group are still staged.
   - If neither route can commit the group while preserving out-of-scope staged changes, leave the index intact and ask how the user wants to handle those changes.
4. Derive the message from the verified diff, then commit. Verify that the new commit contains the intended changes. Repeat for the remaining groups in scope.
5. Report commit hashes and subjects, check results, and remaining changes with the reason they were left out.

## Commit messages

Use the Orca format by default. Follow explicit user or repository requirements when they specify a different format. Commit history alone does not override the default.

- Use Conventional Commits with an optional scope, as in `feat(cart): добавить оплату частями` or `fix: исправить расчёт доставки`.
- Write the subject and body in Russian. Start the description with an infinitive and omit the final period.
- Add a body after a blank line when it explains the reason or consequences of the change. Describe the change itself.

## Remote synchronization

A local commit uses local state. Check the upstream only when the user requests synchronization or repository instructions require it. When an upstream exists, fetch and use `git rev-list --left-right --count HEAD...@{upstream}` to check ahead and behind counts. Apply a fast-forward only when the request authorizes integrating incoming changes and the integration is compatible with local work. For a diverged branch without a specified strategy, ask whether to merge or rebase. If incoming changes conflict with local work, ask how to proceed and preserve the worktree and index.

## Safeguards

- Stage only files and hunks with a clear role in the requested change. Leave credentials, local artifacts, and unrelated work out of the commit. If the intended diff appears to contain credentials or includes unexplained changes, clarify before committing it.
- Preserve local work and existing history. Destructive commands, history rewrites, and forced pushes require an explicit request.
