export type ApprovalFlowStatus = "Active" | "Inactive";

export interface AdminApprovalFlowItem {
  id: string;
  documentType: string;
  approvers: string[];
  status: ApprovalFlowStatus;
  updatedAt: number;
}

export const APPROVAL_FLOW_PAGE_SIZE = 5;

export const APPROVAL_FLOW_DOCUMENT_TYPE_OPTIONS: string[] = [
  "Guideline",
  "Form",
  "Report",
  "Letter",
  "Other Document",
  "SOP",
  "BRD",
  "SRS",
  "Contract",
  "Invoice",
  "Memo",
  "Policy",
];

export const APPROVAL_ROLE_OPTIONS: string[] = [
  "IT Team Lead",
  "IT DevOps",
  "IT Assistant Manager",
  "IT Manager",
  "Department Head",
  "Supervisor",
  "Manager",
  "HRD",
  "Admin",
  "Director",
];

export const INITIAL_APPROVAL_FLOWS: AdminApprovalFlowItem[] = [
  {
    id: "af-guideline",
    documentType: "Guideline",
    approvers: ["IT Manager", "Department Head", "Director"],
    status: "Active",
    updatedAt: 1760434000000,
  },
  {
    id: "af-form",
    documentType: "Form",
    approvers: ["Supervisor", "Department Head", "HRD"],
    status: "Active",
    updatedAt: 1760433000000,
  },
  {
    id: "af-report",
    documentType: "Report",
    approvers: ["Supervisor", "Manager", "Director"],
    status: "Active",
    updatedAt: 1760432000000,
  },
  {
    id: "af-letter",
    documentType: "Letter",
    approvers: ["Admin", "Manager", "Director"],
    status: "Active",
    updatedAt: 1760431000000,
  },
  {
    id: "af-other-document",
    documentType: "Other Document",
    approvers: ["Supervisor", "Manager", "IT Manager"],
    status: "Active",
    updatedAt: 1760430000000,
  },
];

export function formatApproverLabel(role: string): string {
  return role === "Department Head" ? "Dept Head" : role;
}
