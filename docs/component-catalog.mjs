const shared = {
  styles: {
    shadcn: '@tverderesi/shared-ds/styles/shadcn.css',
    daisyui: '@tverderesi/shared-ds/styles/daisyui.css',
    custom: 'Import the component base CSS, then provide app-owned --ds-* variables.',
  },
  styleRule: 'Import one optional preset, never both.',
};

export const components = {
  button: {
    name: 'button',
    summary: 'Native React button with primary and secondary intents.',
    importPath: '@tverderesi/shared-ds/button',
    cssPath: '@tverderesi/shared-ds/styles/button.css',
    props: [
      { name: 'intent', type: '"primary" | "secondary"', default: 'primary' },
      { name: 'type', type: '"button" | "submit" | "reset"', default: 'button' },
      { name: 'native button props', type: 'React.ComponentPropsWithRef<"button">', default: null },
    ],
    example: 'import { Button } from "@tverderesi/shared-ds/button";\nimport "@tverderesi/shared-ds/styles/button.css";\n\n<Button type="submit">Save</Button>',
    accessibility: 'Supply text or an accessible name. Use type="submit" only for actual form submission.',
    ...shared,
  },
  tooltip: {
    name: 'tooltip',
    summary: 'Title-and-body help around an existing focusable trigger.',
    importPath: '@tverderesi/shared-ds/tooltip',
    cssPath: '@tverderesi/shared-ds/styles/tooltip.css',
    props: [
      { name: 'title', type: 'string', default: null },
      { name: 'body', type: 'string', default: null },
      { name: 'children', type: 'React.ReactElement', default: null },
      { name: 'side', type: '"top" | "right" | "bottom" | "left"', default: 'top' },
    ],
    example: 'import { Tooltip, TooltipProvider } from "@tverderesi/shared-ds/tooltip";\nimport "@tverderesi/shared-ds/styles/tooltip.css";\n\n<TooltipProvider><Tooltip title="Project details" body="See the task checklist."><a href="/project">Open project</a></Tooltip></TooltipProvider>',
    accessibility: 'Use one provider near the root and a single focusable trigger that accepts refs and props. Keep essential copy available without hover, and do not put interactive elements inside a tooltip.',
    ...shared,
  },
};
