import type { SelectOption } from "@/components/ui/Select";

export interface OtherRejectedDocumentItem {
  id: string;
  documentTypeLabel: string;
  documentNumber: string;
  documentName: string;
  revision: string;
  submittedDate: string;
  currentApprover: string;
  rejectReason: string;
  requestor: string;
  department: string;
  relatedProject: string;
  status: "Rejected";
}

export interface OtherRejectedFilterValues {
  department: string;
  relatedProject: string;
  status: string;
}

export const OTHER_REJECTED_STATUS_OPTIONS: SelectOption[] = [
  { label: "Rejected", value: "Rejected" },
];

export const OTHER_REJECTED_DOCUMENTS: OtherRejectedDocumentItem[] = [
  {
    id: "app-oth-rej-1",
    documentTypeLabel: "Other Document",
    documentNumber: "PTSME-OPS-APPS-OTHER-004",
    documentName: "MATERIAL REQUEST",
    revision: "Rev0",
    submittedDate: "05/09/2026",
    currentApprover: "Endah",
    rejectReason: "Revised the signed position",
    requestor: "Neli Fauziyah",
    department: "OPERATIONS",
    relatedProject: "Overhead (YARD)",
    status: "Rejected",
  },
  {
    id: "app-oth-rej-2",
    documentTypeLabel: "Other Document",
    documentNumber: "PTSME-IT-APPS-OTHER-007",
    documentName: "TEMPORARY SERVER ACCESS REQUEST",
    revision: "Rev1",
    submittedDate: "04/09/2026",
    currentApprover: "Deni Andrean",
    rejectReason: "Missing security clearance attachment and expiry period",
    requestor: "Rafi Pratama",
    department: "IT",
    relatedProject: "Internal Portal Upgrade",
    status: "Rejected",
  },
  {
    id: "app-oth-rej-3",
    documentTypeLabel: "Other Document",
    documentNumber: "PTSME-FIN-APPS-OTHER-012",
    documentName: "CAPEX REALLOCATION MEMO",
    revision: "Rev0",
    submittedDate: "02/09/2026",
    currentApprover: "Wahyu",
    rejectReason: "Cost center code does not match approved quarterly budget",
    requestor: "Siti Aminah",
    department: "FINANCE",
    relatedProject: "PCMS Application",
    status: "Rejected",
  },
  {
    id: "app-oth-rej-4",
    documentTypeLabel: "Other Document",
    documentNumber: "PTSME-HR-APPS-OTHER-015",
    documentName: "EXTERNAL VENDOR BADGE PERMIT",
    revision: "Rev1",
    submittedDate: "01/09/2026",
    currentApprover: "Mahmud Amma Rizki",
    rejectReason: "Incomplete contractor personnel list on page 2",
    requestor: "Neli Fauziyah",
    department: "HR",
    relatedProject: "ISS Application",
    status: "Rejected",
  },
];
