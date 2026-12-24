"use client";

import * as React from "react";
import { AdminShell } from "../components/AdminShell";
import {
  DOCUMENT_ACTIVITY_PAGE_SIZE,
  DOCUMENT_ACTIVITY_STATUS_OPTIONS,
  DOCUMENT_ACTIVITY_TYPE_OPTIONS,
  INITIAL_DOCUMENT_ACTIVITIES,
  type AdminDocumentActivityItem,
  type DocumentActivityStatus,
} from "./documentActivityData";
import { DocumentActivityDetailModal } from "./DocumentActivityDetailModal";
import { DocumentActivityTable } from "./DocumentActivityTable";

export function DocumentActivityView() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [documentTypeFilter, setDocumentTypeFilter] = React.useState("all");
  const [statusFilter, setStatusFilter] = React.useState<
    "all" | DocumentActivityStatus
  >("all");
  const [dateFilter, setDateFilter] = React.useState("");
  const [currentPage, setCurrentPage] = React.useState(1);
  const [selectedActivity, setSelectedActivity] =
    React.useState<AdminDocumentActivityItem | null>(null);

  const handleCloseDetail = React.useCallback(() => {
    setSelectedActivity(null);
  }, []);

  const hasActiveFilters = Boolean(
    searchQuery.trim() ||
      documentTypeFilter !== "all" ||
      statusFilter !== "all" ||
      dateFilter
  );

  const filteredActivities = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return INITIAL_DOCUMENT_ACTIVITIES.filter((item) => {
      if (
        documentTypeFilter !== "all" &&
        item.documentType !== documentTypeFilter
      ) {
        return false;
      }

      if (statusFilter !== "all" && item.status !== statusFilter) {
        return false;
      }

      if (dateFilter && item.dateIso !== dateFilter) {
        return false;
      }

      if (query) {
        const matches =
          item.requestor.toLowerCase().includes(query) ||
          item.documentNumber.toLowerCase().includes(query) ||
          item.documentTitle.toLowerCase().includes(query) ||
          item.documentType.toLowerCase().includes(query) ||
          item.activity.toLowerCase().includes(query) ||
          item.remarks.toLowerCase().includes(query);
        if (!matches) {
          return false;
        }
      }

      return true;
    });
  }, [searchQuery, documentTypeFilter, statusFilter, dateFilter]);

  const totalItems = filteredActivities.length;
  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / DOCUMENT_ACTIVITY_PAGE_SIZE)
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * DOCUMENT_ACTIVITY_PAGE_SIZE;
  const paginatedItems = filteredActivities.slice(
    startIndex,
    startIndex + DOCUMENT_ACTIVITY_PAGE_SIZE
  );
  const showingStart = totalItems === 0 ? 0 : startIndex + 1;
  const showingEnd = Math.min(
    startIndex + DOCUMENT_ACTIVITY_PAGE_SIZE,
    totalItems
  );

  const handleResetFilters = () => {
    setSearchQuery("");
    setDocumentTypeFilter("all");
    setStatusFilter("all");
    setDateFilter("");
    setCurrentPage(1);
  };

  return (
    <AdminShell activeRoute="document-activity">
      {/* Page Header */}
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-[22px] font-bold tracking-tight text-slate-900">
              Document Activity
            </h1>
            <span className="inline-flex items-center rounded-full bg-[#003EFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#003EFF] ring-1 ring-[#003EFF]/25 ring-inset">
              Activity Log
            </span>
          </div>
          <p className="mt-0.5 text-[13px] text-[#505358]">
            Monitor the status and activity history of documents within the
            system.
          </p>
        </div>

        {hasActiveFilters ? (
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex h-9.5 shrink-0 cursor-pointer items-center justify-center gap-1.5 self-start rounded-lg border border-slate-300 bg-white px-3.5 text-[12.5px] font-semibold text-[#505358] transition-colors hover:bg-slate-50 hover:text-slate-900 sm:self-auto"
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
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            <span>Reset Filters</span>
          </button>
        ) : null}
      </div>

      {/* Activity Directory Card */}
      <section
        aria-label="Document activity history"
        className="rounded-xl border border-slate-200/85 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-6"
      >
        <div>
          <h2 className="text-[16px] font-bold text-slate-900">
            Activity History
          </h2>
          <p className="mt-0.5 text-[12.5px] text-[#505358]">
            Track submissions, reviews, approvals, and rejections across all
            document types.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mt-4 mb-4 grid grid-cols-1 gap-2.5 md:grid-cols-2 xl:grid-cols-12">
          {/* Search Input */}
          <div className="relative md:col-span-2 xl:col-span-5">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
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
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </span>

            <input
              type="text"
              aria-label="Search requestor or document"
              placeholder="Search requestor or document..."
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setCurrentPage(1);
              }}
              className="h-9.5 w-full rounded-lg border border-slate-300 bg-white pr-8 pl-9 text-[13px] text-[#505358] placeholder:text-[12.5px] placeholder:text-slate-400 transition-colors focus:border-[#003EFF] focus:outline-none focus:ring-2 focus:ring-[#003EFF]/15"
            />

            {searchQuery ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-2.5 text-slate-400 hover:text-[#505358]"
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
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            ) : null}
          </div>

          {/* Document Type Filter */}
          <div className="relative xl:col-span-3">
            <select
              aria-label="Filter by document type"
              value={documentTypeFilter}
              onChange={(event) => {
                setDocumentTypeFilter(event.target.value);
                setCurrentPage(1);
              }}
              className="h-9.5 w-full cursor-pointer appearance-none rounded-lg border border-slate-300 bg-white pr-8 pl-3 text-[12.5px] font-medium text-[#505358] transition-colors hover:border-slate-400 focus:border-[#003EFF] focus:outline-none focus:ring-2 focus:ring-[#003EFF]/15"
            >
              <option value="all">All Document Types</option>
              {DOCUMENT_ACTIVITY_TYPE_OPTIONS.map((typeOption) => (
                <option key={typeOption} value={typeOption}>
                  {typeOption}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>

          {/* Status Filter */}
          <div className="relative xl:col-span-2">
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(
                  event.target.value as "all" | DocumentActivityStatus
                );
                setCurrentPage(1);
              }}
              className="h-9.5 w-full cursor-pointer appearance-none rounded-lg border border-slate-300 bg-white pr-8 pl-3 text-[12.5px] font-medium text-[#505358] transition-colors hover:border-slate-400 focus:border-[#003EFF] focus:outline-none focus:ring-2 focus:ring-[#003EFF]/15"
            >
              <option value="all">All Status</option>
              {DOCUMENT_ACTIVITY_STATUS_OPTIONS.map((statusOption) => (
                <option key={statusOption} value={statusOption}>
                  {statusOption}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>

          {/* Date Filter */}
          <div className="relative xl:col-span-2">
            <input
              type="date"
              aria-label="Filter by date"
              value={dateFilter}
              onChange={(event) => {
                setDateFilter(event.target.value);
                setCurrentPage(1);
              }}
              className="h-9.5 w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-[12.5px] font-medium text-[#505358] transition-colors hover:border-slate-400 focus:border-[#003EFF] focus:outline-none focus:ring-2 focus:ring-[#003EFF]/15"
            />
          </div>
        </div>

        <DocumentActivityTable
          items={paginatedItems}
          startIndex={startIndex}
          selectedId={selectedActivity?.id ?? null}
          onViewDetail={setSelectedActivity}
        />

        {/* Pagination Footer */}
        <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-[12.5px] text-[#505358] tabular-nums">
            {totalItems === 0
              ? "Showing 0 document activities"
              : `Showing ${showingStart}\u2013${showingEnd} of ${totalItems} activities`}
          </p>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safeCurrentPage <= 1}
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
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

            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
              (page) => {
                const isActive = page === safeCurrentPage;
                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-[6px] border px-2 text-[12.5px] font-medium transition-colors ${
                      isActive
                        ? "border-[#003EFF] bg-[#003EFF] text-white"
                        : "border-slate-300 bg-white text-[#505358] hover:bg-slate-50"
                    }`}
                  >
                    {page}
                  </button>
                );
              }
            )}

            <button
              type="button"
              disabled={safeCurrentPage >= totalPages}
              onClick={() =>
                setCurrentPage((prev) => Math.min(totalPages, prev + 1))
              }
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
        </div>
      </section>

      {/* Activity Detail Popup Modal */}
      {selectedActivity ? (
        <DocumentActivityDetailModal
          item={selectedActivity}
          onClose={handleCloseDetail}
        />
      ) : null}
    </AdminShell>
  );
}
