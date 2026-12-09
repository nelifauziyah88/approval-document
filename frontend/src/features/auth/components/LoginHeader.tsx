import * as React from "react";

export interface LoginHeaderProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export function LoginHeader({
  title = "Sign In To Portal",
  subtitle,
  className = "",
}: LoginHeaderProps) {
  return (
    <header className={`text-center ${className}`.trim()}>
      <h1 className="text-[26px] font-bold tracking-[-0.015em] text-[#003EFF] sm:text-[28px]">
        {title}
      </h1>
      {subtitle ? (
        <p className="mt-1.5 text-[15px] text-slate-500">{subtitle}</p>
      ) : null}
    </header>
  );
}
