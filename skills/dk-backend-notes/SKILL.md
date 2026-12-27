---
name: dk-backend-notes
description: Write or update a short backend implementation handoff in .scratch/.
disable-model-invocation: true
---

# Backend notes

## Establish the task and file

1. Read the applicable project instructions. Identify the task from the conversation or the referenced issue or brief. When a tracker task is relevant, follow the project's issue tracker instructions (`docs/agents/issue-tracker.md` when present) to read it. Inspect the relevant frontend diff, commit, or current implementation. Check the available backend code, API contract, and analogous integrations for confirmed details.
2. Save the note in the matching task directory under `.scratch/`. Reuse an existing directory and its name; continuing on another day does not create a new directory. If none exists, create `.scratch/YYYY-MM-DD-<task-slug>/`. A local plan or spec is not required. Include a link or path to the related tracker task in the note when available. An explicit user path wins. If several tasks fit, ask which one using the current harness's interactive question tool.
3. Give each new note the filename `backend-notes-<topic-slug>.md`, where the slug is short, filesystem-safe, and specific to the backend work. Use a more specific slug if the proposed name belongs to another topic. Update an existing topic-specific note in place. If updating a matching untracked `backend-notes.md`, give it a topic-specific filename and preserve its contents and any additions.
4. Prepare the local ignore below. Before writing in Git, verify the chosen note with `git check-ignore`. If it is tracked or not ignored, report the condition instead of changing existing rules or the index. Outside Git, skip Git checks and do not initialize a repository or ask about branches.

## Local storage

The project root is the current Git working-tree root, or the current
working directory outside Git. Create local ignore rules only when absent;
never edit the project's root `.gitignore` for this note.

```bash
ROOT=$(git rev-parse --show-toplevel 2>/dev/null || pwd -P)
mkdir -p "$ROOT/.scratch"
if [ ! -e "$ROOT/.scratch/.gitignore" ] && [ ! -L "$ROOT/.scratch/.gitignore" ]; then
    (umask 077; set -C; printf '*\n' > "$ROOT/.scratch/.gitignore") 2>/dev/null \
        || test -f "$ROOT/.scratch/.gitignore" || exit 1
fi
```

Preserve existing ignore rules, tracked state and colleague additions.
Do not stage, commit, migrate old documents, or delete the task directory.

## Write the handoff

Write a concise, self-contained task for the recipient's coding agent in the user's language. Give the developer enough context to review it quickly. Use the project's handoff format when available and keep the content to verified facts, implementation instructions, and integration checks. Otherwise, use a short title and these sections:

- **Готово на фронте**. Name the feature and cite the relevant frontend files or commit. Identify the integration points the recipient will use: existing route or template, form fields, payload types and shapes, expected responses, or mocks and adapters. Include only details relevant to the handoff.
- **Нужно от бэка**. Write numbered implementation instructions. When the contract or backend code is known, identify the exact endpoint, handler or data model and specify the changed fields, inputs, outputs, or error behavior. Use a compact real payload example when it helps. Otherwise, state the behavior the frontend needs and its verified inputs or output expectations. Leave backend internals and unverified contract details for the recipient to establish in their codebase.
- **Как проверить**. End the handoff with short integration checks that specify an input or action and its expected result. If the current code only covers the frontend part, describe the check to run after integration.

Cite frontend files with repository-root paths in backticks, adding the relevant component or function name when useful (for example, `src/vue/app.js` and `initAxios()`). Name the repository only when the recipient needs it to locate the file. Use a permalink to a published commit when a clickable source reference is useful and the recipient has access. Include the API contract the backend needs in the note itself.

Verify every stated route, field, and behavior against the available sources. Keep the note focused on completed frontend work and actionable backend work. Re-read an existing note before updating it and preserve the user's or colleague's additions. Limit changes to the note and its create-only local ignore rule, then return a clickable local file link.
