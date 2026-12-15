import type { Meta, StoryObj } from '@storybook/react-vite';
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandShortcut } from '../src/shadcn/command.js';
import { ShadcnPreview } from './ShadcnPreview';
import { SearchableActions as ShortcutPaletteExample } from './Command.examples';

const meta = { title: 'Components/Command', id: 'shadcn-ui-command', component: Command, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Command>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Command><CommandInput aria-label="Search actions" placeholder="Search actions" /><CommandList><CommandEmpty>No actions found.</CommandEmpty><CommandGroup heading="Catalog"><CommandItem>Open library<CommandShortcut>⌘O</CommandShortcut></CommandItem><CommandItem>Show collections</CommandItem></CommandGroup></CommandList></Command>) };

export const ShortcutPalette = ShortcutPaletteExample;
