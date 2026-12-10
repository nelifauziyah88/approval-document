import * as React from "react";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  showCount?: boolean;
  containerClassName?: string;
  labelClassName?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      id,
      label,
      error,
      showCount = false,
      maxLength,
      value,
      containerClassName = "",
      labelClassName = "",
      className = "",
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const textareaId = id ?? generatedId;
    const errorId = `${textareaId}-error`;
    const currentLength = typeof value === "string" ? value.length : 0;

    return (
      <div className={`w-full ${containerClassName}`.trim()}>
        {label ? (
          <label
            htmlFor={textareaId}
            className={`mb-1.5 block text-sm leading-tight text-[#505358] ${
              /\bfont-(?:thin|extralight|light|normal|medium|semibold|bold|extrabold|black)\b/.test(
                labelClassName
              )
                ? ""
                : "font-medium"
            } ${labelClassName}`.trim()}
          >
            {label}
          </label>
        ) : null}

        <textarea
          ref={ref}
          id={textareaId}
          value={value}
          maxLength={maxLength}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? errorId : undefined}
          className={`min-h-[104px] w-full resize-y rounded-[5px] border bg-white px-3.5 py-2.5 text-sm text-[#505358] transition-colors placeholder:text-[13px] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
              : "border-[#7A96C2] focus:border-[#003EFF] focus:ring-[#003EFF]/15"
          } ${className}`.trim()}
          {...props}
        />

        <div className="mt-1 flex items-center justify-between gap-2">
          {error ? (
            <p
              id={errorId}
              role="alert"
              className="text-xs font-medium text-red-600"
            >
              {error}
            </p>
          ) : (
            <span />
          )}

          {showCount && typeof maxLength === "number" ? (
            <span className="text-xs text-slate-400 tabular-nums">
              {currentLength}/{maxLength}
            </span>
          ) : null}
        </div>
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
