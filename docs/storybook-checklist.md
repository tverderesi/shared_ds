# Storybook verification checklist

Run the checks against the production site build served at `/storybook/`, not only the Storybook development server.

## Verified in Chromium

- [x] All 58 Docs routes rendered, including 56 component pages with previews, Overview, and Component reference.
- [x] All 75 story routes mounted without a Storybook error banner, page error, or missing asset.
- [x] The 56 primary component code panels match the same examples served by MCP. The snippets compile against the package's exported TypeScript declarations.
- [x] Portal content opens with readable contrast and the preview font at phone width in shadcn, DaisyUI Dark, and custom. Checked Alert Dialog, Context Menu, Dialog, Drawer, Dropdown Menu, Hover Card, Popover, Select, Sheet, and Tooltip.
- [x] Accordion's “Project details” has no native gray fill or raised border. Keyboard focus remains visible, and Enter and Space toggle it.

This checks rendering and interaction, not visual equivalence. See the [shadcn benchmark checklist](./shadcn-benchmark.md) for the separate parity work.

## Not covered by this sweep

- [ ] Repeat the rendered checks in Firefox and Safari.
- [ ] Run full interaction and screen-reader checks for every story.
- [ ] Check every DaisyUI and app theme visually. The recipe and Forestask checks are representative, not exhaustive.
- [ ] Implement the 12 planned upstream entries in the [coverage checklist](./shadcn-coverage.md). These do not have shipped Docs pages.
