# Tessellate

React components with a simpler API than the primitives they build on. This
package owns accessible behavior, composition, and CSS variable contracts.
Each consumer owns its theme. No app palette, Tailwind plugin, or DaisyUI
dependency is bundled.

## What Tessellate should save you from writing

Use Radix, Base UI, or native elements for the interaction they already
implement. Tessellate should remove recurring app-side composition, not merely
rename those primitives or reimplement their keyboard and focus behavior.
Apps supply their content, actions, state, and theme. Existing low-level parts
remain available for unusual layouts.

An action menu is a trigger and a list, not a tree of plumbing:

```tsx
import { DropdownMenu } from '@tverderesi/tessellate/dropdown-menu';
import '@tverderesi/tessellate/styles/dropdown-menu.css';

<DropdownMenu
  trigger={<button type="button">File actions</button>}
  items={[
    { id: 'rename', label: 'Rename', onSelect: rename },
    { id: 'archive', label: 'Archive', tone: 'destructive', onSelect: archive },
  ]}
/>
```

Groups, separators, and controlled checkboxes use the same list. Focus,
typeahead, and Escape are Radix behavior. For ordinary form values, use a
Select instead.

## Import just what you need

```tsx
import { Button } from '@tverderesi/tessellate/button';
import '@tverderesi/tessellate/styles/button.css';

<Button intent="secondary">Cancel</Button>
<Button type="submit">Save</Button>
```

Button defaults to native `type="button"` to avoid unintended form submits.
It forwards native button attributes and supports primary and secondary intents.
Use `unstyled` to keep only your own classes, or `asChild` to render one existing
link or button without nesting another interactive element. The child owns its
semantic attributes such as `href`, `type`, and `disabled`.

## Tooltip

```tsx
import { Tooltip, TooltipProvider } from '@tverderesi/tessellate/tooltip';
import '@tverderesi/tessellate/styles/tooltip.css';
import '@tverderesi/tessellate/styles/shadcn.css'; // Or daisyui.css, or your own CSS.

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

## Install in an app

Run the installer from your app directory (the one with `package.json`).
If you are using a local build, point it at your pinned tarball:

```sh
npm exec --yes --ignore-scripts --package ./vendor/tessellate.tgz -- tessellate init --from ./vendor/tessellate.tgz
```

For a release that is available on your npm registry, the same setup can start
from that release instead of a local file:

```sh
npm exec --yes --ignore-scripts --package @tverderesi/tessellate@0.19.0 -- tessellate init
```

With no tarball, the installer pins the exact version running the command, or
keeps the app's existing version. Setup disables dependency lifecycle scripts
and creates `src/design_system/tessellate.css`. Its numbered menu asks **one** style question
(shadcn, DaisyUI, or custom) and **one** question about including an editable
token template. It never asks for values individually. Import the new stylesheet
once from your app entry point, for example `import './design_system/tessellate.css'`
from `src/main.tsx`. Import components from their individual Tessellate subpaths.

If you include the template, edit the CSS to change color, contrast, spacing,
radius, or a specific component variant. Typography is opt-in: apply
`.tessellate-prose` where you want the generated type scale, then adjust its
sans/mono families, size, line height, and heading tokens. No fonts are downloaded
and nothing is applied to your whole app. The style choices connect to existing
shadcn or DaisyUI tokens (with fallbacks); the installer does not replace your
Tailwind config, install a theme framework, or set a global palette.

For automation, pass `--style shadcn|daisyui|custom` and optionally
`--customize` (defaults to off without a terminal). Use `--dry-run` to print the
CSS and planned install without changing files. Use `--dir` to pick a different
relative output folder. Existing customizations are not overwritten. npm and
pnpm are supported; the installer detects the project's package manager or
accepts `--manager`. In an app where Tessellate is already installed, use
`npm exec -- tessellate init` or `pnpm exec tessellate init` without `--from`.

## Build and install locally

```sh
npm ci
npm test
npm pack
# In a consumer: npm install ./path/to/tverderesi-tessellate-0.19.0.tgz
```

CI builds and checks the npm tarball. It does not publish to a registry.

## Storybook

Run `npm run storybook`. The style toolbar switches between shadcn, DaisyUI,
and a custom app theme over the same component examples. In a component story,
selecting DaisyUI reveals its built-in theme selector in the canvas. The theme
list is for Storybook only and is not part of the npm package. The Overview
explains what to share and what stays in each app. Each story shows the
component API and representative states, not any particular product’s data.
`npm run build-storybook` produces the static site; Vercel builds only `main`.

## App migrations

For the independent component subpaths and layout boundary, see the
[component migration map](docs/component-migration.md) on GitHub. The shared
package does not ship app layouts, connect to app services, or import their styles and theme assets.
The former HiWorld and mgmt.app layout exports now live in their respective apps.

### Accessible form fields

`@tverderesi/tessellate/field` connects a single input to its label, help text,
and validation. Pass the supplied ID and ARIA attributes to the actual input.
The app controls every class and can wrap the input when its CSS needs it.
Use `/input` or `/textarea` for existing native single- or multiline controls.

```tsx
import { Field } from '@tverderesi/tessellate/field';

<Field
  label="Project name"
  description="Use the name your team recognizes."
  renderControl={(props) => <input {...props} name="project" />}
/>
```

### Navigation and overlays

Use `/pagination` for controlled previous/next navigation and `/stepper` for
read-only progress, with app-owned labels and styles. The `/dialog`,
`/dropdown-menu`, and `/tabs` subpaths expose style-neutral Radix parts for
focus management and keyboard interaction. Apply layout, icons, and classes in
the consumer. Use a menu for actions, not form selection.

### Workspace controls

Use `/command` for keyboard-searchable actions. The separate
`/use-command-palette` hook connects a shortcut to Dialog, focuses a caller-owned
input, and restores focus before invoking a selected action. The app decides
which actions to offer, how to search them and which shortcut to advertise.

Use `/pane-resize-handle` for a controlled, keyboard- and pointer-operable
separator. Pass accessible labels, a pane ID, bounds, and your change handler.
The app owns the dock, pane layout and appearance.

## Read-only MCP documentation

The [Tessellate homepage](https://tessellate-storybook.vercel.app/) links to
[Storybook](https://tessellate-storybook.vercel.app/storybook/) and explains MCP setup.
The deployment exposes a Streamable HTTP endpoint at `/mcp`
(`/api/mcp` is the underlying function). A client can call:

- `list_components` with `{}` for supported components.
- `get_component` with a name from the list (for example, `{"name":"button"}`)
  to get import paths, examples, style choices, and accessibility guidance.

It serves public package documentation only. There are no write tools,
credentials, models, product databases, or network lookups. It is a stateless
MCP POST endpoint, not the public Storybook dev server.

For ChatGPT, use the deployed HTTPS URL in the [MCP app connection
flow](https://developers.openai.com/plugins/deploy/connect-chatgpt) when available
in your account. A server deployment does not register an app in ChatGPT.

### Existing UI SDK overlays

Apps already using UI SDK can opt into the shared plain-text `Tooltip` from
`@tverderesi/tessellate/tooltip/sdk` and `PopupSelect` from
`@tverderesi/tessellate/popup-select`. These two explicit subpaths require
`@ui-sdk/react` and `@ui-sdk/core` at `0.1.0-beta.24`. The regular Tooltip,
native Select, and other imports do not require UI SDK.

Both components supply behavior and accessible markup, not styles. Pass your
classes and translated labels from your app, and keep selection state in your
app. Test focus, dismissal, and selection with your own CSS before replacing
an existing overlay.

### shadcn/ui component coverage

See the [official coverage checklist](https://github.com/tverderesi/tessellate/blob/main/docs/shadcn-coverage.md) for opt-in `@tverderesi/tessellate/shadcn/*` components, semantic theme setup, and remaining items. Existing imports such as `@tverderesi/tessellate/button` and `@tverderesi/tessellate/select` retain their existing APIs and CSS requirements.
