import type { ComponentPropsWithRef } from 'react';

export type ProgressProps = ComponentPropsWithRef<'progress'>;

/** Native determinate or indeterminate progress; keep its label and styling in the app. */
export function Progress(props: ProgressProps) {
  return <progress {...props} />;
}

// Optional styled parts; existing flat exports keep their contracts.
export {
  Progress as ProgressBar,
} from './shadcn/progress.js';
