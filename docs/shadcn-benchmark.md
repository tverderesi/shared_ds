# Using shadcn Docs as a benchmark

Use the official [Radix UI Accordion Docs](https://ui.shadcn.com/docs/components/radix/accordion) as the first reference. The live page renders **Radix Nova**. The pinned [upstream fixture](https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/examples/radix/accordion-demo.tsx) defines the labels, copy, and starting state. Tessellate currently adapts the **New York v4** component. Rendering without errors is not evidence those styles match.

## Accordion pilot

- [x] One canonical story uses the existing Tessellate Accordion in all three recipes, with the upstream sections and Shipping initially open.
- [x] The Storybook code and MCP example use the same fixture data as the preview. The import uses Tessellate’s package path.
- [x] The responsive preview starts from the official 300px frame, 40px padding, and 384px content cap. It grows when copy wraps.
- [x] Arrow Down, Home, End, Enter, and Space work in shadcn, DaisyUI Dark, and custom at desktop and phone widths.
- [ ] Match Nova styling in shadcn/default. Desktop Nova trigger measured 42px high with 10px vertical padding, a 1px transparent border, 10px corners, and Geist. Tessellate’s New York trigger measured 52px high with 16px vertical padding, no border, 8px corners, and system-ui.
- [ ] Compare screenshots against a versioned Nova theme, font, and frame. DaisyUI and custom should behave the same but need not look like Nova.

## Per-component checklist

1. Link the exact upstream Docs variant and pin the main fixture. Use upstream examples for common states and put Tessellate-only patterns below them.
2. Compare equivalent content, dimensions, default state, focus, keyboard behavior, and accessibility. Adapt imports and documented APIs, not expected behavior.
3. Use one fixture across recipes and share authored example code between Storybook and MCP.
4. Compare shadcn/default against the official preview at equivalent widths and settled interactive states. Report color, font, geometry, and interaction differences.
5. Check the same keyboard and accessibility behavior with DaisyUI and custom without demanding the same colors or tokens.
