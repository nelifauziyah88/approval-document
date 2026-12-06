import * as React from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  rightElement?: React.ReactNode;
  containerClassName?: string;
  labelClassName?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      id,
      label,
      error,
      rightElement,
      containerClassName = "",
      labelClassName = "",
      className = "",
      type = "text",
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;

    return (
      <div className={`w-full ${containerClassName}`.trim()}>
        {label ? (
          <label
            htmlFor={inputId}
            className={`mb-1.5 block text-sm font-medium leading-tight text-[#1E44B8] ${labelClassName}`.trim()}
          >
            {label}
          </label>
        ) : null}

        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            type={type}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? errorId : undefined}
            className={`h-[42px] w-full rounded-[5px] border bg-white px-3.5 text-sm text-[#111827] transition-colors placeholder:text-[13px] placeholder:text-[#C5C9D0] focus:outline-none focus:ring-2 ${
              rightElement ? "pr-10" : ""
            } ${
              error
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
                : "border-[#7A96C2] focus:border-[#003CFF] focus:ring-[#003CFF]/15"
            } ${className}`.trim()}
            {...props}
          />

          {rightElement ? (
            <div className="absolute inset-y-0 right-0 flex items-center pr-2.5">
              {rightElement}
            </div>
          ) : null}
        </div>

        {error ? (
          <p
            id={errorId}
            role="alert"
            className="mt-1 text-xs font-medium text-red-600"
          >
            {error}
          </p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";
