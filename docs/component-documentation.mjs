import { components } from './component-catalog.mjs';
import { componentGuidance } from './component-guidance.mjs';

function documented(name) {
  const [recommended, discouraged] = componentGuidance[name];
  return { ...components[name], guidance: { do: [recommended], dont: [discouraged] } };
}

// Distinct uses of compatibility APIs are documentation inside the canonical
// control, never separate entries in Storybook or MCP's list_components.
const patternsByComponent = {
  'shadcn/button': [['button', 'Native behavior and app styling']],
  'shadcn/collapsible': [['disclosure', 'Native details and summary']],
  'shadcn/command': [['command-palette', 'Shortcut-driven palette']],
  'shadcn/dropdown-menu': [['dropdown-menu', 'List-driven actions']],
  'shadcn/pagination': [['pagination', 'Controlled page changes']],
  'shadcn/resizable': [['pane-resize-handle', 'Keyboard and pointer resize handle']],
  'shadcn/select': [['popup-select', 'Compatibility: existing popup select']],
  'shadcn/tooltip': [['tooltip', 'Title and body'], ['tooltip-sdk', 'Compatibility: existing SDK tooltip']],
};

const nested = new Set(Object.values(patternsByComponent).flat().map(([name]) => name));

export const componentDocumentation = Object.fromEntries(
  Object.keys(components)
    .filter((name) => name.startsWith('shadcn/') || (!Object.hasOwn(components, 'shadcn/' + name) && !nested.has(name)))
    .map((name) => {
      const record = documented(name);
      const patterns = patternsByComponent[name]?.map(([source, title]) => ({ ...documented(source), title }));
      return [name, patterns ? { ...record, patterns } : record];
    }),
);

export function componentDisplayName(name) {
  return name.replace(/^shadcn\//, '').split('-').map((word) =>
    word === 'otp' ? 'OTP' : word[0].toUpperCase() + word.slice(1),
  ).join(' ');
}

export function componentAnchorId(name) {
  return 'api-' + name.replace(/^shadcn\//, '');
}

export function usesShadcnPreview(title) {
  return docsForStory(title).some(({ name }) => name.startsWith('shadcn/'));
}

export function docsForStory(title) {
  const prefix = 'Components/';
  if (!title.startsWith(prefix)) return [];
  const slug = title.slice(prefix.length).toLowerCase().replaceAll(' ', '-');
  const key = Object.hasOwn(componentDocumentation, 'shadcn/' + slug) ? 'shadcn/' + slug : slug;
  return Object.hasOwn(componentDocumentation, key) ? [componentDocumentation[key]] : [];
}
