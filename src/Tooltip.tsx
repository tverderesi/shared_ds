'use client';

import * as Primitive from '@radix-ui/react-tooltip';
import type { ComponentProps, ReactElement, ReactNode } from 'react';

export function TooltipProvider({ children }: { children: ReactNode }) {
  return <Primitive.Provider delayDuration={350}>{children}</Primitive.Provider>;
}

export type TooltipProps = {
  title: string;
  body: string;
  children: ReactElement;
  side?: ComponentProps<typeof Primitive.Content>['side'];
};

export function Tooltip({ title, body, children, side = 'top' }: TooltipProps) {
  return (
    <Primitive.Root>
      <Primitive.Trigger asChild>{children}</Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Content className="ds-tooltip" side={side} sideOffset={8} collisionPadding={12}>
          <strong>{title}</strong>
          <span>{body}</span>
          <Primitive.Arrow className="ds-tooltip-arrow" />
        </Primitive.Content>
      </Primitive.Portal>
    </Primitive.Root>
  );
}

// Optional styled parts; existing flat exports keep their contracts.
export {
  Tooltip as TooltipRoot,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider as TooltipPrimitiveProvider,
} from './shadcn/tooltip.js';
