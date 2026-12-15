import { expect, waitFor, within } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '../src/shadcn/select.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'Components/Select', id: 'components-select', component: Select, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Select defaultValue="title"><SelectTrigger aria-label="Sort documents"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="title">Title</SelectItem><SelectItem value="date">Date added</SelectItem></SelectContent></Select>) };

export const KeyboardSelection: Story = {
  ...Default,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    const control = canvas.getByRole('combobox', { name: 'Sort documents' });
    control.focus();
    await userEvent.keyboard('{ArrowDown}');
    const list = await body.findByRole('listbox');
    await waitFor(() => expect(within(list).getByRole('option', { name: 'Title' })).toHaveFocus());
    await userEvent.keyboard('{End}');
    await waitFor(() => expect(within(list).getByRole('option', { name: 'Date added' })).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    await expect(control).toHaveTextContent('Date added');
    await waitFor(() => expect(control).toHaveFocus());
  },
};
