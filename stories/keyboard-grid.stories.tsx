import type { Meta, StoryObj } from '@storybook/react-vite';
import { KeyboardGrid } from '../src/KeyboardGrid';
import { Button } from '../src/Button';

const meta = {
  title: 'Components/Keyboard Grid',
  component: KeyboardGrid,
  tags: ['autodocs'],
} satisfies Meta<typeof KeyboardGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CoverButtons: Story = {
  render: () => (
    <KeyboardGrid aria-label="Example catalog" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', gap: '0.5rem', listStyle: 'none', padding: 0 }}>
      {['First cover', 'Second cover', 'Third cover', 'Fourth cover'].map((title) => (
        <li key={title}><Button data-grid-keyboard>{title}</Button></li>
      ))}
    </KeyboardGrid>
  ),
};
