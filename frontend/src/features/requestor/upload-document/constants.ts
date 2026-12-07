import type { SelectOption } from "@/components/ui/Select";

export type DocumentTypeKey =
  | "sop"
  | "guideline"
  | "brd"
  | "srs"
  | "other-documents";

export interface DocumentTypeConfig {
  key: DocumentTypeKey;
  label: string;
  code: string;
  namePlaceholder: string;
  descriptionPlaceholder: string;
  sampleSequence: string;
}

export interface UploadDocumentFormValues {
  documentType: DocumentTypeKey;
  documentNumber: string;
  documentName: string;
  date: string;
  revision: string;
  department: string;
  relatedProject: string;
  description: string;
}

export interface UploadDocumentErrors {
  documentType?: string;
  documentNumber?: string;
  documentName?: string;
  date?: string;
  revision?: string;
  department?: string;
  relatedProject?: string;
  files?: string;
}

export interface SelectedDocumentFile {
  id: string;
  file?: File;
  name: string;
  size: number;
  extension: "docx" | "pdf";
  isExisting?: boolean;
}

export const MAX_UPLOAD_FILE_SIZE_BYTES = 20 * 1024 * 1024;
export const MAX_DESCRIPTION_LENGTH = 500;

export const DOCUMENT_TYPE_CONFIGS: Record<
  DocumentTypeKey,
  DocumentTypeConfig
> = {
  sop: {
    key: "sop",
    label: "SOP",
    code: "SOP",
    namePlaceholder: "SOP DOCUMENT CONTROL PROCEDURE",
    descriptionPlaceholder: "For standard operating procedure documentation",
    sampleSequence: "001",
  },
  guideline: {
    key: "guideline",
    label: "Guideline",
    code: "GUIDELINE",
    namePlaceholder: "GUIDELINE REQUEST OVERTIME",
    descriptionPlaceholder:
      "For guideline application in request overtime feature",
    sampleSequence: "002",
  },
  brd: {
    key: "brd",
    label: "Business Requirement Document (BRD)",
    code: "BRD",
    namePlaceholder: "BRD APPLICATION ISS",
    descriptionPlaceholder:
      "For business requirement scope and stakeholder alignment",
    sampleSequence: "003",
  },
  srs: {
    key: "srs",
    label: "Software Requirement Specification (SRS)",
    code: "SRS",
    namePlaceholder: "SRS APPLICATION PCMS",
    descriptionPlaceholder:
      "For software functional and technical specification",
    sampleSequence: "004",
  },
  "other-documents": {
    key: "other-documents",
    label: "Other Documents",
    code: "OTHER",
    namePlaceholder: "INTERNAL SUPPORTING DOCUMENT",
    descriptionPlaceholder: "For supporting internal operational documentation",
    sampleSequence: "005",
  },
};

export const DOCUMENT_TYPE_OPTIONS: SelectOption[] = Object.values(
  DOCUMENT_TYPE_CONFIGS
).map((item) => ({
  label: item.label,
  value: item.key,
}));

export const DEPARTMENT_OPTIONS: SelectOption[] = [
  { label: "IT", value: "IT" },
  { label: "HR", value: "HR" },
  { label: "Finance", value: "FINANCE" },
  { label: "Engineering", value: "ENGINEERING" },
  { label: "Operations", value: "OPERATIONS" },
  { label: "HSE", value: "HSE" },
  { label: "QA/QC", value: "QAQC" },
];

export const RELATED_PROJECT_OPTIONS: SelectOption[] = [
  { label: "Overhead (YARD)", value: "Overhead (YARD)" },
  { label: "Approval Document System", value: "Approval Document System" },
  { label: "PCMS Application", value: "PCMS Application" },
  { label: "ISS Application", value: "ISS Application" },
  { label: "Internal Portal Upgrade", value: "Internal Portal Upgrade" },
];

export function isDocumentTypeKey(value: string): value is DocumentTypeKey {
  return value in DOCUMENT_TYPE_CONFIGS;
}

export function generateDocumentNumber(
  documentType: DocumentTypeKey,
  department: string
): string {
  const config = DOCUMENT_TYPE_CONFIGS[documentType];
  const deptCode = department.trim() ? department.trim().toUpperCase() : "IT";
  return `PTSME-${deptCode}-APPS-${config.code}-${config.sampleSequence}`;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
}

export function getDocumentExtension(file: File): "docx" | "pdf" | null {
  const lowerName = file.name.toLowerCase();
  if (
    lowerName.endsWith(".pdf") ||
    file.type === "application/pdf"
  ) {
    return "pdf";
  }
  if (
    lowerName.endsWith(".docx") ||
    file.type ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    return "docx";
  }
  return null;
}

export function validateIncomingFiles(
  incomingFiles: File[],
  existingFiles: SelectedDocumentFile[]
): {
  accepted: SelectedDocumentFile[];
  error?: string;
} {
  const accepted: SelectedDocumentFile[] = [];
  const existingKeys = new Set(
    existingFiles.map((item) => `${item.name}:${item.size}`)
  );
  const errorMessages: string[] = [];

  for (const file of incomingFiles) {
    const extension = getDocumentExtension(file);
    if (!extension) {
      errorMessages.push(
        `"${file.name}" is not supported. Only DOCX and PDF files are allowed.`
      );
      continue;
    }

    if (file.size > MAX_UPLOAD_FILE_SIZE_BYTES) {
      errorMessages.push(
        `"${file.name}" exceeds the 20 MB maximum file size limit.`
      );
      continue;
    }

    const fileKey = `${file.name}:${file.size}`;
    if (existingKeys.has(fileKey)) {
      errorMessages.push(`"${file.name}" has already been added.`);
      continue;
    }

    existingKeys.add(fileKey);
    accepted.push({
      id: `${file.name}-${file.size}-${file.lastModified}`,
      file,
      name: file.name,
      size: file.size,
      extension,
    });
  }

  return {
    accepted,
    error: errorMessages.length > 0 ? errorMessages[0] : undefined,
  };
}
