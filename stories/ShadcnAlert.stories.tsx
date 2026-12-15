import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert, AlertTitle, AlertDescription } from '../src/shadcn/alert.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Alert', id: 'components-alert', component: Alert, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Alert><AlertTitle>Changes saved</AlertTitle><AlertDescription>Your draft is up to date.</AlertDescription></Alert>) };
