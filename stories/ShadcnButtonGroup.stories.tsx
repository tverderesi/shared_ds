import type { Meta, StoryObj } from '@storybook/react-vite';
import { ButtonGroup, ButtonGroupText, ButtonGroupSeparator } from '../src/shadcn/button-group.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Button Group', id: 'components-button-group', component: ButtonGroup, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof ButtonGroup>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<ButtonGroup aria-label="Export formats"><ButtonGroupText>Export</ButtonGroupText><ButtonGroupSeparator /><button type="button">CSV</button><button type="button">JSON</button></ButtonGroup>) };
