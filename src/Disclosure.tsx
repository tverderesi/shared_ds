import type { ComponentPropsWithRef, ReactNode } from 'react';

export type DisclosureProps = Omit<ComponentPropsWithRef<'details'>, 'children'> & {
  summary: ReactNode;
  summaryProps?: Omit<ComponentPropsWithRef<'summary'>, 'children'>;
  children?: ReactNode;
};

/** Native details/summary so focus, toggling, and semantics work without app JS. */
export function Disclosure({ summary, summaryProps, children, ...props }: DisclosureProps) {
  return (
    <details {...props}>
      <summary {...summaryProps}>{summary}</summary>
      {children}
    </details>
  );
}
