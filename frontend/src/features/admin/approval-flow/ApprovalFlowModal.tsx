"use client";

import * as React from "react";
import {
  APPROVAL_FLOW_DOCUMENT_TYPE_OPTIONS,
  APPROVAL_ROLE_OPTIONS,
  type AdminApprovalFlowItem,
  type ApprovalFlowStatus,
} from "./approvalFlowData";

export interface ApprovalFlowFormValues {
  documentType: string;
  approvers: string[];
  status: ApprovalFlowStatus;
}

export interface ApprovalFlowModalProps {
  mode: "create" | "edit";
  editingItem: AdminApprovalFlowItem | null;
  existingDocumentTypes: string[];
  onClose: () => void;
  onSubmit: (values: ApprovalFlowFormValues) => void;
}

interface StageItem {
  key: string;
  role: string;
}

function buildInitialStages(editingItem: AdminApprovalFlowItem | null): StageItem[] {
  if (editingItem && editingItem.approvers.length > 0) {
    return editingItem.approvers.map((role, index) => ({
      key: `stage-${index}-${role}`,
      role,
    }));
  }

  return [
    { key: "stage-0", role: "IT Manager" },
    { key: "stage-1", role: "Department Head" },
  ];
}

function getDefaultDocumentType(
  editingItem: AdminApprovalFlowItem | null,
  existingDocumentTypes: string[]
): string {
  if (editingItem) {
    return editingItem.documentType;
  }

  const unused = APPROVAL_FLOW_DOCUMENT_TYPE_OPTIONS.find(
    (option) => !existingDocumentTypes.includes(option)
  );
  return unused ?? APPROVAL_FLOW_DOCUMENT_TYPE_OPTIONS[0];
}

export function ApprovalFlowModal({
  mode,
  editingItem,
  existingDocumentTypes,
  onClose,
  onSubmit,
}: ApprovalFlowModalProps) {
  const [documentType, setDocumentType] = React.useState<string>(() =>
    getDefaultDocumentType(editingItem, existingDocumentTypes)
  );
  const [stages, setStages] = React.useState<StageItem[]>(() =>
    buildInitialStages(editingItem)
  );
  const [isActive, setIsActive] = React.useState<boolean>(() =>
    editingItem ? editingItem.status === "Active" : true
  );
  const [dragIndex, setDragIndex] = React.useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = React.useState<number | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const stageCounterRef = React.useRef(stages.length + 1);

  React.useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  const handleStageRoleChange = (index: number, nextRole: string) => {
    setStages((prev) =>
      prev.map((stage, idx) =>
        idx === index ? { ...stage, role: nextRole } : stage
      )
    );
    if (errorMessage) {
      setErrorMessage(null);
    }
  };

  const handleAddApprover = () => {
    const usedRoles = new Set(stages.map((stage) => stage.role));
    const nextRole =
      APPROVAL_ROLE_OPTIONS.find((role) => !usedRoles.has(role)) ??
      APPROVAL_ROLE_OPTIONS[0];
    const nextKey = `stage-${stageCounterRef.current++}`;
    setStages((prev) => [...prev, { key: nextKey, role: nextRole }]);
    if (errorMessage) {
      setErrorMessage(null);
    }
  };

  const handleRemoveApprover = (index: number) => {
    if (stages.length <= 1) {
      return;
    }
    setStages((prev) => prev.filter((_, idx) => idx !== index));
    if (errorMessage) {
      setErrorMessage(null);
    }
  };

  const handleDropOnStage = (targetIndex: number) => {
    if (dragIndex === null || dragIndex === targetIndex) {
      setDragIndex(null);
      setDragOverIndex(null);
      return;
    }

    setStages((prev) => {
      const next = [...prev];
      const [moved] = next.splice(dragIndex, 1);
      next.splice(targetIndex, 0, moved);
      return next;
    });

    setDragIndex(null);
    setDragOverIndex(null);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!documentType.trim()) {
      setErrorMessage("Please select a document type.");
      return;
    }

    const editingType = editingItem?.documentType ?? null;
    const isDuplicateType = existingDocumentTypes.some(
      (existing) => existing === documentType && existing !== editingType
    );

    if (isDuplicateType) {
      setErrorMessage(
        `An approval flow for "${documentType}" already exists. Edit the existing configuration instead.`
      );
      return;
    }

    const approvers = stages.map((stage) => stage.role.trim()).filter(Boolean);
    if (approvers.length === 0) {
      setErrorMessage("Please add at least one approver stage.");
      return;
    }

    const uniqueRoles = new Set(approvers);
    if (uniqueRoles.size !== approvers.length) {
      setErrorMessage(
        "Each approval stage must use a different approver role."
      );
      return;
    }

    setErrorMessage(null);
    onSubmit({
      documentType,
      approvers,
      status: isActive ? "Active" : "Inactive",
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="approval-flow-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-[490px] flex-col rounded-xl border border-slate-200 bg-white shadow-xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-6 pt-5 pb-4">
          <div>
            <h2
              id="approval-flow-modal-title"
              className="text-[17px] font-bold text-slate-900"
            >
              {mode === "edit" ? "Edit Approval Flow" : "Create Approval Flow"}
            </h2>
            <p className="mt-0.5 text-[12.5px] text-[#505358]">
              Configure document approvers and sequence.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close approval flow modal"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-500 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003EFF]/40"
          >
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
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
            {errorMessage ? (
              <div
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[12.5px] font-medium text-rose-700"
              >
                {errorMessage}
              </div>
            ) : null}

            {/* Document Type */}
            <div>
              <label
                htmlFor="approval-flow-doc-type"
                className="mb-1.5 block text-[12.5px] font-semibold text-slate-800"
              >
                Document Type <span className="text-rose-500">*</span>
              </label>

              <div className="relative">
                <select
                  id="approval-flow-doc-type"
                  value={documentType}
                  onChange={(event) => {
                    setDocumentType(event.target.value);
                    if (errorMessage) {
                      setErrorMessage(null);
                    }
                  }}
                  className="h-10 w-full cursor-pointer appearance-none rounded-lg border border-slate-300 bg-white pr-9 pl-3 text-[13px] font-medium text-slate-900 transition-colors focus:border-[#003EFF] focus:outline-none focus:ring-2 focus:ring-[#003EFF]/15"
                >
                  {APPROVAL_FLOW_DOCUMENT_TYPE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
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
                  className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            </div>

            {/* Approval Stages */}
            <div>
              <span className="block text-[12.5px] font-semibold text-slate-800">
                Approval Flow <span className="text-rose-500">*</span>
              </span>
              <p className="mt-0.5 text-[12px] text-[#505358]/85">
                Drag or select approvers in the required order.
              </p>

              <div className="mt-3 space-y-2.5">
                {stages.map((stage, index) => {
                  const isDragging = dragIndex === index;
                  const isDragTarget =
                    dragOverIndex === index && dragIndex !== index;

                  return (
                    <div
                      key={stage.key}
                      draggable
                      onDragStart={() => setDragIndex(index)}
                      onDragOver={(event) => {
                        event.preventDefault();
                        setDragOverIndex(index);
                      }}
                      onDrop={(event) => {
                        event.preventDefault();
                        handleDropOnStage(index);
                      }}
                      onDragEnd={() => {
                        setDragIndex(null);
                        setDragOverIndex(null);
                      }}
                      className={`flex items-center gap-2.5 rounded-lg transition-all ${
                        isDragging ? "opacity-50" : ""
                      } ${
                        isDragTarget
                          ? "ring-2 ring-[#003EFF]/40 ring-offset-2"
                          : ""
                      }`}
                    >
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EFF4FF] text-[12px] font-bold text-[#003EFF] tabular-nums">
                        {index + 1}
                      </span>

                      <div className="relative flex flex-1 items-center rounded-lg border border-slate-300 bg-white transition-colors focus-within:border-[#003EFF] focus-within:ring-2 focus-within:ring-[#003EFF]/15">
                        <span
                          title="Drag to reorder"
                          className="flex h-10 w-9 shrink-0 cursor-grab items-center justify-center text-slate-400 active:cursor-grabbing"
                        >
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="h-4 w-4"
                          >
                            <circle cx="9" cy="6" r="1.5" />
                            <circle cx="15" cy="6" r="1.5" />
                            <circle cx="9" cy="12" r="1.5" />
                            <circle cx="15" cy="12" r="1.5" />
                            <circle cx="9" cy="18" r="1.5" />
                            <circle cx="15" cy="18" r="1.5" />
                          </svg>
                        </span>

                        <select
                          aria-label={`Approver stage ${index + 1}`}
                          value={stage.role}
                          onChange={(event) =>
                            handleStageRoleChange(index, event.target.value)
                          }
                          className="h-10 w-full cursor-pointer appearance-none bg-transparent pr-9 pl-0.5 text-[13px] font-medium text-slate-800 focus:outline-none"
                        >
                          {APPROVAL_ROLE_OPTIONS.map((role) => (
                            <option key={role} value={role}>
                              {role}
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
                          className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </div>

                      {stages.length > 1 ? (
                        <button
                          type="button"
                          onClick={() => handleRemoveApprover(index)}
                          title={`Remove stage ${index + 1}`}
                          aria-label={`Remove stage ${index + 1}`}
                          className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-400 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/30"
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
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleAddApprover}
                className="mt-3 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-blue-200/80 bg-[#EFF4FF] px-3.5 text-[12.5px] font-semibold text-[#003EFF] transition-colors hover:bg-blue-100/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003EFF]/40"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5"
                >
                  <path d="M12 5v14" />
                  <path d="M5 12h14" />
                </svg>
                <span>Add Approver</span>
              </button>
            </div>

            {/* Status Switch */}
            <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200/80 bg-slate-50/50 px-3.5 py-2.5">
              <div>
                <p className="text-[12.5px] font-semibold text-slate-800">
                  Workflow Status
                </p>
                <p className="text-[11.5px] text-[#505358]/85">
                  Active workflows are applied automatically to new submissions.
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={isActive}
                aria-label="Toggle approval flow active status"
                onClick={() => setIsActive((prev) => !prev)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003EFF]/40 focus-visible:ring-offset-1 ${
                  isActive ? "bg-[#003EFF]" : "bg-slate-300"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow-xs transition-transform ${
                    isActive ? "translate-x-[22px]" : "translate-x-[3px]"
                  }`}
                />
              </button>
            </div>

            {/* Flow Summary */}
            <div className="border-t border-slate-100 pt-4">
              <p className="mb-2 text-[12.5px] font-semibold text-slate-800">
                Flow Summary
              </p>
              <div className="space-y-2 rounded-xl border border-slate-200/75 bg-[#F8FAFF] px-4 py-3 text-[12.5px] text-[#505358]">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[#22C585]"
                  />
                  <span>
                    {stages.length} approval{" "}
                    {stages.length === 1 ? "stage" : "stages"} configured
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[#003EFF]"
                  />
                  <span>Sequential approval enabled</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-[13px] font-semibold text-[#505358] transition-colors hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003EFF]/30"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="inline-flex h-10 cursor-pointer items-center justify-center rounded-lg bg-[#003EFF] px-5 text-[13px] font-semibold text-white shadow-xs transition-colors hover:bg-[#0033D6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003EFF]/40"
            >
              Save Flow
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
