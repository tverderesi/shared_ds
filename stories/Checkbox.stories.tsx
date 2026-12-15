import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from '../src/Checkbox.js';

export default { title: 'Components/Checkbox', component: Checkbox } satisfies Meta<typeof Checkbox>;

export const Native: StoryObj<typeof Checkbox> = {
  render: (args) => <label className="ds-check-example"><Checkbox {...args} /> Include archived records</label>,
};

export const Mixed: StoryObj<typeof Checkbox> = {
  ...Native, args: { indeterminate: true },
};
