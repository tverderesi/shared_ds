import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from '../src/Field.js';

export default {
  title: 'Components/Field',
  component: Field,
  parameters: { docs: { description: { component: 'Tessellate’s neutral Field with Storybook-only recipe styling. For the upstream compound API, see shadcn/ui → Field.' } } },
} satisfies Meta<typeof Field>;

export const WithDescription: StoryObj<typeof Field> = {
  args: {
    label: 'Project name',
    className: 'ds-form-example',
    descriptionClassName: 'ds-form-hint',
    description: 'Use the name your team recognizes.',
    renderControl: (props) => <input {...props} name="project" autoComplete="off" />,
  },
};

export const Invalid: StoryObj<typeof Field> = {
  args: {
    label: 'Project name',
    className: 'ds-form-example',
    errorClassName: 'ds-form-error',
    error: 'Enter a name to continue.',
    renderControl: (props) => <input {...props} name="project" required />,
  },
};
