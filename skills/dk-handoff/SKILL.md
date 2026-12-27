---
name: dk-handoff
description: Prepare a portable continuation document when the user asks to hand work to a new session, tool, directory, or person.
disable-model-invocation: true
---

# Handoff

Read [the shared workflow](../dk-ask/shared/workflow.md) first.

Write a handoff document summarising the current conversation so a fresh agent can continue the work. Save to the authorized `.scratch/<topic>/handoff.md` at the project root, not the OS temporary directory.

Start the document with the date and time you wrote it, and tell the next agent that every claim was true then but may have moved on: check any state before acting on it.

First update the canonical discussion, map, or plan when it contains state that needs saving. The handoff is an entry point, not a second version of those records.

Do not duplicate content already captured in other artifacts (specs, plans, ADRs, issues, commits, diffs). Reference them by path or URL instead.

Include:

- the work's goal and the next session's specific assignment;
- the canonical artifact paths and only context not already recorded there;
- unresolved decisions, unavailable checks, and permissions still needed;
- a **suggested skills** section naming the relevant `dk-` skills;
- a short ready-to-use starting prompt referring to those paths.

Redact any sensitive information, such as API keys, passwords, or personally identifiable information.

If the user passed arguments, treat them as a description of what the next session will focus on and tailor the doc accordingly.

Report the path and starting prompt. Do not create a new session, move directories, clear or compact the context, spawn an executor, or perform Git operations. This is a requested transfer aid, not a mandatory artifact after every stage.

Source wording and personal changes: [SOURCES.md](../dk-ask/SOURCES.md#dk-handoff).
