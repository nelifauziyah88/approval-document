"use client";

import * as React from "react";
import { Card } from "@/components/ui/Card";
import { FileUpload } from "@/components/ui/FileUpload";
import type { SelectedDocumentFile } from "./constants";
import { SelectedFileList } from "./SelectedFileList";

export interface UploadFileSectionProps {
  files: SelectedDocumentFile[];
  error?: string;
  onFilesSelected: (files: File[]) => void;
  onRemoveFile: (fileId: string) => void;
  onReplaceFile?: (fileId: string) => void;
}

export function UploadFileSection({
  files,
  error,
  onFilesSelected,
  onRemoveFile,
  onReplaceFile,
}: UploadFileSectionProps) {
  return (
    <Card
      title="Upload File"
      icon={
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M12 18v-6" />
          <path d="m9.5 14.5 2.5-2.5 2.5 2.5" />
        </svg>
      }
    >
      <FileUpload
        onFilesSelected={onFilesSelected}
        accept=".docx,.pdf,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        multiple
        helperText="Supported format: DOCX, PDF"
        sizeHelperText="Max file size 20MB"
        error={error}
      />

      <SelectedFileList
        files={files}
        onRemoveFile={onRemoveFile}
        onReplaceFile={onReplaceFile}
      />

      <div className="mt-4 rounded-lg border border-[#7A96C2] bg-white px-3.5 py-3">
        <p className="text-[12px] font-semibold text-[#0B55EC]">
          Please Ensure:
        </p>
        <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11.5px] leading-relaxed text-slate-700">
          <li>The document is the latest version.</li>
          <li>The file is not password protected.</li>
          <li>All information is correct before submitting.</li>
        </ul>
      </div>
    </Card>
  );
}
