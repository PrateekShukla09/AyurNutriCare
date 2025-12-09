import React from 'react';
import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";

const Button = React.forwardRef(({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"

    const variants = {
        default: "btn btn-primary shadow-sm",
        destructive: "btn btn-danger",
        outline: "btn btn-outline-secondary",
        secondary: "btn btn-secondary",
        ghost: "btn btn-link text-decoration-none text-dark",
        link: "btn btn-link",
        social: "btn btn-light border shadow-sm",
    }

    const sizes = {
        default: "px-4 py-2",
        sm: "btn-sm px-3",
        lg: "btn-lg px-5",
        icon: "p-2",
    }

    return (
        <button
            className={cn(
                "d-inline-flex align-items-center justify-content-center gap-2 transition-all",
                variants[variant],
                sizes[size],
                className
            )}
            ref={ref}
            {...props}
        />
    );
});
Button.displayName = "Button";

export { Button };
