export type DocumentTypeStatus = "Active" | "Inactive";

export type DocumentTypeSortKey =
  | "recently-updated"
  | "name-asc"
  | "name-desc"
  | "status";

export interface AdminDocumentTypeItem {
  id: string;
  name: string;
  description: string;
  status: DocumentTypeStatus;
  updatedAt: number;
}

export const DOCUMENT_TYPE_PAGE_SIZE = 7;

export const INITIAL_DOCUMENT_TYPES: AdminDocumentTypeItem[] = [
  {
    id: "dt-guideline",
    name: "Guideline",
    description: "Company guidelines / procedures",
    status: "Active",
    updatedAt: 1760434000000,
  },
  {
    id: "dt-form",
    name: "Form",
    description: "Request form",
    status: "Active",
    updatedAt: 1760433000000,
  },
  {
    id: "dt-report",
    name: "Report",
    description: "Activity report",
    status: "Active",
    updatedAt: 1760432000000,
  },
  {
    id: "dt-letter",
    name: "Letter",
    description: "Official letter",
    status: "Active",
    updatedAt: 1760431000000,
  },
  {
    id: "dt-other",
    name: "Other Document",
    description: "Other documents",
    status: "Active",
    updatedAt: 1760430000000,
  },
  {
    id: "dt-contract",
    name: "Contract",
    description: "Agreement document",
    status: "Inactive",
    updatedAt: 1760429000000,
  },
  {
    id: "dt-invoice",
    name: "Invoice",
    description: "Invoice document",
    status: "Active",
    updatedAt: 1760428000000,
  },
  {
    id: "dt-sop",
    name: "SOP",
    description: "Standard operating procedure",
    status: "Active",
    updatedAt: 1760427000000,
  },
  {
    id: "dt-brd",
    name: "BRD",
    description: "Business requirement document",
    status: "Active",
    updatedAt: 1760426000000,
  },
  {
    id: "dt-srs",
    name: "SRS",
    description: "Software requirement specification",
    status: "Active",
    updatedAt: 1760425000000,
  },
  {
    id: "dt-memo",
    name: "Memo",
    description: "Internal memorandum",
    status: "Inactive",
    updatedAt: 1760424000000,
  },
  {
    id: "dt-policy",
    name: "Policy",
    description: "Corporate governance policy",
    status: "Active",
    updatedAt: 1760423000000,
  },
];
