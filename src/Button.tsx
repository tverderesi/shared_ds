import { Slot } from '@radix-ui/react-slot';
import type { ComponentPropsWithRef, ReactElement } from 'react';
import { ButtonSurface } from './ButtonSurface.js';

export type ButtonIntent = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
export type ButtonSize = 'default' | 'xs' | 'sm' | 'lg' | 'icon' | 'icon-xs' | 'icon-sm' | 'icon-lg';

type RecipeProps = {
  intent?: ButtonIntent;
  size?: ButtonSize;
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

function appearance({ className, intent = 'default', size = 'default', unstyled }: RecipeProps & { className?: string }) {
  if (unstyled) return { className };
  return { className: className ? 'ds-button ' + className : 'ds-button', 'data-slot': 'button', 'data-intent': intent, 'data-size': size };
}

export function Button(props: ButtonProps) {
  if (props.asChild) {
    const { asChild: _slot, className, intent, size, unstyled, type: _type, disabled: _disabled, ...leaf } = props;
    return <ButtonSurface asChild {...leaf} {...appearance({ className, intent, size, unstyled })} />;
  }
  const { asChild: _native, className, intent, size, unstyled, type = 'button', ...native } = props;
  return <ButtonSurface {...native} type={type} {...appearance({ className, intent, size, unstyled })} />;
}

// Optional styled parts; existing flat exports keep their contracts.
export {
  Button as StyledButton,
  buttonVariants,
} from './shadcn/button.js';
