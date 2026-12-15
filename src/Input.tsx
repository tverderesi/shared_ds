import type { ComponentPropsWithRef } from 'react';

export type InputProps = ComponentPropsWithRef<'input'>;

/** A native input; the app retains its name, value, handlers, ref and visual recipe. */
export function Input(props: InputProps) {
  return <input {...props} />;
}

// Optional styled parts; existing flat exports keep their contracts.
export {
  Input as StyledInput,
} from './shadcn/input.js';
