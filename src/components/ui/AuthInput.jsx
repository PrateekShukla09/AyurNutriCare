import React from 'react';
import { cn } from "@/lib/utils";

const Input = React.forwardRef(({ className, type, label, error, ...props }, ref) => {
    return (
        <div className="w-100 mb-3">
            {label && (
                <label className="form-label text-muted small fw-medium">
                    {label}
                </label>
            )}
            <input
                type={type}
                className={cn(
                    "form-control",
                    error && "is-invalid",
                    className
                )}
                ref={ref}
                {...props}
            />
            {error && <div className="invalid-feedback">{error}</div>}
        </div>
    );
});
Input.displayName = "Input";

export { Input };
