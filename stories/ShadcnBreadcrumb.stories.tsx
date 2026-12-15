import type { Meta, StoryObj } from '@storybook/react-vite';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from '../src/shadcn/breadcrumb.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Breadcrumb', id: 'components-breadcrumb', component: Breadcrumb, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Breadcrumb>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="#library">Library</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>Recent</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>) };
