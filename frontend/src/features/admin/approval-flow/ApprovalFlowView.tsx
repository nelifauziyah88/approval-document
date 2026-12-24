"use client";

import * as React from "react";
import { AdminShell } from "../components/AdminShell";
import {
  APPROVAL_FLOW_PAGE_SIZE,
  INITIAL_APPROVAL_FLOWS,
  type AdminApprovalFlowItem,
  type ApprovalFlowStatus,
} from "./approvalFlowData";
import {
  ApprovalFlowModal,
  type ApprovalFlowFormValues,
} from "./ApprovalFlowModal";
import { ApprovalFlowTable } from "./ApprovalFlowTable";

export function ApprovalFlowView() {
  const [flows, setFlows] = React.useState<AdminApprovalFlowItem[]>(
    INITIAL_APPROVAL_FLOWS
  );
  const [searchQuery, setSearchQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<
    "all" | ApprovalFlowStatus
  >("all");
  const [typeFilter, setTypeFilter] = React.useState<string>("all");
  const [currentPage, setCurrentPage] = React.useState(1);

  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [modalMode, setModalMode] = React.useState<"create" | "edit">("create");
  const [editingItem, setEditingItem] =
    React.useState<AdminApprovalFlowItem | null>(null);
  const [deleteTarget, setDeleteTarget] =
    React.useState<AdminApprovalFlowItem | null>(null);
  const [feedbackMessage, setFeedbackMessage] = React.useState<string | null>(
    null
  );

  const handleCloseModal = React.useCallback(() => {
    setIsModalOpen(false);
    setEditingItem(null);
    setModalMode("create");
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

  const availableTypeFilters = React.useMemo(() => {
    return Array.from(new Set(flows.map((item) => item.documentType))).sort();
  }, [flows]);

  const filteredFlows = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return flows.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) {
        return false;
      }

      if (typeFilter !== "all" && item.documentType !== typeFilter) {
        return false;
      }

      if (query) {
        const matchesType = item.documentType.toLowerCase().includes(query);
        const matchesApprover = item.approvers.some((role) =>
          role.toLowerCase().includes(query)
        );
        if (!matchesType && !matchesApprover) {
          return false;
        }
      }

      return true;
    });
  }, [flows, searchQuery, statusFilter, typeFilter]);

  const totalItems = filteredFlows.length;
  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / APPROVAL_FLOW_PAGE_SIZE)
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * APPROVAL_FLOW_PAGE_SIZE;
  const paginatedItems = filteredFlows.slice(
    startIndex,
    startIndex + APPROVAL_FLOW_PAGE_SIZE
  );
  const showingStart = totalItems === 0 ? 0 : startIndex + 1;
  const showingEnd = Math.min(
    startIndex + APPROVAL_FLOW_PAGE_SIZE,
    totalItems
  );

  const handleOpenCreateModal = () => {
    setModalMode("create");
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item: AdminApprovalFlowItem) => {
    setModalMode("edit");
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleSaveFlow = (values: ApprovalFlowFormValues) => {
    const now = Date.now();

    if (modalMode === "edit" && editingItem) {
      setFlows((prev) =>
        prev.map((item) =>
          item.id === editingItem.id
            ? {
                ...item,
                documentType: values.documentType,
                approvers: values.approvers,
                status: values.status,
                updatedAt: now,
              }
            : item
        )
      );
      setFeedbackMessage(
        `Approval flow for "${values.documentType}" has been updated.`
      );
      handleCloseModal();
      return;
    }

    const nextItem: AdminApprovalFlowItem = {
      id: `af-${now}`,
      documentType: values.documentType,
      approvers: values.approvers,
      status: values.status,
      updatedAt: now,
    };

    setFlows((prev) => [nextItem, ...prev]);
    setCurrentPage(1);
    setFeedbackMessage(
      `Approval flow for "${values.documentType}" has been created.`
    );
    handleCloseModal();
  };

  const handleToggleStatus = (item: AdminApprovalFlowItem) => {
    const nextStatus: ApprovalFlowStatus =
      item.status === "Active" ? "Inactive" : "Active";

    setFlows((prev) =>
      prev.map((entry) =>
        entry.id === item.id
          ? { ...entry, status: nextStatus, updatedAt: Date.now() }
          : entry
      )
    );

    setFeedbackMessage(
      `Approval flow for "${item.documentType}" is now marked as ${nextStatus}.`
    );
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) {
      return;
    }

    const deletedName = deleteTarget.documentType;
    setFlows((prev) => prev.filter((item) => item.id !== deleteTarget.id));

    if (editingItem?.id === deleteTarget.id) {
      handleCloseModal();
    }

    setDeleteTarget(null);
    setFeedbackMessage(
      `Approval flow for "${deletedName}" has been deleted.`
    );
  };

  return (
    <AdminShell activeRoute="approval-flow">
      {/* Page Header */}
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-[22px] font-bold tracking-tight text-slate-900">
              Manage Approval Flow
            </h1>
            <span className="inline-flex items-center rounded-full bg-[#003EFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#003EFF] ring-1 ring-[#003EFF]/25 ring-inset">
              Workflow Config
            </span>
          </div>
          <p className="mt-0.5 text-[13px] text-[#505358]">
            Configure the workflow and sequence of approvers for each document
            type.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenCreateModal}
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
          <span>Create Approval Flow</span>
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

      {/* Approval Flow Directory Card */}
      <section
        aria-label="Approval flow directory"
        className="rounded-xl border border-slate-200/85 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-6"
      >
        <div>
          <h2 className="text-[16px] font-bold text-slate-900">
            Approval Flow Directory
          </h2>
          <p className="mt-0.5 text-[12.5px] text-[#505358]">
            Define which approvers review each document type and in what order.
          </p>
        </div>

        {/* Search & Filter Controls */}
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
              aria-label="Search document type or approver"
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
                    event.target.value as "all" | ApprovalFlowStatus
                  );
                  setCurrentPage(1);
                }}
                className="h-9.5 w-full cursor-pointer appearance-none rounded-lg border border-slate-300 bg-white pr-8 pl-3 text-[12.5px] font-medium text-[#505358] transition-colors hover:border-slate-400 focus:border-[#003EFF] focus:outline-none focus:ring-2 focus:ring-[#003EFF]/15 sm:w-[144px]"
              >
                <option value="all">All statuses</option>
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
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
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
                  <line x1="4" y1="6" x2="20" y2="6" />
                  <line x1="7" y1="12" x2="17" y2="12" />
                  <line x1="10" y1="18" x2="14" y2="18" />
                </svg>
              </span>
              <select
                aria-label="Filter by document type"
                value={typeFilter}
                onChange={(event) => {
                  setTypeFilter(event.target.value);
                  setCurrentPage(1);
                }}
                className="h-9.5 w-full cursor-pointer appearance-none rounded-lg border border-slate-300 bg-white pr-8 pl-8 text-[12.5px] font-medium text-[#505358] transition-colors hover:border-slate-400 focus:border-[#003EFF] focus:outline-none focus:ring-2 focus:ring-[#003EFF]/15 sm:w-[172px]"
              >
                <option value="all">Filter by type</option>
                {availableTypeFilters.map((typeName) => (
                  <option key={typeName} value={typeName}>
                    {typeName}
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
          </div>
        </div>

        <ApprovalFlowTable
          items={paginatedItems}
          startIndex={startIndex}
          editingId={editingItem?.id ?? null}
          onEdit={handleOpenEditModal}
          onToggleStatus={handleToggleStatus}
          onDelete={setDeleteTarget}
        />

        {/* Pagination Footer */}
        <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-[12.5px] text-[#505358] tabular-nums">
            {totalItems === 0
              ? "Showing 0 approval flow configurations"
              : totalPages === 1
                ? `Showing ${totalItems} of ${totalItems} approval flow configurations`
                : `Showing ${showingStart}\u2013${showingEnd} of ${totalItems} approval flow configurations`}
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

      {/* Create / Edit Approval Flow Popup Modal */}
      {isModalOpen ? (
        <ApprovalFlowModal
          key={`${modalMode}-${editingItem?.id ?? "new"}-${editingItem?.updatedAt ?? 0}`}
          mode={modalMode}
          editingItem={editingItem}
          existingDocumentTypes={flows.map((item) => item.documentType)}
          onClose={handleCloseModal}
          onSubmit={handleSaveFlow}
        />
      ) : null}

      {/* Delete Confirmation Modal */}
      {deleteTarget ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-approval-flow-title"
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
                  id="delete-approval-flow-title"
                  className="text-[16px] font-bold text-slate-900"
                >
                  Delete Approval Flow
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-[#505358]">
                  Are you sure you want to delete the approval flow for{" "}
                  <span className="font-semibold text-slate-900">
                    {deleteTarget.documentType}
                  </span>
                  ? Documents of this type will no longer follow this sequence.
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
