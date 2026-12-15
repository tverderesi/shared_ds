import type { Meta } from '@storybook/react-vite';
import { Field } from '../src/Field.js';
import { Textarea } from '../src/Textarea.js';

export default { title: 'Components/Textarea' } satisfies Meta;
export const WithLabelAndHint = {
  render: () => (
    <Field className="ds-form-example" descriptionClassName="ds-form-hint" label="Notes" description="Up to 300 characters."
      renderControl={props => <Textarea {...props} name="notes" rows={3} maxLength={300} />} />
  ),
};
