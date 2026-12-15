import { expect, waitFor, within } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../src/shadcn/tabs.js';
import { ShadcnPreview } from './ShadcnPreview';

const meta = { title: 'shadcn/ui/Tabs', id: 'shadcn-ui-tabs', component: Tabs, decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>], tags: ['autodocs'] } satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => (<Tabs defaultValue="details"><TabsList aria-label="Project sections" intent="line"><TabsTrigger value="details">Details</TabsTrigger><TabsTrigger value="activity">Activity</TabsTrigger></TabsList><TabsContent value="details">Project notes</TabsContent><TabsContent value="activity">Recent edits</TabsContent></Tabs>) };

export const Vertical: Story = {
  render: () => (
    <Tabs defaultValue="details" orientation="vertical">
      <TabsList aria-label="Vertical project sections">
        <TabsTrigger value="details">Details</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
      </TabsList>
      <TabsContent value="details">Project notes</TabsContent>
      <TabsContent value="activity">Recent edits</TabsContent>
    </Tabs>
  ),
};

export const KeyboardSelection: Story = {
  ...Default,
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('tab', { name: 'Details' }).focus();
    await userEvent.keyboard('{ArrowRight}');
    const activity = canvas.getByRole('tab', { name: 'Activity' });
    await waitFor(() => expect(activity).toHaveFocus());
    await expect(activity).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByRole('tabpanel', { name: 'Activity' })).toHaveTextContent('Recent edits');
  },
};
