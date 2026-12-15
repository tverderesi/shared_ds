# Tessellate

Build the UI once. Let each app look like itself.

Tessellate started because I got tired of building the same interface pieces for
different apps. An LLM can write another menu in seconds; that still leaves me
with another menu to test, style, and maintain. I'd rather pass a list of actions
to one menu, fix its bugs once, and let each app decide what it looks like.

Tessellate is a React component library for developers who want as little UI
boilerplate as possible. Common flows should take a few props. When those props
aren't enough, the underlying parts are still available.

[Storybook](https://tessellate-storybook.vercel.app/storybook/) ·
[Theme builder](https://tessellate-storybook.vercel.app/theme/) ·
[npm](https://www.npmjs.com/package/@tverderesi/tessellate) ·
[Component coverage](docs/shadcn-coverage.md)

## Get started

In an npm or pnpm app, from the directory containing `package.json`:

```sh
npx @tverderesi/tessellate@0.19.0 init
```

Choose shadcn, DaisyUI, or custom, then decide whether you want editable token
examples. The installer pins the package and writes
`src/design_system/tessellate.css` without replacing an existing file. Import that
stylesheet once from your app's entry point. Install only the component subpaths
you use. Storybook shows the available props, states, and imports.

For a local build, run `npm ci`, `npm test`, and `npm pack` in this repository. Pass
the tarball with `--from` to the installer. CI builds the package but does not
publish it automatically.

## What belongs here

| Tessellate owns | Your app owns |
| --- | --- |
| Shared controls and recurring UI composition | Screens, routes, and product layout |
| Local UI state, such as an open menu, active tab, or focused item | Business rules, feature state, and persistent data |
| Accessible behavior, delegated to Radix, Base UI, or native elements where possible | Services, translated product copy, and what an action does |
| Semantic variants, sizes, and styling recipes | Palette values, typography, brand, and visual assets |

A recipe changes appearance, not the component API. Choose the shadcn or DaisyUI
recipe, or supply your own classes and theme tokens. Tessellate doesn't replace
your Tailwind configuration, import a global reset, or require a particular
palette.

See the [component design guide](docs/component-design.md) for the boundaries, the
[shadcn coverage guide](docs/shadcn-coverage.md) for upstream imports and Tailwind
setup, and the [migration map](docs/component-migration.md) for app-specific
decisions.

## Explore the system

- [Storybook](https://tessellate-storybook.vercel.app/storybook/) lets you switch
  recipes, try variants and states, and inspect usage. DaisyUI's own theme
  selector appears only when the DaisyUI recipe is selected.
- The [theme builder](https://tessellate-storybook.vercel.app/theme/) previews
  colors, typography, and contrast and exports CSS owned by your app.
- The read-only [MCP endpoint](https://tessellate-storybook.vercel.app/mcp)
  provides `list_components` and `get_component` for compatible clients. It has
  public documentation only, not app data or write tools.

## Develop locally

```sh
npm ci --ignore-scripts
npm test
npm run storybook
npm run build-site
```
