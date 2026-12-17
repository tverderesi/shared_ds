import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { typographyContent as c } from '../docs/typography-example.mjs';
import { Typography } from '../src/shadcn/typography';
import { ShadcnPreview } from './ShadcnPreview';
import '../styles/typography.css';

type Args = { title: string; density: 'comfortable' | 'compact' };

const meta = {
  title: 'Components/Typography',
  id: 'components-typography',
  decorators: [(Story, { globals }) => <ShadcnPreview recipe={globals.recipe}><Story /></ShadcnPreview>],
  args: { title: c.title, density: 'comfortable' },
  argTypes: { title: { control: 'text' }, density: { control: 'radio', options: ['comfortable', 'compact'] } },
  render: ({ title, density }) => (
    <Typography aria-labelledby="notes" density={density} style={{ maxInlineSize: '62ch' }}>
      <h1 id="notes">{title}</h1>
      <p>{c.intro}</p>
      <h2>{c.section}</h2>
      <ul><li>{c.items[0]}</li><li>{c.items[1]}</li></ul>
      <blockquote><p>{c.quote}</p></blockquote>
      <p><code>{c.code}</code></p>
      <p><a href="#notes">{c.link}</a></p>
    </Typography>
  ),
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<typeof meta>;

const verify: NonNullable<Story['play']> = async ({ args, canvas }) => {
  await expect(canvas.getByRole('article', { name: args.title })).toHaveAttribute('data-density', args.density);
  await expect(canvas.getByRole('heading', { level: 1, name: args.title })).toBeVisible();
  await expect(canvas.getByRole('heading', { level: 2, name: c.section })).toBeVisible();
  await expect(canvas.getAllByRole('listitem')).toHaveLength(2);
  await expect(canvas.getByText(c.quote)).toBeVisible();
  await expect(canvas.getByRole('link', { name: c.link })).toHaveAttribute('href', '#notes');
};

export const Default: Story = { play: verify };
export const Compact: Story = { args: { density: 'compact' }, play: verify };
