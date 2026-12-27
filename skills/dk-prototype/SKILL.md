---
name: dk-prototype
description: Build an explicitly agreed throwaway prototype to answer a logic, state-model, integration, or UI design question. Do not treat analysis or prototype approval as permission to change product code.
---

# Prototype

Read [the shared workflow](../dk-ask/shared/workflow.md) first.

A prototype is **throwaway code that answers a question**. The question decides the shape.

## Pick a branch

Identify which question is being answered, using the user's prompt, the surrounding code, or a necessary interactive question:

- **"Does this logic / state model feel right?"** → read [LOGIC.md](LOGIC.md).
- **"What should this look like?"** or **"Does this chosen UI solution work?"** → read [UI.md](UI.md).

The two branches produce very different artifacts, so getting this wrong wastes the whole prototype. Confirm the material question before building; do not guess an unresolved design decision because the user is unavailable.

If the question is specifically about framework or application integration, propose a suitable runnable shape and explain why a standalone demo cannot settle it. Obtain permission for the required project changes before making them.

## Rules that apply to both

1. **Throwaway from day one, and clearly marked as such.** Keep standalone prototypes and supporting material in `.scratch/<topic>/prototype/`. State the question and the prototype's limitations visibly.
2. **Trivial to run.** A logic demo is a single HTML file the user double-clicks. For another shape, use the simplest existing way to run it and give the exact command or URL. Do not install dependencies or edit project scripts automatically.
3. **No persistence by default.** State lives in memory. Persistence is the thing the prototype is _checking_, not something it should depend on. If the question explicitly involves persistence, use an authorized scratch store, not production data.
4. **Skip the polish.** No required tests or production abstractions. Keep the error handling needed to make the experiment runnable, without bypassing security or data protection. The point is to learn something fast.
5. **Surface the state.** After every action (logic) or on every variant switch (UI), print or render the full relevant state so the user can see what changed.
6. **Capture it when done.** Record the answer, its limits, and the prototype path in the existing discussion or plan. Preserve the prototype under `.scratch/` as a primary source. Do not fold the result into production, create a branch, commit it, or delete variants automatically.

An agreed prototype is permission for the experiment, not full implementation. Integrating a prototype with an existing page requires separate agreement on the project files and runtime behavior that will change. Keeping the chosen result in the product is a subsequent implementation assignment.

Source wording and personal changes: [SOURCES.md](../dk-ask/SOURCES.md#dk-prototype).
