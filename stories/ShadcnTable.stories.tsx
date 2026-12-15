import type { Meta, StoryObj } from '@storybook/react-vite';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell, TableCaption } from '../src/shadcn/table.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Table', id: 'components-table', component: Table, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Table>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Table><TableCaption>Documents</TableCaption><TableHeader><TableRow><TableHead scope="col">Title</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>Plan</TableCell></TableRow></TableBody></Table>) };
