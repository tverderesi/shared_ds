import type { ComponentPropsWithRef } from 'react';

export type SelectProps = ComponentPropsWithRef<'select'>;

/** Native select behavior; the app supplies its own label, options, and appearance. */
export function Select(props: SelectProps) {
  return <select {...props} />;
}

// Optional styled parts; existing flat exports keep their contracts.
export {
  Select as SelectRoot,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from './shadcn/select.js';
