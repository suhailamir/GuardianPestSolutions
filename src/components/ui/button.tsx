import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-base",
  lg: "h-12 px-8 text-lg",
};

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-500 focus-visible:outline-emerald-600",
  secondary:
    "bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200",
  ghost: "bg-transparent text-emerald-700 hover:bg-emerald-50",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    className,
    type = "button",
    variant = "primary",
    size = "md",
    ...props
  }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex items-center justify-center rounded-full font-semibold transition-colors focus-visible:outline focus-visible:outline-offset-2",
          sizeClasses[size],
          variantClasses[variant],
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";
