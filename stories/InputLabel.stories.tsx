import type { Meta } from '@storybook/react-vite';
import { Field } from '../src/Field.js';
import { Input } from '../src/Input.js';
import { Label } from '../src/Label.js';

export default { title: 'Components/Input and label', component: Input } satisfies Meta<typeof Input>;

export const Standalone = {
  render: () => <div className="ds-form-example"><Label htmlFor="catalog-query">Catalog search</Label><Input id="catalog-query" type="search" name="q" /></div>,
};

export const VisuallyHidden = {
  render: () => (
    <>
      <style>{'.demo-sr-only { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); }'}</style>
      <Field className="ds-form-example" label="Filter results" labelClassName="demo-sr-only"
        renderControl={(props) => <Input {...props} type="search" name="filter" />} />
    </>
  ),
};
