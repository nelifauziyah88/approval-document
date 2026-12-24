"use client";

import * as React from "react";
import type {
  AdminDocumentTypeItem,
  DocumentTypeStatus,
} from "./documentTypeData";

export interface DocumentTypeFormValues {
  name: string;
  description: string;
  status: DocumentTypeStatus;
}

export interface DocumentTypeFormPanelProps {
  mode: "add" | "edit";
  editingItem: AdminDocumentTypeItem | null;
  existingNames: string[];
  onClose: () => void;
  onCancel: () => void;
  onSubmit: (values: DocumentTypeFormValues) => void;
}

export function DocumentTypeFormPanel({
  mode,
  editingItem,
  existingNames,
  onClose,
  onCancel,
  onSubmit,
}: DocumentTypeFormPanelProps) {
  const [name, setName] = React.useState(editingItem?.name ?? "");
  const [description, setDescription] = React.useState(
    editingItem?.description ?? ""
  );
  const [isActive, setIsActive] = React.useState(
    editingItem ? editingItem.status === "Active" : true
  );
  const [nameError, setNameError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName) {
      setNameError("Document type name is required.");
      return;
    }

    const normalized = trimmedName.toLowerCase();
    const editingNormalized = editingItem?.name.trim().toLowerCase() ?? null;
    const isDuplicate = existingNames.some(
      (existing) =>
        existing.trim().toLowerCase() === normalized &&
        existing.trim().toLowerCase() !== editingNormalized
    );

    if (isDuplicate) {
      setNameError("A document type with this name already exists.");
      return;
    }

    setNameError(null);
    onSubmit({
      name: trimmedName,
      description: description.trim() || "-",
      status: isActive ? "Active" : "Inactive",
    });

    if (mode === "add") {
      setName("");
      setDescription("");
      setIsActive(true);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="document-type-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-[460px] rounded-xl border border-slate-200 bg-white p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="document-type-modal-title"
              className="text-[17px] font-bold text-slate-900"
            >
              {mode === "edit" ? "Edit Document Type" : "Add Document Type"}
            </h2>
            <p className="mt-0.5 text-[12.5px] text-[#505358]">
              {mode === "edit"
                ? "Update details for the selected document category."
                : "Create a new category for document submission."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close document type modal"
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

        <form onSubmit={handleSubmit} noValidate className="mt-5 flex flex-col">
          <div className="space-y-4">
            <div>
              <label
                htmlFor="document-type-name"
                className="mb-1.5 block text-[12.5px] font-semibold text-slate-800"
              >
                Document Type Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="document-type-name"
                type="text"
                autoFocus
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  if (nameError) {
                    setNameError(null);
                  }
                }}
                placeholder="Enter document type name"
                aria-invalid={Boolean(nameError)}
                className={`h-10 w-full rounded-lg border bg-white px-3 text-[13px] text-slate-900 placeholder:text-[12.5px] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                  nameError
                    ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/15"
                    : "border-slate-300 focus:border-[#003EFF] focus:ring-[#003EFF]/15"
                }`}
              />
              {nameError ? (
                <p role="alert" className="mt-1.5 text-[11.5px] text-rose-600">
                  {nameError}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="document-type-description"
                className="mb-1.5 block text-[12.5px] font-semibold text-slate-800"
              >
                Description
              </label>
              <textarea
                id="document-type-description"
                rows={4}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Enter a short description of this document type..."
                className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-[13px] text-slate-900 placeholder:text-[12.5px] placeholder:text-slate-400 transition-colors focus:border-[#003EFF] focus:outline-none focus:ring-2 focus:ring-[#003EFF]/15"
              />
            </div>

            <div>
              <span className="mb-2 block text-[12.5px] font-semibold text-slate-800">
                Status
              </span>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  role="switch"
                  aria-checked={isActive}
                  aria-label="Toggle document type active status"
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

                <span className="text-[13px] font-semibold text-slate-800">
                  {isActive ? "Active" : "Inactive"}
                </span>
              </div>

              <p className="mt-2 text-[12px] leading-relaxed text-[#505358]/85">
                Active types can be selected when submitting a document for
                approval.
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2.5 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex h-10 flex-1 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-[13px] font-semibold text-[#505358] transition-colors hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003EFF]/30"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="inline-flex h-10 flex-[1.5] cursor-pointer items-center justify-center rounded-lg bg-[#003EFF] px-4 text-[13px] font-semibold text-white shadow-xs transition-colors hover:bg-[#0033D6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003EFF]/40"
            >
              {mode === "edit" ? "Update Document Type" : "Save Document Type"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
