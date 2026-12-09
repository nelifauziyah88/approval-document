import * as React from "react";

export interface DocumentFormatIconProps {
  format: "docx" | "pdf";
  className?: string;
}

export function DocumentFormatIcon({
  format,
  className = "h-5 w-5",
}: DocumentFormatIconProps) {
  if (format === "docx") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        fill="none"
        className={className}
      >
        <path
          d="M10 3h13l6 6v19a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.2"
        />
        <path d="M23 3v6h6l-6-6Z" fill="#DCE8FF" />
        <rect x="16" y="11" width="9" height="2" rx="1" fill="#41A5EE" />
        <rect x="16" y="15.5" width="9" height="2" rx="1" fill="#2B7CD3" />
        <rect x="16" y="20" width="9" height="2" rx="1" fill="#185ABD" />
        <rect x="16" y="24.5" width="7" height="2" rx="1" fill="#103F91" />
        <rect x="2" y="8" width="15" height="16" rx="2.5" fill="#185ABD" />
        <path
          d="M5.2 12.2h1.9l1.2 5.4 1.4-5.4h1.6l1.4 5.4 1.2-5.4h1.9l-2.1 8h-1.8l-1.4-5.2-1.4 5.2H7.3l-2.1-8Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      className={className}
    >
      <path
        d="M6 3h14l6 6v19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
        fill="#FFFFFF"
        stroke="#CBD5E1"
        strokeWidth="1.2"
      />
      <path d="M20 3v6h6l-6-6Z" fill="#FECACA" />
      <path
        d="M15.4 10.2c-.5 0-.8.5-.7 1.3.2 1.2 1 3 1.9 4.5-.6 1.5-1.5 3.1-2.4 4.1-1.3.4-3.1 1.1-3.4 2-.3.7.3 1.3 1 1.3 1 0 2-.9 2.9-2.4 1.1-.4 2.5-.8 3.8-1 1 .8 2.1 1.4 2.9 1.4.8 0 1.3-.5 1.3-1.1 0-.7-.8-1.1-1.9-1.1-.8 0-1.6.2-2.4.4-.8-.9-1.6-2-2.1-3.1.5-1.4.9-2.8.9-3.9 0-1-.4-1.4-.9-1.4Zm.2 7.2c.4.8.9 1.6 1.5 2.2-.9.2-1.8.5-2.5.8.4-.9.7-1.9 1-3Z"
        fill="#DC2626"
      />
      <rect x="2" y="21" width="28" height="8" rx="1.8" fill="#DC2626" />
      <path
        d="M10.1 27.2v-4.4h1.7c1 0 1.6.5 1.6 1.4s-.6 1.4-1.6 1.4h-.7v1.6h-1Zm1-2.4h.6c.4 0 .7-.2.7-.6s-.3-.6-.7-.6h-.6v1.2Zm3.3 2.4v-4.4h1.5c1.3 0 2.1.8 2.1 2.2s-.8 2.2-2.1 2.2h-1.5Zm1-.9h.5c.7 0 1.1-.5 1.1-1.3s-.4-1.3-1.1-1.3h-.5v2.6Zm3.6.9v-4.4h3v.8h-2v1h1.7v.8H20v1.8h-1Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
