import * as React from "react";
import type { AdminStatusType } from "../data/dashboardData";

interface StatusBadgeConfig {
  bgClass: string;
  iconColorClass: string;
}

const STATUS_STYLE_MAP: Record<AdminStatusType, StatusBadgeConfig> = {
  total: {
    bgClass: "bg-[#EFF4FF]",
    iconColorClass: "text-[#003EFF]",
  },
  pending: {
    bgClass: "bg-[#FEF9E7]",
    iconColorClass: "text-[#D99B00]",
  },
  approved: {
    bgClass: "bg-[#ECFDF3]",
    iconColorClass: "text-[#16A34A]",
  },
  rejected: {
    bgClass: "bg-[#FEF2F2]",
    iconColorClass: "text-[#EF4444]",
  },
};

function renderStatusGlyph(status: AdminStatusType) {
  switch (status) {
    case "total":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M16 13H8" />
          <path d="M16 17H8" />
        </svg>
      );
    case "pending":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case "approved":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "rejected":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="m15 9-6 6" />
          <path d="m9 9 6 6" />
        </svg>
      );
  }
}

export interface AdminStatusBadgeProps {
  status: AdminStatusType;
  size?: "sm" | "md";
}

export function AdminStatusBadge({
  status,
  size = "sm",
}: AdminStatusBadgeProps) {
  const style = STATUS_STYLE_MAP[status];
  const sizeClass = size === "md" ? "h-8 w-8 rounded-lg" : "h-7 w-7 rounded-md";

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ${sizeClass} ${style.bgClass} ${style.iconColorClass}`}
    >
      {renderStatusGlyph(status)}
    </span>
  );
}
