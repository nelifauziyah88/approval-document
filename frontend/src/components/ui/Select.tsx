import * as React from "react";

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  required?: boolean;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
  containerClassName?: string;
  labelClassName?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      id,
      label,
      required = false,
      error,
      options,
      placeholder,
      containerClassName = "",
      labelClassName = "",
      className = "",
      disabled,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const selectId = id ?? generatedId;
    const errorId = `${selectId}-error`;

    return (
      <div className={`w-full ${containerClassName}`.trim()}>
        {label ? (
          <label
            htmlFor={selectId}
            className={`mb-1.5 block text-sm leading-tight text-[#505358] ${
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
          <select
            ref={ref}
            id={selectId}
            disabled={disabled}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? errorId : undefined}
            className={`h-[42px] w-full appearance-none rounded-[5px] border px-3.5 pr-9 text-sm transition-colors focus:outline-none focus:ring-2 ${
              disabled
                ? "cursor-not-allowed border-slate-300 bg-slate-200/75 text-[#505358]"
                : "cursor-pointer bg-white text-[#505358]"
            } ${
              error
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
                : "border-[#7A96C2] focus:border-[#003EFF] focus:ring-[#003EFF]/15"
            } ${className}`.trim()}
            {...props}
          >
            {placeholder ? <option value="">{placeholder}</option> : null}
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-slate-500">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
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

Select.displayName = "Select";
