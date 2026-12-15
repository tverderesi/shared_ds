import { components } from './component-catalog.mjs';
import { componentGuidance } from './component-guidance.mjs';

export const componentDocumentation = Object.fromEntries(
  Object.entries(components).map(([name, record]) => {
    const [recommended, discouraged] = componentGuidance[name];
    return [name, { ...record, guidance: { do: [recommended], dont: [discouraged] } }];
  }),
);

// Existing multi-component stories get a section for each API they demonstrate.
const groups = {
  'button-composition': ['button'],
  'command-search': ['command', 'command-palette'],
  'input-and-label': ['input', 'label'],
  'navigation-patterns': ['pagination', 'stepper'],
  'overlay-controls': ['dialog', 'dropdown-menu', 'tabs'],
  'sdk-overlays': ['tooltip-sdk', 'popup-select'],
};

export function docsForStory(title) {
  const prefix = title.startsWith('shadcn/ui/') ? 'shadcn/ui/' : 'Components/';
  if (!title.startsWith(prefix)) return [];
  const slug = title.slice(prefix.length).toLowerCase().replaceAll(' ', '-');
  const names = prefix === 'shadcn/ui/' ? ['shadcn/' + slug] : (groups[slug] ?? [slug]);
  return names.map((name) => componentDocumentation[name]).filter(Boolean);
}
