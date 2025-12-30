import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'default' | 'outline' | 'ghost' | 'secondary' | 'accent';
    size?: 'sm' | 'default' | 'lg' | 'icon';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'default', size = 'default', ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
                    {
                        'bg-foreground text-background hover:bg-foreground/90': variant === 'default',
                        'bg-primary text-primary-foreground hover:bg-primary/90': variant === 'secondary', // Mapping to our "primary" color which is Pink
                        'bg-accent text-accent-foreground hover:bg-accent/90': variant === 'accent',
                        'border border-input bg-background hover:bg-input hover:text-foreground': variant === 'outline',
                        'hover:bg-input hover:text-foreground': variant === 'ghost',
                        'h-9 px-4 text-sm': size === 'sm',
                        'h-11 px-8': size === 'default',
                        'h-14 px-10 text-lg': size === 'lg',
                        'h-10 w-10': size === 'icon',
                    },
                    className
                )}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";

export { Button };
