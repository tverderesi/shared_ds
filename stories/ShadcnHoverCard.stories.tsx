import type { Meta, StoryObj } from '@storybook/react-vite';
import { HoverCard, HoverCardTrigger, HoverCardContent } from '../src/shadcn/hover-card.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Hover Card', id: 'components-hover-card', component: HoverCard, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof HoverCard>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<HoverCard><HoverCardTrigger asChild><a href="#person">About Ada</a></HoverCardTrigger><HoverCardContent>Fictional example profile</HoverCardContent></HoverCard>) };
