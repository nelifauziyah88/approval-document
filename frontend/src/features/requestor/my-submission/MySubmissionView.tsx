"use client";

import * as React from "react";
import { RequestorShell } from "../components/RequestorShell";
import {
  DOCUMENT_TYPE_CONFIGS,
  type DocumentTypeKey,
} from "../upload-document/constants";
import {
  INITIAL_SUBMISSIONS,
  type SubmissionFilterValues,
  type SubmissionItem,
} from "./mySubmissionData";
import { MySubmissionFilters } from "./MySubmissionFilters";
import { MySubmissionPagination } from "./MySubmissionPagination";
import { MySubmissionTable } from "./MySubmissionTable";
import {
  SubmissionDetailModal,
  UpdateDraftModal,
} from "./SubmissionModals";

export interface MySubmissionViewProps {
  documentType: DocumentTypeKey;
}

const DEFAULT_FILTERS: SubmissionFilterValues = {
  search: "",
  department: "",
  relatedProject: "",
  status: "",
};

function MySubmissionContent({ documentType }: MySubmissionViewProps) {
  const [submissions, setSubmissions] = React.useState<SubmissionItem[]>(() =>
    INITIAL_SUBMISSIONS.filter((item) => item.documentType === documentType)
  );

  const [draftFilters, setDraftFilters] =
    React.useState<SubmissionFilterValues>(DEFAULT_FILTERS);
  const [appliedFilters, setAppliedFilters] =
    React.useState<SubmissionFilterValues>(DEFAULT_FILTERS);

  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);

  const [detailItem, setDetailItem] = React.useState<SubmissionItem | null>(
    null
  );
  const [editingItem, setEditingItem] = React.useState<SubmissionItem | null>(
    null
  );
  const [actionNotice, setActionNotice] = React.useState<string | null>(null);

  const filteredSubmissions = React.useMemo(() => {
    const query = appliedFilters.search.trim().toLowerCase();

    return submissions.filter((item) => {
      if (
        query &&
        !item.documentName.toLowerCase().includes(query) &&
        !item.documentNumber.toLowerCase().includes(query)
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
  }, [submissions, appliedFilters]);

  const totalItems = filteredSubmissions.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedSubmissions = React.useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * pageSize;
    return filteredSubmissions.slice(startIndex, startIndex + pageSize);
  }, [filteredSubmissions, safeCurrentPage, pageSize]);

  const handleSearch = () => {
    setAppliedFilters(draftFilters);
    setCurrentPage(1);
    setActionNotice(null);
  };

  const handlePageSizeChange = (nextSize: number) => {
    setPageSize(nextSize);
    setCurrentPage(1);
  };

  const handleSaveDraftUpdate = (updatedItem: SubmissionItem) => {
    setSubmissions((prev) =>
      prev.map((item) => (item.id === updatedItem.id ? updatedItem : item))
    );
    setEditingItem(null);
    setActionNotice(
      `Draft "${updatedItem.documentName}" (${updatedItem.documentNumber}) has been updated.`
    );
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
        onSearch={handleSearch}
      />

      {actionNotice ? (
        <div
          role="status"
          className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2.5 text-[12.5px] text-[#1E44B8]"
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
        <h2 className="mb-3 text-[15px] font-semibold text-slate-900">
          Document List
        </h2>

        <MySubmissionTable
          items={paginatedSubmissions}
          onViewDetail={(item) => setDetailItem(item)}
          onUpdateDraft={(item) => setEditingItem(item)}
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

      <SubmissionDetailModal
        item={detailItem}
        onClose={() => setDetailItem(null)}
      />

      {editingItem ? (
        <UpdateDraftModal
          key={editingItem.id}
          item={editingItem}
          onClose={() => setEditingItem(null)}
          onSave={handleSaveDraftUpdate}
        />
      ) : null}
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
