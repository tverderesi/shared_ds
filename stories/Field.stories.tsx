import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from '../src/Field.js';

export default {
  title: 'Components/Field',
  component: Field,
} satisfies Meta<typeof Field>;

export const WithDescription: StoryObj<typeof Field> = {
  args: {
    label: 'Project name',
    description: 'Use the name your team recognizes.',
    renderControl: (props) => <input {...props} name="project" autoComplete="off" />,
  },
};

export const Invalid: StoryObj<typeof Field> = {
  args: {
    label: 'Project name',
    error: 'Enter a name to continue.',
    renderControl: (props) => <input {...props} name="project" required />,
  },
};
