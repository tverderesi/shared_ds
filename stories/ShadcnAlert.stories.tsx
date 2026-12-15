import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Alert, AlertTitle, AlertDescription } from '../src/shadcn/alert.js';
import { ShadcnPreview } from './ShadcnPreview';

type StoryArgs = {
  title: string;
  description: string;
  intent: 'default' | 'destructive';
  elevation: 'recipe' | 'raised' | 'flat';
};

const shadow = { recipe: undefined, raised: 'shadow-sm', flat: 'shadow-none' } as const;

const meta = {
  title: 'Components/Alert',
  id: 'components-alert',
  decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>],
  tags: ['autodocs'],
  args: {
    title: 'Changes saved',
    description: 'Your draft is up to date.',
    intent: 'default',
    elevation: 'recipe',
  },
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    intent: { control: 'select', options: ['default', 'destructive'] },
    elevation: { control: 'select', options: ['recipe', 'raised', 'flat'], description: 'Use the recipe, or override it with a Tailwind shadow utility.' },
  },
  render: ({ title, description, intent, elevation }) => (
    <Alert intent={intent} className={shadow[elevation]}>
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{description}</AlertDescription>
    </Alert>
  ),
} satisfies Meta<StoryArgs>;
export default meta;
type Story = StoryObj<typeof meta>;

const play: Story['play'] = async ({ args, canvas }) => {
  const alert = canvas.getByRole('alert');
  await expect(within(alert).getByText(args.title, { exact: true })).toBeVisible();
  await expect(within(alert).getByText(args.description, { exact: true })).toBeVisible();
  if (args.elevation !== 'recipe') await expect(alert).toHaveClass(shadow[args.elevation]);
};

export const Default: Story = { play };

export const Raised: Story = { args: { elevation: 'raised' }, play };

export const Destructive: Story = {
  args: { intent: 'destructive', title: 'Draft not saved', description: 'Try again before closing this page.' },
  play,
};
