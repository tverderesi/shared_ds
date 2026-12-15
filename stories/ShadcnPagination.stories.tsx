import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pagination, PaginationContent, PaginationItem, PaginationLink } from '../src/shadcn/pagination.js';
import { ShadcnPreview } from './ShadcnPreview';
import { ControlledPagination as ControlledPageChangesExample } from './ControlledPagination.examples';

const meta = { title: 'Components/Pagination', id: 'components-pagination', component: Pagination, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Pagination>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Pagination aria-label="Documents pages"><PaginationContent><PaginationItem><PaginationLink href="#page-1" isActive>1</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="#page-2">2</PaginationLink></PaginationItem></PaginationContent></Pagination>) };

export const ControlledPageChanges = ControlledPageChangesExample;
