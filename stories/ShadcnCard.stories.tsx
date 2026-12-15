import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../src/shadcn/card.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Card', id: 'components-card', component: Card, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Card><CardHeader><CardTitle>Project notes</CardTitle><CardDescription>Updated today</CardDescription></CardHeader><CardContent>Three comments</CardContent></Card>) };
