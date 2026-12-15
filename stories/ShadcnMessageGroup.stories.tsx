import type { Meta, StoryObj } from '@storybook/react-vite';
import { MessageGroup, Message, MessageAvatar, MessageHeader, MessageContent, MessageFooter } from '../src/shadcn/message.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Message', id: 'components-message', component: MessageGroup, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof MessageGroup>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<MessageGroup><Message><MessageAvatar aria-hidden="true">AD</MessageAvatar><MessageContent><MessageHeader>Ada</MessageHeader><p>The draft is ready.</p><MessageFooter>10:15</MessageFooter></MessageContent></Message></MessageGroup>) };
