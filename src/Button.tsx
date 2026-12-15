import { Slot } from '@radix-ui/react-slot';
import type { ComponentPropsWithRef, ReactElement } from 'react';
import { ButtonSurface } from './ButtonSurface.js';

export type ButtonVariant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
export type ButtonSize = 'default' | 'xs' | 'sm' | 'lg' | 'icon' | 'icon-xs' | 'icon-sm' | 'icon-lg';

type RecipeProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Backward-compatible alias; prefer variant for new buttons. */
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

function appearance({ className, intent = 'primary', variant, size, unstyled }: RecipeProps & { className?: string }) {
  if (unstyled) return { className };
  const recipes = { className: className ? 'ds-button ' + className : 'ds-button', 'data-intent': intent };
  if (variant === undefined && size === undefined) return recipes;
  return { ...recipes, 'data-slot': 'button', 'data-variant': variant ?? (intent === 'secondary' ? 'secondary' : 'default'), 'data-size': size ?? 'default' };
}

export function Button(props: ButtonProps) {
  if (props.asChild) {
    const { asChild: _slot, className, intent, variant, size, unstyled, type: _type, disabled: _disabled, ...leaf } = props;
    return <ButtonSurface asChild {...leaf} {...appearance({ className, intent, variant, size, unstyled })} />;
  }
  const { asChild: _native, className, intent, variant, size, unstyled, type = 'button', ...native } = props;
  return <ButtonSurface {...native} type={type} {...appearance({ className, intent, variant, size, unstyled })} />;
}
