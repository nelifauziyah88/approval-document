"use client";

import * as React from "react";
import { AdminShell } from "../components/AdminShell";
import {
  DOCUMENT_TYPE_PAGE_SIZE,
  INITIAL_DOCUMENT_TYPES,
  type AdminDocumentTypeItem,
  type DocumentTypeSortKey,
  type DocumentTypeStatus,
} from "./documentTypeData";
import {
  DocumentTypeFormPanel,
  type DocumentTypeFormValues,
} from "./DocumentTypeFormPanel";
import { DocumentTypeTable } from "./DocumentTypeTable";

export function DocumentTypeView() {
  const [documentTypes, setDocumentTypes] = React.useState<
    AdminDocumentTypeItem[]
  >(INITIAL_DOCUMENT_TYPES);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<
    "all" | DocumentTypeStatus
  >("all");
  const [sortBy, setSortBy] =
    React.useState<DocumentTypeSortKey>("recently-updated");
  const [currentPage, setCurrentPage] = React.useState(1);

  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [formMode, setFormMode] = React.useState<"add" | "edit">("add");
  const [editingItem, setEditingItem] =
    React.useState<AdminDocumentTypeItem | null>(null);
  const [deleteTarget, setDeleteTarget] =
    React.useState<AdminDocumentTypeItem | null>(null);
  const [feedbackMessage, setFeedbackMessage] = React.useState<string | null>(
    null
  );

  const handleCloseForm = React.useCallback(() => {
    setIsFormOpen(false);
    setEditingItem(null);
    setFormMode("add");
  }, []);

  React.useEffect(() => {
    if (!deleteTarget) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDeleteTarget(null);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [deleteTarget]);

  const filteredAndSorted = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = documentTypes.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) {
        return false;
      }

      if (
        query &&
        !item.name.toLowerCase().includes(query) &&
        !item.description.toLowerCase().includes(query)
      ) {
        return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "name-asc":
          return a.name.localeCompare(b.name);
        case "name-desc":
          return b.name.localeCompare(a.name);
        case "status":
          return a.status.localeCompare(b.status) || a.name.localeCompare(b.name);
        case "recently-updated":
        default:
          return b.updatedAt - a.updatedAt;
      }
    });
  }, [documentTypes, searchQuery, statusFilter, sortBy]);

  const totalItems = filteredAndSorted.length;
  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / DOCUMENT_TYPE_PAGE_SIZE)
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * DOCUMENT_TYPE_PAGE_SIZE;
  const paginatedItems = filteredAndSorted.slice(
    startIndex,
    startIndex + DOCUMENT_TYPE_PAGE_SIZE
  );
  const showingStart = totalItems === 0 ? 0 : startIndex + 1;
  const showingEnd = Math.min(
    startIndex + DOCUMENT_TYPE_PAGE_SIZE,
    totalItems
  );

  const handleOpenAddForm = () => {
    setFormMode("add");
    setEditingItem(null);
    setIsFormOpen(true);
  };

  const handleEditItem = (item: AdminDocumentTypeItem) => {
    setFormMode("edit");
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const handleSaveForm = (values: DocumentTypeFormValues) => {
    const now = Date.now();

    if (formMode === "edit" && editingItem) {
      setDocumentTypes((prev) =>
        prev.map((item) =>
          item.id === editingItem.id
            ? {
                ...item,
                name: values.name,
                description: values.description,
                status: values.status,
                updatedAt: now,
              }
            : item
        )
      );
      setFeedbackMessage(`Document type "${values.name}" has been updated.`);
      setIsFormOpen(false);
      setFormMode("add");
      setEditingItem(null);
      return;
    }

    const newItem: AdminDocumentTypeItem = {
      id: `dt-${now}`,
      name: values.name,
      description: values.description,
      status: values.status,
      updatedAt: now,
    };

    setDocumentTypes((prev) => [newItem, ...prev]);
    setCurrentPage(1);
    setIsFormOpen(false);
    setFeedbackMessage(`Document type "${values.name}" has been added.`);
  };

  const handleToggleStatus = (item: AdminDocumentTypeItem) => {
    const nextStatus: DocumentTypeStatus =
      item.status === "Active" ? "Inactive" : "Active";

    setDocumentTypes((prev) =>
      prev.map((entry) =>
        entry.id === item.id
          ? { ...entry, status: nextStatus, updatedAt: Date.now() }
          : entry
      )
    );

    if (editingItem?.id === item.id) {
      setEditingItem({ ...item, status: nextStatus });
    }

    setFeedbackMessage(
      `Document type "${item.name}" is now marked as ${nextStatus}.`
    );
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) {
      return;
    }

    const deletedName = deleteTarget.name;
    setDocumentTypes((prev) =>
      prev.filter((item) => item.id !== deleteTarget.id)
    );

    if (editingItem?.id === deleteTarget.id) {
      setEditingItem(null);
      setFormMode("add");
    }

    setDeleteTarget(null);
    setFeedbackMessage(`Document type "${deletedName}" has been deleted.`);
  };

  return (
    <AdminShell activeRoute="document-type">
      {/* Page Header */}
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-[22px] font-bold tracking-tight text-slate-900">
              Document Types
            </h1>
            <span className="inline-flex items-center rounded-full bg-[#003EFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#003EFF] ring-1 ring-[#003EFF]/25 ring-inset">
              Master Data
            </span>
          </div>
          <p className="mt-0.5 text-[13px] text-[#505358]">
            Manage the document types used in the approval process.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAddForm}
          className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-lg bg-[#003EFF] px-4 text-[13px] font-semibold text-white shadow-xs transition-colors hover:bg-[#0033D6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003EFF]/40 sm:self-auto"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="M12 5v14" />
            <path d="M5 12h14" />
          </svg>
          <span>Add Document Type</span>
        </button>
      </div>

      {/* Feedback Banner */}
      {feedbackMessage ? (
        <div
          role="status"
          className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-[13px] text-emerald-800"
        >
          <div className="flex items-center gap-2">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 shrink-0 text-emerald-600"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            <span className="font-medium">{feedbackMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedbackMessage(null)}
            aria-label="Dismiss notification"
            className="cursor-pointer rounded-md p-1 text-emerald-700/70 transition-colors hover:bg-emerald-100 hover:text-emerald-900"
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
        </div>
      ) : null}

      {/* Directory Card */}
      <section
        aria-label="Document type directory"
        className="rounded-xl border border-slate-200/85 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-6"
      >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-[16px] font-bold text-slate-900">
                Document Type Directory
              </h2>
              <p className="mt-0.5 text-[12.5px] text-[#505358]">
                View, add, and manage document types available in the system.
              </p>
            </div>
          </div>

          {/* Search, Status Filter, Sort Controls */}
          <div className="mt-4 mb-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1">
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
                aria-label="Search document type"
                placeholder="Search document type..."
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

            <div className="flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
              <div className="relative flex-1 sm:flex-none">
                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(event) => {
                    setStatusFilter(
                      event.target.value as "all" | DocumentTypeStatus
                    );
                    setCurrentPage(1);
                  }}
                  className="h-9.5 w-full cursor-pointer appearance-none rounded-lg border border-slate-300 bg-white pr-8 pl-3 text-[12.5px] font-medium text-[#505358] transition-colors hover:border-slate-400 focus:border-[#003EFF] focus:outline-none focus:ring-2 focus:ring-[#003EFF]/15 sm:w-[136px]"
                >
                  <option value="all">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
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

              <div className="relative flex-1 sm:flex-none">
                <select
                  aria-label="Sort document types"
                  value={sortBy}
                  onChange={(event) => {
                    setSortBy(event.target.value as DocumentTypeSortKey);
                    setCurrentPage(1);
                  }}
                  className="h-9.5 w-full cursor-pointer appearance-none rounded-lg border border-slate-300 bg-white pr-8 pl-3 text-[12.5px] font-medium text-[#505358] transition-colors hover:border-slate-400 focus:border-[#003EFF] focus:outline-none focus:ring-2 focus:ring-[#003EFF]/15 sm:w-[196px]"
                >
                  <option value="recently-updated">
                    Sort: Recently Updated
                  </option>
                  <option value="name-asc">Sort: Name (A-Z)</option>
                  <option value="name-desc">Sort: Name (Z-A)</option>
                  <option value="status">Sort: Status</option>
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
            </div>
          </div>

          <DocumentTypeTable
            items={paginatedItems}
            startIndex={startIndex}
            editingId={editingItem?.id ?? null}
            onEdit={handleEditItem}
            onToggleStatus={handleToggleStatus}
            onDelete={setDeleteTarget}
          />

          {/* Pagination Footer */}
          <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-[12.5px] text-[#505358] tabular-nums">
              {totalItems === 0
                ? "Showing 0 document types"
                : `Showing ${showingStart}\u2013${showingEnd} of ${totalItems} document types`}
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

      {/* Add / Edit Document Type Popup Modal */}
      {isFormOpen ? (
        <DocumentTypeFormPanel
          key={`${formMode}-${editingItem?.id ?? "new"}-${editingItem?.status ?? "Active"}`}
          mode={formMode}
          editingItem={editingItem}
          existingNames={documentTypes.map((item) => item.name)}
          onClose={handleCloseForm}
          onCancel={handleCloseForm}
          onSubmit={handleSaveForm}
        />
      ) : null}

      {/* Delete Confirmation Modal */}
      {deleteTarget ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-doc-type-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-600">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M3 6h18" />
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                </svg>
              </span>

              <div>
                <h3
                  id="delete-doc-type-title"
                  className="text-[16px] font-bold text-slate-900"
                >
                  Delete Document Type
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-[#505358]">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold text-slate-900">
                    {deleteTarget.name}
                  </span>
                  ? This category will no longer appear in the directory.
                </p>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2.5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-[12.5px] font-semibold text-[#505358] transition-colors hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="cursor-pointer rounded-lg bg-rose-600 px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-rose-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </AdminShell>
  );
}
