# UI Prototype

If the question is about logic/state rather than appearance, use [LOGIC.md](LOGIC.md).

## State the question and pick N

Distinguish two purposes:

- **Explore a design:** generate several radically different UI variations. Default to **3 variants**. More than 5 stops being radically different and starts being noise, so cap there.
- **Check an already chosen solution:** one variant is enough. Do not invent a redesign when the constraint is to preserve the existing appearance or verify a specific behavior.

Write the question and scope visibly in the prototype. With several variants, make them switchable in one view; the user can pick one or combine useful parts.

## Choose the location

A UI prototype is much easier to judge when it's **butting up against the rest of the app**: real header, real sidebar, real data, real density. A throwaway route on its own is a vacuum: every variant looks fine in isolation.

By default, build the standalone experiment under `.scratch/<topic>/prototype/`, using relevant surrounding context or representative non-sensitive data. State what is approximated.

If realistic evaluation needs the actual page, explain the required integration and ask for separate permission before changing project files. Once authorized:

- Prefer the existing page over an unrelated empty route.
- Render variants on the same route, gated by a development-only `?variant=` mechanism.
- Keep existing data fetching, params, and auth; only the agreed rendering swaps.
- For a new section or card, use its natural host page when possible.
- Only create a throwaway route if there is genuinely no existing home, using the project's routing convention and an obviously temporary name.
- Supporting notes and the verdict remain in `.scratch/`. The explicitly approved integration files are the exception, not permission for unrelated project changes.

Do not install dependencies, add project scripts, or wire variants to real mutations without the necessary authorization.

## Generate variants

Hold each variant to:

- The page's purpose and the data it has access to.
- The project's component library / styling system.
- A clear component or variant name.

When exploring alternatives, variants must be **structurally different**: different layout, different information hierarchy, different primary affordance, not just different colours. Three slightly-tweaked card grids isn't a UI prototype, it's wallpaper.

When checking one agreed design, preserve it rather than applying the structural-difference rule.

## Wire the switcher when N > 1

Create one switcher for the prototype, not a new general-purpose UI framework. Use a URL variant key when practical so the choice is shareable and reload-stable.

A small fixed-position bar at the bottom-centre of the screen has three pieces:

- **Left arrow**: cycles to the previous variant, wrapping around.
- **Variant label**: shows the current variant key and its name.
- **Right arrow**: cycles forward, wrapping around.

Keyboard: `←` and `→` arrow keys also cycle. Don't intercept arrow keys when an `<input>`, `<textarea>`, or `[contenteditable]` is focused.

Keep the switcher visually distinct from the page. For an authorized app integration, gate prototype variants and controls out of production, not just the switcher bar. Keep the integration read-only or use approved stubs.

## Hand it over

Surface the file or URL and the variant keys. The user can flip through them and choose; "the header from B with the sidebar from C" is a valid result, not a requirement to keep a whole variant unchanged.

For a preservation check, compare the chosen view against the reference and report differences instead of calling compilation proof of visual equivalence.

## Capture the answer

Record which variant or combination was selected and why, the limits of the experiment, and its location in the existing discussion or plan.

Preserve the standalone prototype under `.scratch/`. If project integration was authorized, report the files still modified and ask about follow-up when needed. Do not automatically promote the winner, delete alternatives or routes, commit to a throwaway branch, or remove the switcher as an unsupervised cleanup.

Prototype code was written under prototype constraints. Product implementation requires a separate assignment and the normal implementation checks.

Source and personal changes: [SOURCES.md](../dk-ask/SOURCES.md#dk-prototype).
