// One default example for Storybook, its Docs, and MCP.
export const comboboxItems = ['Next.js', 'SvelteKit', 'Nuxt.js', 'Remix', 'Astro'];
export const comboboxArgs = {
  label: 'Framework',
  placeholder: 'Select a framework',
  emptyText: 'No items found.',
};
export const comboboxExample = `import "@tverderesi/tessellate/styles/combobox.css";
import { Combobox } from "@tverderesi/tessellate/combobox";

<Combobox
  label=${JSON.stringify(comboboxArgs.label)}
  placeholder=${JSON.stringify(comboboxArgs.placeholder)}
  emptyText=${JSON.stringify(comboboxArgs.emptyText)}
  items={${JSON.stringify(comboboxItems)}}
/>`;
