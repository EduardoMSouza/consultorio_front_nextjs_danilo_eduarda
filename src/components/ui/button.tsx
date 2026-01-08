// src/components/ui/button.tsx
import * as React from "react"
import { gsap } from "gsap"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'default' | 'outline' | 'ghost' | 'destructive' | 'secondary'
    size?: 'default' | 'sm' | 'lg' | 'icon'
    loading?: boolean
    children: React.ReactNode
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'default', size = 'default', loading, children, disabled, ...props }, ref) => {
        const buttonRef = React.useRef<HTMLButtonElement>(null)
        const [isMounted, setIsMounted] = React.useState(false)

        React.useImperativeHandle(ref, () => buttonRef.current!)

        React.useEffect(() => {
            setIsMounted(true)
        }, [])

        React.useEffect(() => {
            if (!isMounted || !buttonRef.current) return

            const button = buttonRef.current

            const handleMouseEnter = () => {
                gsap.to(button, {
                    scale: 1.02,
                    duration: 0.2,
                    ease: "power2.out"
                })
            }

            const handleMouseLeave = () => {
                gsap.to(button, {
                    scale: 1,
                    duration: 0.2,
                    ease: "power2.out"
                })
            }

            const handleClick = () => {
                gsap.to(button, {
                    scale: 0.95,
                    duration: 0.1,
                    ease: "power2.out",
                    onComplete: () => {
                        gsap.to(button, {
                            scale: 1,
                            duration: 0.2,
                            ease: "elastic.out(1, 0.5)"
                        })
                    }
                })
            }

            button.addEventListener('mouseenter', handleMouseEnter)
            button.addEventListener('mouseleave', handleMouseLeave)
            button.addEventListener('click', handleClick)

            return () => {
                button.removeEventListener('mouseenter', handleMouseEnter)
                button.removeEventListener('mouseleave', handleMouseLeave)
                button.removeEventListener('click', handleClick)
            }
        }, [isMounted])

        return (
            <button
                ref={buttonRef}
                className={cn(
                    "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    "disabled:pointer-events-none disabled:opacity-50",

                    // Variants
                    variant === 'default' && "bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-600 hover:to-teal-600 shadow-lg shadow-emerald-500/20 dark:shadow-emerald-500/10",
                    variant === 'outline' && "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
                    variant === 'ghost' && "hover:bg-accent hover:text-accent-foreground",
                    variant === 'destructive' && "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-lg shadow-destructive/20",
                    variant === 'secondary' && "bg-secondary text-secondary-foreground hover:bg-secondary/80",

                    // Sizes
                    size === 'default' && "h-10 px-4 py-2 text-sm",
                    size === 'sm' && "h-9 px-3 text-xs rounded-lg",
                    size === 'lg' && "h-11 px-8 text-base rounded-xl",
                    size === 'icon' && "h-10 w-10 p-0",

                    className
                )}
                disabled={disabled || loading}
                {...props}
            >
                {loading ? (
                    <>
                        <svg
                            className="animate-spin h-4 w-4"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                        >
                            <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                            />
                            <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                        </svg>
                        {size !== 'icon' && <span>Carregando...</span>}
                    </>
                ) : (
                    children
                )}
            </button>
        )
    }
)

Button.displayName = "Button"

export { Button, type ButtonProps }