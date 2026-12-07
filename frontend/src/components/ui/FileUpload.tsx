"use client";

import * as React from "react";

export interface FileUploadProps {
  onFilesSelected: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  helperText?: string;
  sizeHelperText?: string;
  error?: string;
  disabled?: boolean;
}

export function FileUpload({
  onFilesSelected,
  accept = ".docx,.pdf",
  multiple = true,
  helperText = "Supported format: DOCX, PDF",
  sizeHelperText = "Max file size 20MB",
  error,
  disabled = false,
}: FileUploadProps) {
  const [isDragging, setIsDragging] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const inputId = React.useId();

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) {
      return;
    }
    onFilesSelected(Array.from(fileList));
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (!disabled && !isDragging) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    if (disabled) {
      return;
    }
    handleFiles(event.dataTransfer.files);
  };

  return (
    <div className="w-full">
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(event) => handleFiles(event.target.files)}
        className="sr-only"
      />

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-6 text-center transition-colors ${
          isDragging
            ? "border-[#0B55EC] bg-blue-50/70"
            : error
              ? "border-red-400 bg-red-50/20"
              : "border-[#6D93D6] bg-slate-50/35 hover:border-[#0B55EC] hover:bg-blue-50/20"
        }`.trim()}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#6D93D6]/70 bg-white text-[#0B55EC]">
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
            <path d="M12 17V7" />
            <path d="m8 11 4-4 4 4" />
            <path d="M4 20h16" />
          </svg>
        </div>

        <p className="mt-3 text-[13px] font-medium text-slate-700">
          Drag and drop your file here
        </p>
        <span className="my-1 text-[12px] text-slate-400">or</span>

        <label
          htmlFor={inputId}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] border border-[#6D93D6] bg-white px-4 py-1.5 text-[13px] font-semibold text-[#0B55EC] shadow-2xs transition-colors hover:border-[#0B55EC] hover:bg-blue-50"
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
            <path d="M12 16V4" />
            <path d="m7 9 5-5 5 5" />
            <path d="M4 20h16" />
          </svg>
          <span>Choose File</span>
        </label>

        <p className="mt-3 text-[11.5px] text-slate-500">{helperText}</p>
        <p className="text-[11.5px] text-slate-500">{sizeHelperText}</p>
      </div>

      {error ? (
        <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
