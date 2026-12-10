"use client";

import * as React from "react";
import { PAGE_SIZE_OPTIONS } from "./mySubmissionData";

export interface MySubmissionPaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

type PaginationToken = number | "ellipsis-left" | "ellipsis-right";

function buildPaginationTokens(
  currentPage: number,
  totalPages: number
): PaginationToken[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, idx) => idx + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "ellipsis-right", totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      "ellipsis-left",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    "ellipsis-left",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis-right",
    totalPages,
  ];
}

export function MySubmissionPagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: MySubmissionPaginationProps) {
  const startEntry = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endEntry = Math.min(currentPage * pageSize, totalItems);
  const displayedCount = totalItems === 0 ? 0 : endEntry - startEntry + 1;
  const pageTokens = buildPaginationTokens(currentPage, totalPages);

  return (
    <div className="mt-4 grid grid-cols-1 items-center justify-items-center gap-3 md:grid-cols-3">
      <p className="text-[12.5px] text-[#505358] md:justify-self-start">
        Displaying {displayedCount} of {totalItems} Entries
      </p>

      <div className="flex flex-wrap items-center justify-center gap-1.5 md:justify-self-center">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Previous page"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[6px] border border-slate-300 bg-white text-[#505358] transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        {pageTokens.map((token) => {
          if (token === "ellipsis-left" || token === "ellipsis-right") {
            return (
              <span
                key={token}
                aria-hidden="true"
                className="inline-flex h-8 min-w-6 items-center justify-center text-[13px] font-semibold tracking-wider text-slate-900 select-none"
              >
                &hellip;
              </span>
            );
          }

          const isActive = token === currentPage;

          return (
            <button
              key={token}
              type="button"
              onClick={() => onPageChange(token)}
              aria-current={isActive ? "page" : undefined}
              className={`inline-flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-[6px] border px-2 text-[12.5px] font-medium transition-colors ${
                isActive
                  ? "border-[#003EFF] bg-[#003EFF] text-white"
                  : "border-slate-300 bg-white text-[#505358] hover:bg-slate-50"
              }`}
            >
              {token}
            </button>
          );
        })}

        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          aria-label="Next page"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[6px] border border-slate-300 bg-white text-[#505358] transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      <div className="flex items-center gap-2 text-[12.5px] text-[#505358] md:justify-self-end">
        <span>Show</span>
        <div className="relative">
          <select
            aria-label="Rows per page"
            value={String(pageSize)}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
            className="h-8 cursor-pointer appearance-none rounded-[6px] border border-slate-300 bg-white pr-7 pl-2.5 text-[12.5px] font-medium text-slate-900 focus:border-[#003EFF] focus:outline-none"
          >
            {PAGE_SIZE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 text-[#505358]">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
            >
              <path d="m7 15 5 5 5-5" />
              <path d="m7 9 5-5 5 5" />
            </svg>
          </span>
        </div>
        <span>per page</span>
      </div>
    </div>
  );
}
