import type { ComponentPropsWithRef } from 'react';

export type TextareaProps = ComponentPropsWithRef<'textarea'>;

/** Native multiline input with consumer-owned styling, label, state and constraints. */
export function Textarea(props: TextareaProps) {
  return <textarea {...props} />;
}
