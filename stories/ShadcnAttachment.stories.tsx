import type { Meta, StoryObj } from '@storybook/react-vite';
import { Attachment, AttachmentMedia, AttachmentContent, AttachmentTitle, AttachmentDescription, AttachmentActions, AttachmentAction } from '../src/shadcn/attachment.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Attachment', id: 'components-attachment', component: Attachment, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Attachment>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Attachment><AttachmentMedia><span aria-hidden="true">PDF</span></AttachmentMedia><AttachmentContent><AttachmentTitle>Field notes</AttachmentTitle><AttachmentDescription>PDF · 250 KB</AttachmentDescription></AttachmentContent><AttachmentActions><AttachmentAction aria-label="Remove field notes">Remove</AttachmentAction></AttachmentActions></Attachment>) };
