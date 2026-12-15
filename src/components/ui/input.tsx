import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({
  className,
  type,
  iconLeft,
  iconRight,
  ...props
}: React.ComponentProps<"input"> & {
  /** Icon rendered inside the input on the left */
  iconLeft?: React.ReactNode
  /** Icon (or interactive element) rendered inside the input on the right */
  iconRight?: React.ReactNode
}) {
  const input = (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        iconLeft && "pl-9",
        iconRight && "pr-9",
        className
      )}
      {...props}
    />
  )

  if (!iconLeft && !iconRight) {
    return input
  }

  return (
    <div data-slot="input-wrapper" className="relative w-full">
      {iconLeft && (
        <span
          data-slot="input-icon-left"
          aria-hidden
          className="pointer-events-none absolute left-3 top-1/2 flex -translate-y-1/2 items-center text-muted-foreground"
        >
          {iconLeft}
        </span>
      )}
      {input}
      {iconRight && (
        <span
          data-slot="input-icon-right"
          className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center"
        >
          {iconRight}
        </span>
      )}
    </div>
  )
}

export { Input }
