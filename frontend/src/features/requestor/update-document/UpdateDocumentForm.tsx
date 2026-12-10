"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import * as React from "react";
import { Button } from "@/components/ui/Button";
import {
  getSubmissionFiles,
  type SubmissionItem,
} from "../my-submission/mySubmissionData";
import {
  updateStoredSubmission,
  useSubmissionsStore,
} from "../my-submission/submissionStore";
import {
  DOCUMENT_TYPE_CONFIGS,
  getDocumentExtension,
  MAX_UPLOAD_FILE_SIZE_BYTES,
  type DocumentTypeKey,
  type SelectedDocumentFile,
  type UploadDocumentErrors,
  type UploadDocumentFormValues,
  validateIncomingFiles,
} from "../upload-document/constants";
import { DocumentInformation } from "../upload-document/DocumentInformation";
import { UploadFileSection } from "../upload-document/UploadFileSection";

export interface UpdateDocumentFormProps {
  documentType: DocumentTypeKey;
}

function toInputDateValue(displayDate: string): string {
  const parts = displayDate.split("/");
  if (parts.length !== 3) {
    return "";
  }
  const [day, month, year] = parts;
  if (!day || !month || !year) {
    return "";
  }
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
}

function toDisplayDateValue(inputDate: string): string {
  const parts = inputDate.split("-");
  if (parts.length !== 3) {
    return inputDate;
  }
  const [year, month, day] = parts;
  if (!year || !month || !day) {
    return inputDate;
  }
  return `${day}/${month}/${year}`;
}

function createInitialValuesFromSubmission(
  submission: SubmissionItem
): UploadDocumentFormValues {
  return {
    documentType: submission.documentType,
    documentNumber: submission.documentNumber,
    documentName: submission.documentName,
    date: toInputDateValue(submission.submittedDate),
    revision: submission.revision,
    department: submission.department,
    relatedProject: submission.relatedProject,
    description: submission.description,
  };
}

function createInitialFilesFromSubmission(
  submission: SubmissionItem
): SelectedDocumentFile[] {
  return getSubmissionFiles(submission).map((item) => ({
    id: item.id,
    name: item.name,
    size: item.size,
    extension: item.extension,
    isExisting: true,
  }));
}

function UpdateDocumentFormInner({
  submission,
}: {
  submission: SubmissionItem;
}) {
  const router = useRouter();
  const [values, setValues] = React.useState<UploadDocumentFormValues>(() =>
    createInitialValuesFromSubmission(submission)
  );
  const [files, setFiles] = React.useState<SelectedDocumentFile[]>(() =>
    createInitialFilesFromSubmission(submission)
  );
  const [errors, setErrors] = React.useState<UploadDocumentErrors>({});
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null);

  const replaceInputRef = React.useRef<HTMLInputElement>(null);
  const [replacingFileId, setReplacingFileId] = React.useState<string | null>(
    null
  );

  const mySubmissionHref = `/requestor/${submission.documentType}/my-submission`;

  const handleFieldChange = <K extends keyof UploadDocumentFormValues>(
    field: K,
    value: UploadDocumentFormValues[K]
  ) => {
    setStatusMessage(null);
    setValues((prev) => ({ ...prev, [field]: value }));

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

  const handleTriggerReplaceFile = (fileId: string) => {
    setReplacingFileId(fileId);
    replaceInputRef.current?.click();
  };

  const handleReplaceFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    const targetId = replacingFileId;
    event.target.value = "";
    setReplacingFileId(null);

    if (!file || !targetId) {
      return;
    }

    setStatusMessage(null);

    const extension = getDocumentExtension(file);
    if (!extension) {
      setErrors((prev) => ({
        ...prev,
        files: `"${file.name}" is not supported. Only DOCX and PDF files are allowed.`,
      }));
      return;
    }

    if (file.size > MAX_UPLOAD_FILE_SIZE_BYTES) {
      setErrors((prev) => ({
        ...prev,
        files: `"${file.name}" exceeds the 20 MB maximum file size limit.`,
      }));
      return;
    }

    const isDuplicate = files.some(
      (item) =>
        item.id !== targetId &&
        item.name === file.name &&
        item.size === file.size
    );
    if (isDuplicate) {
      setErrors((prev) => ({
        ...prev,
        files: `"${file.name}" has already been added.`,
      }));
      return;
    }

    setFiles((prev) =>
      prev.map((item) =>
        item.id === targetId
          ? {
              id: `${file.name}-${file.size}-${file.lastModified}`,
              file,
              name: file.name,
              size: file.size,
              extension,
              isExisting: false,
            }
          : item
      )
    );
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
    router.push(mySubmissionHref);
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

    const updatedSubmission: SubmissionItem = {
      ...submission,
      documentName: values.documentName.trim(),
      submittedDate: toDisplayDateValue(values.date),
      revision: values.revision.trim(),
      department: values.department,
      relatedProject: values.relatedProject,
      description: values.description.trim(),
      files: files.map((item) => ({
        id: item.id,
        name: item.name,
        size: item.size,
        extension: item.extension,
      })),
    };

    updateStoredSubmission(updatedSubmission);

    setStatusMessage(
      `Document "${updatedSubmission.documentName}" (${updatedSubmission.documentNumber}) with ${files.length} file(s) has been updated.`
    );
  };

  return (
    <div>
      <input
        ref={replaceInputRef}
        type="file"
        accept=".docx,.pdf,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        onChange={handleReplaceFileChange}
        className="sr-only"
      />

      <div className="mb-5">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-[22px] font-bold tracking-tight text-slate-900">
            Update Document
          </h1>
          <span className="inline-flex items-center rounded-full bg-[#003EFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#003EFF] ring-1 ring-[#003EFF]/25 ring-inset">
            {DOCUMENT_TYPE_CONFIGS[values.documentType].label}
          </span>
        </div>
        <p className="mt-0.5 text-[13px] text-[#505358]">
          Review and update the document details or replace uploaded files
          below.
        </p>
      </div>

      {statusMessage ? (
        <div
          role="status"
          className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-[13px] font-medium text-emerald-800"
        >
          <span>{statusMessage}</span>
          <Link
            href={mySubmissionHref}
            className="text-[12.5px] font-semibold text-emerald-900 underline underline-offset-2"
          >
            Back to My Submission
          </Link>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <DocumentInformation
              values={values}
              errors={errors}
              lockDocumentType
              onFieldChange={handleFieldChange}
            />
          </div>

          <div className="lg:col-span-5">
            <UploadFileSection
              files={files}
              error={errors.files}
              onFilesSelected={handleFilesSelected}
              onRemoveFile={handleRemoveFile}
              onReplaceFile={handleTriggerReplaceFile}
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
                <span>Update Document</span>
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export function UpdateDocumentForm({ documentType }: UpdateDocumentFormProps) {
  const searchParams = useSearchParams();
  const requestedId = searchParams.get("id");
  const allSubmissions = useSubmissionsStore();

  const selectedSubmission = React.useMemo(() => {
    const categoryItems = allSubmissions.filter(
      (item) => item.documentType === documentType
    );

    if (requestedId) {
      const exactMatch = categoryItems.find((item) => item.id === requestedId);
      if (exactMatch) {
        return exactMatch;
      }
    }

    return (
      categoryItems.find((item) => item.status === "Draft") ?? categoryItems[0]
    );
  }, [allSubmissions, documentType, requestedId]);

  if (!selectedSubmission) {
    return null;
  }

  return (
    <UpdateDocumentFormInner
      key={`${selectedSubmission.id}-${selectedSubmission.revision}`}
      submission={selectedSubmission}
    />
  );
}
