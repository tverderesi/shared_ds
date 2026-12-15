import type { Meta, StoryObj } from '@storybook/react-vite';
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink } from '../src/shadcn/navigation-menu.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Navigation Menu', id: 'components-navigation-menu', component: NavigationMenu, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof NavigationMenu>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<NavigationMenu aria-label="Example navigation"><NavigationMenuList><NavigationMenuItem><NavigationMenuTrigger>Library</NavigationMenuTrigger><NavigationMenuContent><NavigationMenuLink href="#recent">Recent files</NavigationMenuLink></NavigationMenuContent></NavigationMenuItem></NavigationMenuList></NavigationMenu>) };
