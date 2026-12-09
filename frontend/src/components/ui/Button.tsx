import * as React from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  isLoading?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#003EFF] text-white hover:bg-[#0033D6] active:bg-[#0029AD] focus-visible:ring-[#003EFF]/35",
  secondary:
    "border border-[#7A96C2] bg-white text-[#1E293B] hover:bg-slate-50 active:bg-slate-100 focus-visible:ring-slate-300",
  ghost:
    "bg-transparent text-[#003EFF] hover:bg-blue-50 active:bg-blue-100 focus-visible:ring-blue-200",
  danger:
    "bg-[#E61919] text-white hover:bg-[#CC1414] active:bg-[#B31010] focus-visible:ring-red-500/35",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-[40px] px-8 text-sm",
  lg: "h-12 px-9 text-base",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      fullWidth = false,
      isLoading = false,
      disabled,
      className = "",
      type = "button",
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        className={`inline-flex cursor-pointer items-center justify-center rounded-[7px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-60 ${
          VARIANT_CLASSES[variant]
        } ${SIZE_CLASSES[size]} ${fullWidth ? "w-full" : ""} ${className}`.trim()}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
