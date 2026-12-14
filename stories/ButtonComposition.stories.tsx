import type { Meta } from '@storybook/react-vite';
import { Button } from '../src/Button.js';

export default { title: 'Components/Button composition', component: Button } satisfies Meta<typeof Button>;

export const NativeSemantics = {
  render: () => (
    <>
      <Button asChild unstyled><a href="#details">Details</a></Button>
      <Button unstyled onClick={(event) => event.currentTarget.setAttribute('aria-pressed', 'true')}>Toggle</Button>
      <Button asChild><button disabled type="button">Unavailable</button></Button>
      <form onSubmit={(event) => {
        event.preventDefault();
        event.currentTarget.dataset.submitted = 'true';
      }}>
        <Button unstyled type="submit">Submit</Button>
      </form>
      <div id="details">Details destination</div>
    </>
  ),
};
