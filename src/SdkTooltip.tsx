'use client';

import {
  Tooltip as TooltipRoot, TooltipArrow, TooltipContent, TooltipTrigger,
} from '@ui-sdk/react/tooltip';
import type { ComponentProps, ReactElement } from 'react';

export type TooltipProps = {
  children: ReactElement;
  text: string;
  className?: string;
  arrow?: { className?: string };
  side?: ComponentProps<typeof TooltipContent>['side'];
};

// Kept on a separate subpath so consumers can opt into SDK overlay behavior
// without changing the default title-and-body Tooltip or loading the SDK.
export function Tooltip({ children, text, className, arrow, side = 'top' }: TooltipProps) {
  return (
    <TooltipRoot>
      <TooltipTrigger render={children} />
      <TooltipContent className={className} side={side}>
        {arrow && <TooltipArrow className={arrow.className} />}
        {text}
      </TooltipContent>
    </TooltipRoot>
  );
}
