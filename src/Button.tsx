import { Slot } from '@radix-ui/react-slot';
import type { ComponentPropsWithRef, ReactElement } from 'react';

type RecipeProps = {
  intent?: 'primary' | 'secondary';
  /** Use only consumer classes, without Tessellate's style hooks. */
  unstyled?: boolean;
};

export type NativeButtonProps = ComponentPropsWithRef<'button'> & RecipeProps & {
  asChild?: false;
};

export type SlottedButtonProps = Omit<ComponentPropsWithRef<typeof Slot>, 'children'> & RecipeProps & {
  asChild: true;
  children: ReactElement;
  /** A slotted control supplies its own native semantics. */
  type?: never;
  disabled?: never;
};

export type ButtonProps = NativeButtonProps | SlottedButtonProps;

function appearance({ className, intent = 'primary', unstyled = false }: RecipeProps & { className?: string }) {
  return unstyled
    ? { className }
    : { className: className ? `ds-button ${className}` : 'ds-button', 'data-intent': intent };
}

export function Button(props: ButtonProps) {
  if (props.asChild) {
    const { asChild: _slot, className, intent, unstyled, type: _type, disabled: _disabled, ...leaf } = props;
    return <Slot {...leaf} {...appearance({ className, intent, unstyled })} />;
  }
  const { asChild: _native, className, intent, unstyled, type = 'button', ...native } = props;
  return <button {...native} type={type} {...appearance({ className, intent, unstyled })} />;
}
