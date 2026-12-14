import type { ComponentPropsWithRef } from 'react';

export type SelectProps = ComponentPropsWithRef<'select'>;

/** Native select behavior; the app supplies its own label, options, and appearance. */
export function Select(props: SelectProps) {
  return <select {...props} />;
}
