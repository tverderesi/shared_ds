import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, AvatarFallback } from '../src/shadcn/avatar.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Avatar', id: 'components-avatar', component: Avatar, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Avatar><AvatarFallback>AL</AvatarFallback></Avatar>) };
