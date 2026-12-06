import Link from "next/link";
import * as React from "react";

export interface RequestorSubNavbarProps {
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
}

export function RequestorSubNavbar({
  onToggleSidebar,
  isSidebarOpen,
}: RequestorSubNavbarProps) {
  return (
    <nav
      aria-label="Module navigation"
      className="flex h-11 w-full items-center bg-gradient-to-r from-[#0045D8] via-[#0B55EC] to-[#1262FF] px-4 text-white shadow-xs sm:px-6 lg:px-8"
    >
      <div className="flex items-center gap-3 text-[13px]">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar navigation"
          aria-expanded={isSidebarOpen}
          className="inline-flex cursor-pointer items-center justify-center rounded-md p-1.5 text-white/95 transition-colors hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-[18px] w-[18px]"
          >
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
        </button>

        <Link
          href="/requestor"
          className="font-medium text-white/95 transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          Approval Document
        </Link>
      </div>
    </nav>
  );
}
