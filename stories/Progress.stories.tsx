import type { Meta, StoryObj } from '@storybook/react-vite';
import { Progress } from '../src/Progress.js';

export default { title: 'Components/Progress', component: Progress } satisfies Meta<typeof Progress>;

export const Determinate: StoryObj<typeof Progress> = {
  args: { max: 5, value: 2, 'aria-label': 'Tasks complete' },
};

export const Indeterminate: StoryObj<typeof Progress> = {
  args: { 'aria-label': 'Loading tasks' },
};
