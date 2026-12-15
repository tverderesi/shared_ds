import { Slot } from '@radix-ui/react-slot';
import type { ComponentPropsWithRef } from 'react';

type SurfaceProps = (ComponentPropsWithRef<typeof Slot> & { asChild: true })
  | (ComponentPropsWithRef<'button'> & { asChild?: false });

/** One rendering surface for all Button recipes; native button or an existing control. */
export function ButtonSurface(props: SurfaceProps) {
  if (props.asChild) {
    const { asChild: _slot, ...leaf } = props;
    return <Slot {...leaf} />;
  }
  const { asChild: _button, ...native } = props;
  return <button {...native} />;
}
