# Using shadcn Docs as a benchmark

Use the official [Radix UI Accordion Docs](https://ui.shadcn.com/docs/components/radix/accordion) as the first reference. The live page renders **Radix Nova**. The pinned [upstream fixture](https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/examples/radix/accordion-demo.tsx) defines the labels, copy, and starting state. Tessellate uses the same component implementation across recipes. Storybook maps its existing Accordion slots to the **Radix Nova** appearance in shadcn/default; the shipped component and other recipes keep their existing styles. Rendering without errors is not evidence of parity.

## Accordion pilot

- [x] One canonical story uses the existing Tessellate Accordion in all three recipes, with the upstream sections and Shipping initially open.
- [x] The Storybook code and MCP example use the same fixture data as the preview. The import uses Tessellate’s package path.
- [x] The responsive preview starts from the official 300px frame, 40px padding, and 384px content cap. It grows when copy wraps.
- [x] Arrow Down, Home, End, Enter, and Space work in shadcn, DaisyUI Dark, and custom at desktop and phone widths.
- [x] Default shadcn preview loads the exact Geist Latin variable font used by the reference, locally. Source: [published font binary](https://ui.shadcn.com/_next/static/immutable/media/605ce01b664af129-s.p.0zr6hhvz-h9nw.woff2), SHA-256 `9b6f5ff45b278c744b5f379a2c4ecbaf858a842b8eaf82ac8d21b699ca16c608`; [original SIL Open Font License](../public/fonts/geist-OFL.txt) is included. DaisyUI, custom, and explicit app themes keep their existing typefaces.
- [x] Match the settled desktop example at a 1363px viewport and device scale 1. We replayed the public Radix Docs HTML with its published CSS and the same Geist bytes (scripts removed), and rendered both sides in the same Chromium. The first section was open and nothing was focused. The **385 × 178** component crop had **0 differing pixels**; the surrounding website/Storybook chrome is not part of the crop. Both PNGs had SHA-256 `a2cb34a9e6ef3e3ce66ff719765c1e66dcdfbadff74e112134745509ac9b9939`. The separate 639 × 300 frame crop differed on 363 of 191,700 pixels, all within 5px of an edge, because Storybook retains its own preview chrome.
- [x] The measured inner frame is 638 × 300 with 40px padding. Within it, the accordion is 384 × 178; the trigger is 42px tall with 10px vertical padding, a 1px transparent border and 10px corners. Open content is 50px tall. This is the normal New York component under the Nova preview styling, not a reference-only component.
- [ ] Extend pixel comparison to focus, hover, other open states, narrow layouts, and other components. DaisyUI and custom are checked for shared behavior, not Nova colors or geometry.

## Per-component checklist

1. Link the exact upstream Docs variant and pin the main fixture. Use upstream examples for common states and put Tessellate-only patterns below them.
2. Compare equivalent content, dimensions, default state, focus, keyboard behavior, and accessibility. Adapt imports and documented APIs, not expected behavior.
3. Use one fixture across recipes and share authored example code between Storybook and MCP.
4. Compare shadcn/default against the official preview at equivalent widths and settled interactive states. Report color, font, geometry, and interaction differences.
5. Check the same keyboard and accessibility behavior with DaisyUI and custom without demanding the same colors or tokens.

### Repeat the browser checks

```sh
npm ci --ignore-scripts
npm exec -- playwright install --only-shell chromium
npm run build-site
npm run test:storybook
```

Package CI runs the same suite after building the deployable Storybook site,
installing Chromium's system dependencies on the runner. The gate currently
checks Accordion only: four stories in shadcn default, DaisyUI Dark, custom
default, and shadcn with the Forestask app theme. It waits for Storybook's
interaction verdict and checks the rendered Accordion with axe's WCAG 2.0/2.1
A/AA rules. A negative control confirms the gate rejects an unnamed button.
This is not full-site, mobile, cross-browser, or screen-reader testing.

## Combobox: Base UI Nova

- Reference: [official Base UI example](https://ui.shadcn.com/docs/components/base/combobox)
  and [pinned source](https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/registry/bases/base/ui/combobox.tsx).
  The flat `Combobox` export takes options, emits the selected value, and leaves
  focus, keyboard navigation, filtering and popup state to Base UI. Controlled
  value is caller-owned; the raw Base UI parts remain available for custom
  compositions. The named trigger is a button, and the no-results status stays
  in the accessibility tree instead of exposing an empty listbox.
- Closed, unfocused default at 1363px, device scale 1: both fields measured
  **236.203125 × 32 CSS px**, 10px corners, and the same Geist placeholder, icon,
  and neutral border tones. Local Chromium replayed the official Docs HTML and
  CSS (scripts removed) using the bundled Geist Latin bytes. When both crops
  were aligned at the same integer coordinates without resizing, **3 of
  7,584 pixels differed**, all on the top-left or top-right corner edges.
  This is not an open-popup or focus-state pixel comparison.
- DaisyUI Light, Dark, and Corporate use their own field size, radii, and
  palette; custom uses the app's tokens. The built Storybook tests cover keyboard
  open/selection/Escape, focus return, clear/change actions, disabled options,
  edited Controls with Interactions replay, and axe on both the input and open
  popup. No all-theme or non-Chromium visual claim.
- The documented example is shared by the default story, the Docs panel and
  the MCP response. For app layouts that scope tokens, set `portalContainer`
  to a themed root.

## Typography: scoped Typeset

- Reference: [shadcn/typeset](https://ui.shadcn.com/docs/typeset), pinned
  source commit `b19754fa65a9b47d361d1c4c3d4167505fdaf41c`, stylesheet
  blob `5c44d3352362e846f59e60427563fdc241d2c3d7`. The opt-in stylesheet
  retains the upstream reading rhythm and scope guards; the React wrapper
  is the API adapter, not a Markdown renderer or a heading factory.
- Default and Compact stories share semantic markup. DaisyUI uses its
  active theme’s base ink, code surface and shape; custom apps own font,
  measure and token overrides. No existing imports or global prose rules
  change. A plain document outside the wrapper should remain unstyled by
  this recipe.
- The parity test compares the same article, container, font and palette
  against the pinned stylesheet when `TESSELLATE_TYPESET_REFERENCE` names
  a local unmodified copy. It does not claim the mutable builder preview,
  every HTML element, or each custom preset matches.
