# Shared Design System

React components with a simpler API than the primitives they build on. This
package owns accessible behavior, composition, and CSS variable contracts.
Each consumer owns its theme. No app palette, Tailwind plugin, or DaisyUI
dependency is bundled.

## Import just what you need

```tsx
import { Button } from '@tverderesi/shared-ds/button';
import '@tverderesi/shared-ds/styles/button.css';

<Button intent="secondary">Cancel</Button>
<Button type="submit">Save</Button>
```

Button defaults to native `type="button"` to avoid unintended form submits.
It forwards native button attributes and supports primary and secondary intents.

## Tooltip

```tsx
import { Tooltip, TooltipProvider } from '@tverderesi/shared-ds/tooltip';
import '@tverderesi/shared-ds/styles/tooltip.css';
import '@tverderesi/shared-ds/styles/shadcn.css'; // Or daisyui.css, or your own CSS.

<TooltipProvider>
  <Tooltip title="Project details" body="See the client and task checklist.">
    <a href="/project">Open project</a>
  </Tooltip>
</TooltipProvider>
```

Mount one provider near your app root. Pass a single focusable child that
forwards the Radix props and ref. The tooltip contains supplementary,
non-interactive text; important information also needs a touch-friendly
location. The trigger retains its native click or tap behavior.

## Choose a style

- **shadcn:** Import `styles/shadcn.css` for the compact, inverse tooltip. It reads
  the full-color `--primary`, `--primary-foreground`, and `--radius` variables.
- **DaisyUI:** Import `styles/daisyui.css` for the neutral, roomier recipe. It uses
  the active DaisyUI v5 theme's neutral and box-radius tokens. The theme does
  not control tooltip behavior or placement.
- **Custom:** Import only the components’ base CSS and assign their `--ds-*`
  variables at the root or on an ancestor of the portal (typically the body).
  This is how an app can use a bespoke palette without forking the component.

Choose one recipe rather than importing both. The hooks and accessible
interaction come from Radix in all cases.

## Build and install locally

```sh
npm ci
npm test
npm pack
# In a consumer: npm install ./path/to/tverderesi-shared-ds-0.1.0.tgz
```

CI builds and checks the npm tarball. It does not publish to a registry.

## Storybook

Run `npm run storybook`. The style toolbar switches between shadcn, DaisyUI,
and a custom app theme over the same component examples. Each story shows the
component API and representative states, not any particular product’s data.
`npm run build-storybook` produces the static site; Vercel builds only `main`.
