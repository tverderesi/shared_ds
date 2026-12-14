# Component migration

The goal is one implementation per UI pattern and four apps consuming it. Keep
one publishable package with component subpaths. Split a package only if its
dependencies or release cycle genuinely need to be independent.

| Boundary | Owns |
| --- | --- |
| Shared primitive | Accessible interaction and neutral markup. Expose a component subpath. |
| Shared product composition | A component assembled from primitives for the same UI pattern in multiple apps. Expose it by UI purpose, not by product name. |
| Consumer | Screens, product-specific layout and composition, routes, entities, data adapters, hooks, stores, translations, assets, product rules, and theme. |

For each component, record its current importer, intended package export,
consumer replacement, and parity evidence. A component is migrated only once
the original consumer runs from the pinned shared artifact and the old
duplicate render code is gone. A route, provider, or data-binding wrapper
should not move wholesale merely because it contains JSX.

Keep these behavior boundaries during rollout:

- mgmt.app keeps the Burle Marx assets and its existing app-specific palette.
- HiWorld keeps its existing interface and semantic classes; Vite screens
  should preserve keyboard behavior and mobile layout.
- Forestask keeps its DaisyUI theme, original art, and reduced-motion behavior.
  Its current DaisyUI 4 adapter must not be treated as the DaisyUI 5 recipe.
- Drive Catalog targets the React renderer on the Tauri branch, not Tk widgets.
  Keep filesystem access, native events, and real catalogs out of the package.

Each slice must include package tests or a story, an exact consumer build, and
a check using the existing app entry point. Verify the actual packed artifact
rather than a sibling-worktree import. For keyboard interactions check focus
and Escape or tab behavior as applicable. For styles compare both before and
after under the consumer theme.
