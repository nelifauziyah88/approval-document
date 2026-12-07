"use client";

import * as React from "react";
import { formatFileSize, type SelectedDocumentFile } from "./constants";

export interface SelectedFileListProps {
  files: SelectedDocumentFile[];
  onRemoveFile: (fileId: string) => void;
  onReplaceFile?: (fileId: string) => void;
}

function FileTypeBadge({ extension }: { extension: "docx" | "pdf" }) {
  if (extension === "docx") {
    return (
      <span
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#2B579A] text-[11px] font-bold tracking-tight text-white"
      >
        W
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#D9383A] text-[10px] font-bold tracking-tight text-white"
    >
      PDF
    </span>
  );
}

export function SelectedFileList({
  files,
  onRemoveFile,
  onReplaceFile,
}: SelectedFileListProps) {
  if (files.length === 0) {
    return null;
  }

  return (
    <ul aria-label="Selected files" className="mt-4 space-y-2.5">
      {files.map((item) => (
        <li
          key={item.id}
          className="flex items-center justify-between gap-3 rounded-lg border border-slate-300/90 bg-white px-3 py-2"
        >
          <div className="flex min-w-0 items-center gap-3">
            <FileTypeBadge extension={item.extension} />
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium text-slate-800">
                {item.name}
              </p>
              <p className="text-[11.5px] text-slate-400">
                {formatFileSize(item.size)}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {onReplaceFile ? (
              <button
                type="button"
                onClick={() => onReplaceFile(item.id)}
                className="cursor-pointer rounded border border-slate-300 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 transition-colors hover:border-[#004DE8] hover:text-[#004DE8]"
              >
                Replace
              </button>
            ) : null}

            <button
              type="button"
              onClick={() => onRemoveFile(item.id)}
              aria-label={`Remove ${item.name}`}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B55EC]/40"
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
        </li>
      ))}
    </ul>
  );
}
