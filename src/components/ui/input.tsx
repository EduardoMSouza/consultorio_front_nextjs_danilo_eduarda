// src/components/ui/input.tsx
import * as React from "react"
import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string
    icon?: LucideIcon
    error?: string
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, label, icon: Icon, error, ...props }, ref) => {
        return (
            <div className="space-y-2">
                {label && (
                    <label className="text-sm font-medium text-white/70">
                        {label}
                    </label>
                )}
                <div className="relative">
                    {Icon && (
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40">
                            <Icon className="w-5 h-5" />
                        </div>
                    )}
                    <input
                        type={type}
                        className={cn(
                            "flex h-12 w-full rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm px-4 py-3 text-base text-white shadow-sm transition-all",
                            "placeholder:text-white/30",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/20 focus-visible:border-emerald-500/50",
                            "disabled:cursor-not-allowed disabled:opacity-50",
                            Icon && "pl-12",
                            error && "border-red-500/50 focus-visible:ring-red-500/20 focus-visible:border-red-500/50",
                            className
                        )}
                        ref={ref}
                        {...props}
                    />
                </div>
                {error && (
                    <p className="text-sm text-red-400 flex items-center gap-2">
                        <span className="w-1 h-1 bg-red-400 rounded-full"></span>
                        {error}
                    </p>
                )}
            </div>
        )
    }
)

Input.displayName = "Input"

export { Input }