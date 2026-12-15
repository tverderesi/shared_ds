// Adapted from shadcn/ui new-york-v4; see styles/shadcn-upstream-LICENSE.md.
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "./utils.js"

const alertVariants = cva(
  "relative grid w-full grid-cols-[0_1fr] items-start gap-y-0.5 rounded-lg border shadow-[var(--ds-alert-shadow,0_0_transparent)] px-4 py-3 text-sm has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] has-[>svg]:gap-x-3 [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current",
  {
    variants: {
      intent: {
        default: "bg-card text-card-foreground",
        destructive:
          "bg-card text-[color:var(--ds-alert-danger-ink,var(--destructive))] *:data-[slot=alert-description]:text-[color:var(--ds-alert-danger-ink,color-mix(in_oklab,var(--destructive)_90%,transparent))] [&>svg]:text-current",
      },
    },
    defaultVariants: {
      intent: "default",
    },
  }
)

function Alert({
  className,
  intent,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ intent }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-2 grid justify-items-start gap-1 text-sm text-muted-foreground [&_p]:leading-relaxed",
        className
      )}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription }
