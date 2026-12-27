---
name: dk-research
description: Investigate a question against high-trust primary sources with a background agent and capture the findings in the project's .scratch directory. Use when the user requests research, documentation or API facts gathered, or background reading.
---

# Research

Read [the shared workflow](../dk-ask/shared/workflow.md) first.

Spin up a **background agent** to do the research, so you keep working while it reads. Start it with a fresh context window.

Its job:

1. Investigate the question against **primary sources** (official docs, source code, specs, first-party APIs), not a secondary write-up of them. Follow every claim back to the source that owns it.
2. Write the findings to a single Markdown file, citing each claim's source.
3. Save it to the authorized `.scratch/<topic>/research.md` at the project root. Preserve existing material; do not overwrite a different investigation.

The user's request to use this skill authorizes its background researcher; do not ask for that same permission again. Keep its brief bounded to the research question and relevant constraints, not the entire project. Distinguish confirmed facts, inferences, and unanswered questions.

While it works, continue only independent activity already authorized by the user. Follow the harness's background completion mechanism rather than polling. If the worker is read-only, have it return the sourced findings and save the Markdown yourself. If background execution is unavailable, state that and ask before substituting a different method.

Report the file when the research actually finishes. Research does not authorize implementation, a specification, a plan, or nested delegation.

Source wording and personal changes: [SOURCES.md](../dk-ask/SOURCES.md#dk-research).
