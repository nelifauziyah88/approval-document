import * as React from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  required?: boolean;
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
      required = false,
      error,
      rightElement,
      containerClassName = "",
      labelClassName = "",
      className = "",
      type = "text",
      readOnly,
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
            className={`mb-1.5 block text-sm leading-tight text-[#1E44B8] ${
              /\bfont-(?:thin|extralight|light|normal|medium|semibold|bold|extrabold|black)\b/.test(
                labelClassName
              )
                ? ""
                : "font-medium"
            } ${labelClassName}`.trim()}
          >
            {label}
            {required ? <span className="ml-0.5 text-red-500">*</span> : null}
          </label>
        ) : null}

        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            type={type}
            readOnly={readOnly}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? errorId : undefined}
            className={`h-[42px] w-full rounded-[5px] border px-3.5 text-sm transition-colors placeholder:text-[13px] placeholder:text-[#C5C9D0] focus:outline-none focus:ring-2 ${
              readOnly
                ? "cursor-default border-slate-300 bg-slate-200/75 text-slate-600"
                : "bg-white text-[#111827]"
            } ${rightElement ? "pr-10" : ""} ${
              error
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
                : readOnly
                  ? "border-slate-300 focus:border-slate-400 focus:ring-slate-200/40"
                  : "border-[#7A96C2] focus:border-[#003EFF] focus:ring-[#003EFF]/15"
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
