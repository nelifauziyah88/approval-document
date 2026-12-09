"use client";

import { useRouter } from "next/navigation";
import * as React from "react";
import { Button } from "@/components/ui/Button";
import { RequestorShell } from "../components/RequestorShell";
import {
  DOCUMENT_TYPE_CONFIGS,
  type DocumentTypeKey,
} from "../upload-document/constants";
import {
  type SubmissionFilterValues,
  type SubmissionItem,
} from "./mySubmissionData";
import { MySubmissionFilters } from "./MySubmissionFilters";
import { MySubmissionPagination } from "./MySubmissionPagination";
import { MySubmissionTable } from "./MySubmissionTable";
import {
  removeStoredSubmission,
  updateStoredSubmission,
  useSubmissionsStore,
} from "./submissionStore";

export interface MySubmissionViewProps {
  documentType: DocumentTypeKey;
}

const DEFAULT_FILTERS: SubmissionFilterValues = {
  department: "",
  relatedProject: "",
  status: "",
};

function MySubmissionContent({ documentType }: MySubmissionViewProps) {
  const router = useRouter();
  const allSubmissions = useSubmissionsStore();

  const submissions = React.useMemo(
    () => allSubmissions.filter((item) => item.documentType === documentType),
    [allSubmissions, documentType]
  );

  const [draftFilters, setDraftFilters] =
    React.useState<SubmissionFilterValues>(DEFAULT_FILTERS);
  const [appliedFilters, setAppliedFilters] =
    React.useState<SubmissionFilterValues>(DEFAULT_FILTERS);

  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const [tableSearch, setTableSearch] = React.useState("");

  const [pendingDraftAction, setPendingDraftAction] = React.useState<{
    type: "submit" | "cancel";
    item: SubmissionItem;
  } | null>(null);
  const [actionNotice, setActionNotice] = React.useState<string | null>(null);

  const filteredSubmissions = React.useMemo(() => {
    const tableQuery = tableSearch.trim().toLowerCase();

    return submissions.filter((item) => {
      if (
        tableQuery &&
        !item.documentNumber.toLowerCase().includes(tableQuery) &&
        !item.documentName.toLowerCase().includes(tableQuery) &&
        !item.revision.toLowerCase().includes(tableQuery) &&
        !item.currentApprover.toLowerCase().includes(tableQuery) &&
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
  }, [submissions, appliedFilters, tableSearch]);

  const totalItems = filteredSubmissions.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedSubmissions = React.useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * pageSize;
    return filteredSubmissions.slice(startIndex, startIndex + pageSize);
  }, [filteredSubmissions, safeCurrentPage, pageSize]);

  const handleFilter = () => {
    setAppliedFilters(draftFilters);
    setCurrentPage(1);
    setActionNotice(null);
  };

  const handlePageSizeChange = (nextSize: number) => {
    setPageSize(nextSize);
    setCurrentPage(1);
  };

  const handleViewDetail = (item: SubmissionItem) => {
    router.push(
      `/requestor/${item.documentType}/detail?id=${encodeURIComponent(item.id)}`
    );
  };

  const handleUpdateDraft = (item: SubmissionItem) => {
    router.push(
      `/requestor/${item.documentType}/update?id=${encodeURIComponent(item.id)}`
    );
  };

  const handleConfirmDraftAction = () => {
    if (!pendingDraftAction) {
      return;
    }

    const { type, item } = pendingDraftAction;

    if (type === "submit") {
      updateStoredSubmission({
        ...item,
        status: "Pending Approval",
      });
      setActionNotice(
        `Document "${item.documentName}" (${item.documentNumber}) has been submitted and is now Pending Approval.`
      );
    } else {
      removeStoredSubmission(item.id);
      setActionNotice(
        `Draft document "${item.documentName}" (${item.documentNumber}) has been cancelled.`
      );
    }

    setPendingDraftAction(null);
  };

  const handleDownloadFile = (item: SubmissionItem, format: "docx" | "pdf") => {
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
            My Submission
          </h1>
          <span className="inline-flex items-center rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600">
            {DOCUMENT_TYPE_CONFIGS[documentType].label}
          </span>
        </div>
        <p className="mt-0.5 text-[13px] text-slate-500">
          View and track all documents you have submitted. You can check current
          status and approval progress here.
        </p>
      </div>

      <MySubmissionFilters
        values={draftFilters}
        onChange={setDraftFilters}
        onFilter={handleFilter}
      />

      {pendingDraftAction ? (
        <div
          role="alertdialog"
          aria-labelledby="draft-action-title"
          className={`mt-3 flex flex-col justify-between gap-3 rounded-lg border px-4 py-3 sm:flex-row sm:items-center ${
            pendingDraftAction.type === "cancel"
              ? "border-red-200 bg-red-50"
              : "border-[#003EFF]/25 bg-blue-50"
          }`}
        >
          <div>
            <p
              id="draft-action-title"
              className={`text-[13px] font-semibold ${
                pendingDraftAction.type === "cancel"
                  ? "text-red-800"
                  : "text-slate-900"
              }`}
            >
              {pendingDraftAction.type === "submit"
                ? `Submit draft document "${pendingDraftAction.item.documentName}" for approval?`
                : `Cancel draft document "${pendingDraftAction.item.documentName}"?`}
            </p>
            <p
              className={`text-[12px] ${
                pendingDraftAction.type === "cancel"
                  ? "text-red-700"
                  : "text-slate-600"
              }`}
            >
              {pendingDraftAction.type === "submit"
                ? "Status will change from Draft to Pending Approval."
                : "This will remove the draft submission from My Submission."}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setPendingDraftAction(null)}
            >
              Back
            </Button>
            <Button
              type="button"
              variant={
                pendingDraftAction.type === "cancel" ? "danger" : "primary"
              }
              size="sm"
              onClick={handleConfirmDraftAction}
            >
              {pendingDraftAction.type === "submit"
                ? "Confirm Submit"
                : "Confirm Cancel"}
            </Button>
          </div>
        </div>
      ) : null}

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
        aria-label="Document list"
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
              aria-label="Search document list"
              placeholder="Search document..."
              value={tableSearch}
              onChange={(event) => {
                setTableSearch(event.target.value);
                setCurrentPage(1);
              }}
              className="h-9 w-full rounded-[6px] border border-slate-300 bg-white pr-8 pl-9 text-[13px] text-slate-800 placeholder:text-[12.5px] placeholder:text-slate-400 focus:border-[#003EFF] focus:outline-none focus:ring-2 focus:ring-[#003EFF]/15"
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

        <MySubmissionTable
          items={paginatedSubmissions}
          onViewDetail={handleViewDetail}
          onUpdateDraft={handleUpdateDraft}
          onSubmitDraft={(item) => {
            setActionNotice(null);
            setPendingDraftAction({ type: "submit", item });
          }}
          onCancelDraft={(item) => {
            setActionNotice(null);
            setPendingDraftAction({ type: "cancel", item });
          }}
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

export function MySubmissionView({ documentType }: MySubmissionViewProps) {
  return (
    <RequestorShell activeRoute={`${documentType}:my-submission`}>
      <MySubmissionContent key={documentType} documentType={documentType} />
    </RequestorShell>
  );
}
