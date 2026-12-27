# JavaScript / TypeScript Compatibility Checklist

Use only rows relevant to the installed stack and proposed update. Discover versions, constraints, and commands afresh; these are coupling checks, not a recommended dependency list.

## Toolchain and dependency graph

| Area | Check together | Project-specific evidence |
| --- | --- | --- |
| Runtime and install | Node/runtime, package manager, engines, lockfile format, CI image, native modules | Runtime files, `packageManager`, `engines`, CI/container config, install hooks, target-platform binary support |
| Framework | Framework runtime, template/compiler packages, renderer, router, framework modules/plugins | Upstream support/peer ranges; compiler/runtime matching requirements where applicable; installed graph |
| Bundling | Framework integration, bundler, loaders/plugins, dev server, minifier | Peer/engine ranges, config schema, plugin APIs, HMR, production output |
| Transpilation/types | TypeScript, Babel, presets/plugins, framework type tooling, type packages | Script and template parser support, module resolution, `tsconfig`, project/browser targets |
| Styles | Sass implementation, Sass/CSS loaders, PostCSS, plugins, utility CSS, UI framework | Supported implementation/loader combinations, loader order, injected variables/mixins, changed CSS defaults |
| Lint/format | ESLint/Stylelint, parsers, configs/plugins, formatter, build-time integrations | Peer ranges, config format, CLI flags, editor/build/CI entry points |
| UI/browser libraries | Component wrappers, underlying library, directives, CSS/assets, browser APIs | Import paths, public methods/events, styles, initialization/cleanup, supported browsers |
| Requests/auth/state | Framework adapters, fetch/Axios, auth modules, persistence, stores | Headers/cookies, refresh/retry/redirect semantics, cache/state lifetimes, serialization |

Use the existing manager's metadata and dependency-tree/why/explain facilities to inspect candidate constraints and actual consumers. Confirm syntax with its help/docs. An `outdated` command may distinguish installed, wanted, and latest versions and return a nonzero status simply because updates exist.

### Resolution is not compatibility

- Peer ranges must hold for the actual resolved versions, including workspace consumers. Hoisting/deduplication can change which instance a plugin sees.
- Check package exports, deep imports, CommonJS/ESM compatibility, CSS entry points, and required runtime globals. A package that installs may still fail at import or only in production.
- New dev dependencies can affect deployed output, and runtime engine increases may arrive through transitives. Inspect meaningful graph changes, not just `dependencies`.
- Lockfile-only changes can change behavior. Validate them as dependency updates, including relevant transitives and fresh installation.
- Preserve registry/workspace/git/file sources and integrity metadata through the package manager. Explain a source change rather than accepting it as routine lockfile churn.
- Check whether `patch-package`, package-manager patches, overrides, or resolutions still apply to the candidate. A patch applying cleanly does not prove its behavior is still needed or correct.

## Framework and legacy boundaries

- For Vue/Nuxt and similar frameworks, derive supported runtime/compiler/module combinations from that release's metadata and official docs; do not assume packages with similar names or release numbers can be upgraded independently.
- Keep major framework, rendering-mode, Options/Composition API, and JavaScript/TypeScript migrations separate from ordinary package maintenance unless requested.
- For Nuxt or another meta-framework, check managed toolchain dependencies before adding direct pins or overrides. Preserve configured auto-imports, generated types, routing, and the actual SPA/SSR mode.
- Old Babel and template compilers may support different syntax. Check both parsers as well as browser targets; success in the local Node runtime is insufficient.
- Static HTML/BEM, jQuery, and framework components may share selectors, public globals, cookies, or events. A browser-library update must preserve those external contracts, not only component compilation.
- Treat Sass/PostCSS warnings as migration signals to investigate. Preserve intentional implementation selection, loader order, automatic imports, and portal/global styles until their replacements are verified.

## Choose behavior checks from changed integrations

| Updated integration | Useful smoke checks |
| --- | --- |
| Framework/build/dev server | Initial route and reload, route navigation, dynamic imports, HMR, production preview, SSR/hydration if enabled |
| Auth/API/state | Sign-in, protected route/reload, expiry/refresh, failure handling, sign-out, required headers/cookies |
| Forms/validation | Valid submit, client/server errors, duplicate-submit prevention, masks and dependent fields |
| Uploads | Progress, failed upload/retry, removal during upload, submitted file representation |
| Modals/selects/tooltips/sliders | Open/close, keyboard/focus, touch/mobile behavior, repeated mount/unmount, visible styling |
| Catalog/filter/pagination | Initial HTML, URL/history and back navigation, rapid changes, pagination, empty/error states |
| Styles/assets/icons | Representative components at relevant breakpoints, fonts/icons, global and teleported content |

Select scenarios from actual callers; do not require every row for a formatting-only dependency. Prefer text/accessibility snapshots for behavior and screenshots only for visual checks. Use test/staging data for state-changing flows; do not mutate production data or trigger real transactions without explicit authorization.
