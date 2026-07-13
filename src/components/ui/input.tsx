import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        // A macOS text field is a recessed well, not a transparent box: it stays
        // visibly distinct from whatever surface it sits on (card, canvas, or
        // the sidebar rail). Light fields are the white paper of
        // textBackgroundColor; dark fields sink below their surface.
        "h-9 w-full min-w-0 rounded-md border border-input bg-card px-2.5 py-1 text-base shadow-[inset_0_1px_1px_rgb(0_0_0/0.04)] transition-[color,box-shadow,border-color] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-black/25 dark:shadow-[inset_0_1px_1px_rgb(0_0_0/0.20)] dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    />
  )
}

export { Input }
