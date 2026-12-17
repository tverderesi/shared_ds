# shadcn/ui coverage

Tessellate tracks the 66 entries in the [official component index](https://ui.shadcn.com/docs/components), observed December 14, 2026. This excludes the separate AI Elements section, marketplace registries, and app-specific blocks. The [coverage manifest](./shadcn-coverage.json) distinguishes intentional composition recipes (Data Table, Date Picker, Typography) from components. A related Tessellate component is not a claim of upstream API coverage.

A row moves to **available** only after its subpath builds and imports, and its usage is documented in Storybook and MCP. Most available components are adapted from the pinned official new-york-v4 registry recorded in the manifest. Combobox uses the pinned Base UI reference linked on its own row. Tessellate keeps the upstream MIT notice with the distributed package. Relative ESM imports and targeted Radix modules replace upstream registry aliases. Slider also forwards its accessible name to a single thumb and lets consumers label each thumb in a range. Progress keeps the bar and assistive reported values in sync for numeric, custom-range and unknown progress. Shadcn menus and overlays suppress their transition animations for people who prefer reduced motion. No existing Tessellate exports are replaced.

Follow the [component recipe](./component-recipe.md) when adding an entry. Availability here is not evidence of visual parity.

## Use an upstream-style component

```tsx
import { StyledButton as Button } from "@tverderesi/tessellate/button";

export function Save() {
  return <Button type="button" intent="outline" size="sm">Save</Button>;
}
```

The styled exports shown in the component docs ship Tailwind v4 class names, not prebuilt global CSS. In your app's Tailwind input stylesheet, import the semantic-token bridge and point Tailwind at the installed components relative to that stylesheet (adjust the relative path for your project):

```css
@import "tailwindcss";
@import "@tverderesi/tessellate/styles/shadcn-upstream.css";
@source "../node_modules/@tverderesi/tessellate/dist/shadcn";
```

Supply the semantic variables in your app theme, such as `--primary`, `--primary-foreground`, `--background`, `--foreground`, `--border`, and `--ring`; the bridge never sets their values or imports a preflight. You can use the normal shadcn token definitions, or map your own palette/theme. The previous Tessellate CSS presets and paths are unchanged. A visual proof in Storybook can switch between shadcn, DaisyUI, and an example custom theme without installing another app’s theme.

Existing app-owned layout, data, translations, services, provider wiring, and theme choices do not move into this package. Integration checks render fictional standalone stories; no application is upgraded by this package PR.

Typography is a scoped stylesheet recipe based on the pinned shadcn Typeset
source, not a Tailwind utility component. Import
`@tverderesi/tessellate/styles/typography.css` and wrap native prose elements
with `Typography` from `@tverderesi/tessellate/typography`. No global prose
rules or additional dependency are installed.
