import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const chipVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      tone: {
        default: "bg-stone-100 text-stone-900 hover:bg-stone-200",
        warning: "bg-amber-100 text-amber-800 hover:bg-amber-200",
        success: "bg-green-100 text-green-800 hover:bg-green-200",
        error: "bg-red-100 text-red-800 hover:bg-red-200",
      },
    },
    defaultVariants: {
      tone: "default",
    },
  }
)

export interface ChipProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof chipVariants> {
  label: string
}

function Chip({ className, tone, label, ...props }: ChipProps) {
  return (
    <div className={cn(chipVariants({ tone }), className)} {...props}>
      {label}
    </div>
  )
}

export { Chip, chipVariants }
export default Chip