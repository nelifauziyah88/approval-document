"use client";

import { useRouter } from "next/navigation";
import * as React from "react";
import { RequestorShell } from "../components/RequestorShell";
import { MySubmissionPagination } from "../my-submission/MySubmissionPagination";
import {
  DOCUMENT_TYPE_CONFIGS,
  type DocumentTypeKey,
} from "../upload-document/constants";
import {
  REJECTED_DOCUMENTS_DATA,
  type RejectedDocumentItem,
  type RejectedFilterValues,
} from "./rejectedDocumentsData";
import { RejectedDocumentsFilters } from "./RejectedDocumentsFilters";
import { RejectedDocumentsTable } from "./RejectedDocumentsTable";

export interface RejectedDocumentsViewProps {
  documentType: DocumentTypeKey;
}

const DEFAULT_FILTERS: RejectedFilterValues = {
  department: "",
  relatedProject: "",
  status: "",
};

function RejectedDocumentsContent({ documentType }: RejectedDocumentsViewProps) {
  const router = useRouter();

  const categoryItems = React.useMemo(
    () =>
      REJECTED_DOCUMENTS_DATA.filter(
        (item) => item.documentType === documentType
      ),
    [documentType]
  );

  const [draftFilters, setDraftFilters] =
    React.useState<RejectedFilterValues>(DEFAULT_FILTERS);
  const [appliedFilters, setAppliedFilters] =
    React.useState<RejectedFilterValues>(DEFAULT_FILTERS);

  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const [tableSearch, setTableSearch] = React.useState("");
  const [actionNotice, setActionNotice] = React.useState<string | null>(null);

  const filteredItems = React.useMemo(() => {
    const tableQuery = tableSearch.trim().toLowerCase();

    return categoryItems.filter((item) => {
      if (
        tableQuery &&
        !item.documentNumber.toLowerCase().includes(tableQuery) &&
        !item.documentName.toLowerCase().includes(tableQuery) &&
        !item.revision.toLowerCase().includes(tableQuery) &&
        !item.rejectedBy.toLowerCase().includes(tableQuery) &&
        !item.requestor.toLowerCase().includes(tableQuery) &&
        !item.status.toLowerCase().includes(tableQuery)
      ) {
        return false;
      }

      if (
        appliedFilters.department &&
        item.department !== appliedFilters.department
      ) {
        return false;
      }

      if (
        appliedFilters.relatedProject &&
        item.relatedProject !== appliedFilters.relatedProject
      ) {
        return false;
      }

      if (appliedFilters.status && item.status !== appliedFilters.status) {
        return false;
      }

      return true;
    });
  }, [categoryItems, appliedFilters, tableSearch]);

  const totalItems = filteredItems.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedItems = React.useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * pageSize;
    return filteredItems.slice(startIndex, startIndex + pageSize);
  }, [filteredItems, safeCurrentPage, pageSize]);

  const handleFilter = () => {
    setAppliedFilters(draftFilters);
    setCurrentPage(1);
    setActionNotice(null);
  };

  const handleResetFilters = () => {
    setDraftFilters(DEFAULT_FILTERS);
    setAppliedFilters(DEFAULT_FILTERS);
    setTableSearch("");
    setCurrentPage(1);
    setActionNotice(null);
  };

  const canResetFilters = Boolean(
    draftFilters.department ||
      draftFilters.relatedProject ||
      draftFilters.status ||
      appliedFilters.department ||
      appliedFilters.relatedProject ||
      appliedFilters.status ||
      tableSearch.trim()
  );

  const handlePageSizeChange = (nextSize: number) => {
    setPageSize(nextSize);
    setCurrentPage(1);
  };

  const handleViewDetail = (item: RejectedDocumentItem) => {
    router.push(
      `/requestor/${item.documentType}/rejected/detail?id=${encodeURIComponent(item.id)}`
    );
  };

  const handleDownloadFile = (
    item: RejectedDocumentItem,
    format: "docx" | "pdf"
  ) => {
    const fileName = `${item.documentName.replace(/\s+/g, "_")}_${item.revision}.${format}`;
    setActionNotice(
      `Prepared ${format.toUpperCase()} download preview for "${fileName}".`
    );
  };

  return (
    <div>
      <div className="mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-[22px] font-bold tracking-tight text-slate-900">
            Rejected Document
          </h1>
          <span className="inline-flex items-center rounded-full bg-[#003EFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#003EFF] ring-1 ring-[#003EFF]/25 ring-inset">
            {DOCUMENT_TYPE_CONFIGS[documentType].label}
          </span>
        </div>
        <p className="mt-0.5 text-[13px] text-[#505358]">
          List of documents that were not approved. You can view the rejection
          details and resubmit after making the necessary revisions.
        </p>
      </div>

      <RejectedDocumentsFilters
        values={draftFilters}
        canReset={canResetFilters}
        onChange={setDraftFilters}
        onFilter={handleFilter}
        onReset={handleResetFilters}
      />

      {actionNotice ? (
        <div
          role="status"
          className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2.5 text-[12.5px] text-[#003EFF]"
        >
          <span>{actionNotice}</span>
          <button
            type="button"
            onClick={() => setActionNotice(null)}
            aria-label="Dismiss notice"
            className="cursor-pointer text-xs font-medium underline underline-offset-2"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      <section
        aria-label="Rejected document list"
        className="mt-4 rounded-lg border border-slate-300/80 bg-white p-4 sm:p-5"
      >
        <div className="mb-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-[15px] font-semibold text-slate-900">
            Document List
          </h2>

          <div className="relative w-full sm:w-64">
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
              aria-label="Search rejected document list"
              placeholder="Search document..."
              value={tableSearch}
              onChange={(event) => {
                setTableSearch(event.target.value);
                setCurrentPage(1);
              }}
              className="h-9 w-full rounded-[6px] border border-slate-300 bg-white pr-8 pl-9 text-[13px] text-[#505358] placeholder:text-[12.5px] placeholder:text-slate-400 focus:border-[#003EFF] focus:outline-none focus:ring-2 focus:ring-[#003EFF]/15"
            />

            {tableSearch ? (
              <button
                type="button"
                aria-label="Clear table search"
                onClick={() => {
                  setTableSearch("");
                  setCurrentPage(1);
                }}
                className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-2.5 text-slate-400 hover:text-slate-600"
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
        </div>

        <RejectedDocumentsTable
          items={paginatedItems}
          onViewDetail={handleViewDetail}
          onDownloadFile={handleDownloadFile}
        />

        <MySubmissionPagination
          currentPage={safeCurrentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={handlePageSizeChange}
        />
      </section>
    </div>
  );
}

export function RejectedDocumentsView({
  documentType,
}: RejectedDocumentsViewProps) {
  return (
    <RequestorShell activeRoute={`${documentType}:rejected`}>
      <RejectedDocumentsContent
        key={documentType}
        documentType={documentType}
      />
    </RequestorShell>
  );
}
