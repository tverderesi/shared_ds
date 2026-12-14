// Adapted from shadcn/ui new-york-v4; see styles/shadcn-upstream-LICENSE.md.
"use client"

import * as React from "react"
import { cn } from "./utils.js"
import * as ProgressPrimitive from "@radix-ui/react-progress"

function Progress({
  className,
  value,
  max = 100,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100
  const current = typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= safeMax ? value : null
  const percent = current === null ? 0 : (current / safeMax) * 100
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={current}
      max={safeMax}
      className={cn(
        "relative h-2 w-full overflow-hidden rounded-full bg-primary/20",
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="h-full w-full flex-1 bg-primary transition-all"
        style={{ transform: `translateX(-${100 - percent}%)` }}
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress }
