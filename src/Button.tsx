import type { ComponentPropsWithRef } from 'react';

export type ButtonProps = ComponentPropsWithRef<'button'> & {
  intent?: 'primary' | 'secondary';
};

export function Button({ intent = 'primary', className, type = 'button', ...props }: ButtonProps) {
  const classes = className ? `ds-button ${className}` : 'ds-button';
  return <button {...props} type={type} className={classes} data-intent={intent} />;
}
