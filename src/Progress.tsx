import type { ComponentPropsWithRef } from 'react';

export type ProgressProps = ComponentPropsWithRef<'progress'>;

/** Native determinate or indeterminate progress; keep its label and styling in the app. */
export function Progress(props: ProgressProps) {
  return <progress {...props} />;
}
