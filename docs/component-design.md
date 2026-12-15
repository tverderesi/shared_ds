# Component design

Tessellate is for someone who doesn't want to rebuild the same UI in every app.
Sharing isn't a win if each consumer still writes every wrapper, state handler,
and styling decision for the same interaction.

## Ownership

- **Tessellate** owns shared UI composition and local UI state: open/closed
  state, active tabs, focus, layout of a control, and the props that connect it
  to an app. Use upstream primitives for behavior whenever they already cover
  it; use controlled props where an app needs to coordinate the UI.
- **The app** owns its feature logic, durable data, routes, layouts, translated
  labels, artwork, and theme values. A menu can own whether it is open, but not
  whether deleting its selected item is allowed.
- This is shared UI outside the feature layers. It takes data and callbacks
  supplied by the app; it doesn't import app Context, services, or entities.

## Review checklist

1. Start with the consumer's common case. Prefer a list of items or a simple
   value/options API when otherwise every app repeats the same nesting.
2. Reuse a foundation: native controls, Radix, or Base UI. Keep keyboard
   interaction, focus, accessibility state, and open/close behavior with that
   foundation unless there is a documented need it doesn't cover.
3. Keep one interaction contract and semantic variants across the shadcn,
   DaisyUI, and custom recipes. Preserve existing consumer imports as adapters
   when changing a public API; don't replace a working theme or app overnight.
4. Make Storybook prove the contract: useful controls, mobile examples,
   disabled/error states, keyboard and focus tests, and theme switches. MCP
   should describe the same happy-path API. Don't mark a component complete
   when it merely renders once.
5. Keep lower-level parts as an escape hatch, not the first example.

## References

- [shadcn/ui](https://ui.shadcn.com/docs/components) defines a useful component
  and variant vocabulary. Keep that vocabulary where it already fits.
- [DaisyUI buttons](https://daisyui.com/components/button/) and
  [themes](https://daisyui.com/docs/themes/) guide recipe mappings. Follow the
  active theme's semantic colors and field scale; don't copy an app's palette
  into the package or introduce a dependency just to paint a control.
- [Headless UI's radio group](https://headlessui.com/react/radio-group) is a
  reference for separating labelled selection, checked/focus state, and styling.
  Borrow the design idea, not another runtime by default.
- [Panelo UI](https://www.paneloui.com/) is a reference for composing dense,
  desktop-ready inspectors, sidebars, and toolbars. Reuse patterns without
  shipping app-specific screens or copying paid templates.
