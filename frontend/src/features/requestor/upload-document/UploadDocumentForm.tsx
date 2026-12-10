"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";
import {
  DOCUMENT_TYPE_CONFIGS,
  generateDocumentNumber,
  type DocumentTypeKey,
  type SelectedDocumentFile,
  type UploadDocumentErrors,
  type UploadDocumentFormValues,
  validateIncomingFiles,
} from "./constants";
import { DocumentInformation } from "./DocumentInformation";
import { UploadFileSection } from "./UploadFileSection";

export interface UploadDocumentFormProps {
  documentType: DocumentTypeKey;
  lockDocumentType?: boolean;
}

function createInitialValues(
  documentType: DocumentTypeKey
): UploadDocumentFormValues {
  const defaultDepartment = "IT";

  return {
    documentType,
    documentNumber: generateDocumentNumber(documentType, defaultDepartment),
    documentName: "",
    date: "",
    revision: "",
    department: defaultDepartment,
    relatedProject: "",
    description: "",
  };
}

export function UploadDocumentForm({
  documentType,
  lockDocumentType = true,
}: UploadDocumentFormProps) {
  const [values, setValues] = React.useState<UploadDocumentFormValues>(() =>
    createInitialValues(documentType)
  );
  const [files, setFiles] = React.useState<SelectedDocumentFile[]>([]);
  const [errors, setErrors] = React.useState<UploadDocumentErrors>({});
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null);

  const handleFieldChange = <K extends keyof UploadDocumentFormValues>(
    field: K,
    value: UploadDocumentFormValues[K]
  ) => {
    setStatusMessage(null);

    setValues((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "documentType" || field === "department") {
        next.documentNumber = generateDocumentNumber(
          field === "documentType"
            ? (value as DocumentTypeKey)
            : next.documentType,
          field === "department" ? String(value) : next.department
        );
      }
      return next;
    });

    if (field in errors) {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  const handleFilesSelected = (incomingFiles: File[]) => {
    setStatusMessage(null);
    const { accepted, error } = validateIncomingFiles(incomingFiles, files);

    if (accepted.length > 0) {
      setFiles((prev) => [...prev, ...accepted]);
    }

    setErrors((prev) => ({
      ...prev,
      files: error,
    }));
  };

  const handleRemoveFile = (fileId: string) => {
    setStatusMessage(null);
    setFiles((prev) => prev.filter((item) => item.id !== fileId));
    setErrors((prev) => ({
      ...prev,
      files: undefined,
    }));
  };

  const validateForm = (): UploadDocumentErrors => {
    const nextErrors: UploadDocumentErrors = {};

    if (!values.documentType) {
      nextErrors.documentType = "Document type is required.";
    }
    if (!values.documentNumber.trim()) {
      nextErrors.documentNumber = "Document number is required.";
    }
    if (!values.documentName.trim()) {
      nextErrors.documentName = "Document name is required.";
    }
    if (!values.date) {
      nextErrors.date = "Date is required.";
    }
    if (!values.revision.trim()) {
      nextErrors.revision = "Revision is required.";
    }
    if (!values.department.trim()) {
      nextErrors.department = "Department is required.";
    }
    if (!values.relatedProject.trim()) {
      nextErrors.relatedProject = "Related project is required.";
    }
    if (files.length === 0) {
      nextErrors.files = "Please upload at least one DOCX or PDF file.";
    }

    return nextErrors;
  };

  const handleCancel = () => {
    setValues(createInitialValues(documentType));
    setFiles([]);
    setErrors({});
    setStatusMessage(null);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage(null);

    const validationErrors = validateForm();
    if (Object.values(validationErrors).some(Boolean)) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const categoryLabel = DOCUMENT_TYPE_CONFIGS[values.documentType].label;
    setStatusMessage(
      `${categoryLabel} "${values.documentName.trim()}" (${values.documentNumber}) with ${files.length} file(s) has passed frontend validation and is ready to submit.`
    );
  };

  return (
    <div>
      <div className="mb-5">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Upload Document
          </h1>
          <span className="inline-flex items-center rounded-full bg-[#003EFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#003EFF] ring-1 ring-[#003EFF]/25 ring-inset">
            {DOCUMENT_TYPE_CONFIGS[values.documentType].label}
          </span>
        </div>
        <p className="mt-1 text-[13px] text-[#505358]">
          Submit a new document for approval. Please complete the information
          below!
        </p>
      </div>

      {statusMessage ? (
        <div
          role="status"
          className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-[13px] font-medium text-emerald-800"
        >
          {statusMessage}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <DocumentInformation
              values={values}
              errors={errors}
              lockDocumentType={lockDocumentType}
              onFieldChange={handleFieldChange}
            />
          </div>

          <div className="lg:col-span-5">
            <UploadFileSection
              files={files}
              error={errors.files}
              onFilesSelected={handleFilesSelected}
              onRemoveFile={handleRemoveFile}
            />

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Button
                type="button"
                variant="danger"
                fullWidth
                onClick={handleCancel}
                className="h-11 gap-2 rounded-lg text-sm font-semibold"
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
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
                <span>Cancel</span>
              </Button>

              <Button
                type="submit"
                variant="primary"
                fullWidth
                className="h-11 gap-2 rounded-lg bg-[#003EFF] text-sm font-semibold hover:bg-[#0033D6]"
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
                  <path d="m5 12 5 5L20 7" />
                </svg>
                <span>Submit Document</span>
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
