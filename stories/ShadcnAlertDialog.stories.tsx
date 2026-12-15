import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, mocked, waitFor, within } from 'storybook/test';
import {
  AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader,
  AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction,
} from '../src/shadcn/alert-dialog.js';
import { Button } from '../src/Button';
import { ShadcnPreview } from './ShadcnPreview';

type StoryArgs = {
  size: 'default' | 'sm';
  title: string;
  description: string;
  onConfirm: () => void;
};

const launcherLabel = 'Clear sample list';
const cancelLabel = 'Keep list';
const confirmLabel = 'Clear';

function SampleConfirmation({ size, title, description, onConfirm }: StoryArgs) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild><Button>{launcherLabel}</Button></AlertDialogTrigger>
      <AlertDialogContent size={size}>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{cancelLabel}</AlertDialogCancel>
          <AlertDialogAction onClick={() => onConfirm()}>{confirmLabel}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

const meta = {
  title: 'Components/Alert Dialog',
  id: 'components-alert-dialog',
  decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>],
  tags: ['autodocs'],
  render: (args) => <SampleConfirmation {...args} />,
  args: {
    size: 'default',
    title: 'Clear this sample?',
    description: 'This only changes the demo state.',
    onConfirm: fn<StoryArgs['onConfirm']>().mockName('onConfirm'),
  },
  argTypes: {
    size: { control: 'select', options: ['default', 'sm'], description: 'Default or compact dialog.' },
    title: { control: 'text' },
    description: { control: 'text' },
    onConfirm: { control: false },
  },
  parameters: { controls: { include: ['size', 'title', 'description'] } },
} satisfies Meta<StoryArgs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    const launcher = canvas.getByRole('button', { name: launcherLabel });
    const calls = mocked(args.onConfirm).mock.calls.length;

    launcher.focus();
    await userEvent.keyboard('{Enter}');
    const modal = await body.findByRole('alertdialog', { name: args.title });
    await expect(modal).toHaveAccessibleDescription(args.description);
    await expect(modal).toHaveAttribute('data-size', args.size);
    const cancel = within(modal).getByRole('button', { name: cancelLabel });
    const confirm = within(modal).getByRole('button', { name: confirmLabel });
    await expect(cancel).toHaveFocus();
    await userEvent.tab({ shift: true });
    await expect(confirm).toHaveFocus();
    await userEvent.tab();
    await expect(cancel).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(modal).not.toBeInTheDocument());
    await waitFor(() => expect(launcher).toHaveFocus());
    await expect(args.onConfirm).toHaveBeenCalledTimes(calls);

    await userEvent.click(launcher);
    const reopened = await body.findByRole('alertdialog', { name: args.title });
    await userEvent.click(within(reopened).getByRole('button', { name: cancelLabel }));
    await waitFor(() => expect(reopened).not.toBeInTheDocument());
    await waitFor(() => expect(launcher).toHaveFocus());
    await expect(args.onConfirm).toHaveBeenCalledTimes(calls);
  },
};

export const CompactConfirmation: Story = {
  args: { size: 'sm' },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const launcher = canvas.getByRole('button', { name: launcherLabel });
    const calls = mocked(args.onConfirm).mock.calls.length;
    await userEvent.click(launcher);
    const modal = await within(canvasElement.ownerDocument.body).findByRole('alertdialog', { name: args.title });
    await expect(modal).toHaveAccessibleDescription(args.description);
    await expect(modal).toHaveAttribute('data-size', args.size);
    const cancel = within(modal).getByRole('button', { name: cancelLabel });
    const confirm = within(modal).getByRole('button', { name: confirmLabel });
    await expect(cancel).toHaveFocus();
    await userEvent.tab();
    await expect(confirm).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(modal).not.toBeInTheDocument());
    await waitFor(() => expect(launcher).toHaveFocus());
    await expect(args.onConfirm).toHaveBeenCalledTimes(calls + 1);
  },
};
