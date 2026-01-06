import * as React from "react"
import { cn } from "@/lib/utils"

export interface RetroButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

const RetroButton = React.forwardRef<HTMLButtonElement, RetroButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    
    const variants = {
      primary: "bg-primary text-primary-foreground border-b-4 border-r-4 border-primary/50 active:border-0 active:translate-y-1 active:translate-x-1",
      secondary: "bg-secondary text-secondary-foreground border-b-4 border-r-4 border-secondary/50 active:border-0 active:translate-y-1 active:translate-x-1",
      danger: "bg-destructive text-destructive-foreground border-b-4 border-r-4 border-destructive/50 active:border-0 active:translate-y-1 active:translate-x-1",
    };

    const sizes = {
      sm: "px-3 py-1 text-xs font-bold uppercase tracking-wider",
      md: "px-6 py-3 text-sm font-bold uppercase tracking-wider",
      lg: "px-8 py-4 text-base font-black uppercase tracking-widest",
    };

    return (
      <button
        className={cn(
          "relative transition-all duration-75 font-retro focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-white",
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
RetroButton.displayName = "RetroButton"

export { RetroButton }
