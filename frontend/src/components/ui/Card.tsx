import * as React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  icon?: React.ReactNode;
  headerClassName?: string;
}

export function Card({
  title,
  icon,
  children,
  className = "",
  headerClassName = "",
  ...props
}: CardProps) {
  return (
    <section
      className={`rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-6 ${className}`.trim()}
      {...props}
    >
      {title ? (
        <div
          className={`mb-4 flex items-center gap-2 text-[#003EFF] ${headerClassName}`.trim()}
        >
          {icon ? <span className="shrink-0">{icon}</span> : null}
          <h2 className="text-[15px] font-semibold tracking-tight">{title}</h2>
        </div>
      ) : null}

      {children}
    </section>
  );
}
