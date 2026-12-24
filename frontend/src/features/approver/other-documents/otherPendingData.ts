import type { SelectOption } from "@/components/ui/Select";

export type OtherPendingStatus =
  | "Pending Approval"
  | "In Approval"
  | "Approved"
  | "Rejected";

export interface OtherDocumentSignerSlot {
  id: string;
  roleTitle: string;
  signerName: string;
  signed: boolean;
  signedDate?: string;
  isCurrentApprover?: boolean;
}

export interface OtherPendingDocumentItem {
  id: string;
  documentTypeLabel: string;
  documentNumber: string;
  documentName: string;
  revision: string;
  submittedDate: string;
  signedCount: number;
  totalApprovers: number;
  approverName: string;
  approverRole: string;
  rejectReason: string;
  requestor: string;
  department: string;
  relatedProject: string;
  description: string;
  status: OtherPendingStatus;
  totalPages: number;
  signers: OtherDocumentSignerSlot[];
}

export interface OtherPendingFilterValues {
  department: string;
  relatedProject: string;
  status: string;
}

export const OTHER_PENDING_STATUS_OPTIONS: SelectOption[] = [
  { label: "Pending Approval", value: "Pending Approval" },
  { label: "In Approval", value: "In Approval" },
  { label: "Approved", value: "Approved" },
  { label: "Rejected", value: "Rejected" },
];

export const OTHER_PENDING_DOCUMENTS: OtherPendingDocumentItem[] = [
  {
    id: "app-oth-1",
    documentTypeLabel: "Other Document",
    documentNumber: "PTSME-OPS-APPS-OTHER-009",
    documentName: "MATERIAL REQUEST",
    revision: "Rev0",
    submittedDate: "05/09/2026",
    signedCount: 0,
    totalApprovers: 4,
    approverName: "Deni Andrean",
    approverRole: "Head of PMO",
    rejectReason: "-",
    requestor: "Neli Fauziyah",
    department: "OPERATIONS",
    relatedProject: "Overhead (YARD)",
    description:
      "Material request form for yard fabrication block C consumables and assembly components.",
    status: "Pending Approval",
    totalPages: 5,
    signers: [
      {
        id: "oth-1-s1",
        roleTitle: "Head of PMO",
        signerName: "Deni Andrean",
        signed: false,
        isCurrentApprover: true,
      },
      {
        id: "oth-1-s2",
        roleTitle: "Contract Manager",
        signerName: "Mahmud Amma Rizki",
        signed: false,
      },
      {
        id: "oth-1-s3",
        roleTitle: "HR Staff",
        signerName: "Reni Wahdini",
        signed: false,
      },
      {
        id: "oth-1-s4",
        roleTitle: "HR Manager",
        signerName: "Wahyu",
        signed: false,
      },
    ],
  },
  {
    id: "app-oth-2",
    documentTypeLabel: "Other Document",
    documentNumber: "PTSME-IT-APPS-OTHER-006",
    documentName: "INTERNAL MEMO SERVER MAINTENANCE",
    revision: "Rev1",
    submittedDate: "08/09/2026",
    signedCount: 1,
    totalApprovers: 2,
    approverName: "Deni Andrean",
    approverRole: "IT DevOps",
    rejectReason: "-",
    requestor: "Rafi Pratama",
    department: "IT",
    relatedProject: "Internal Portal Upgrade",
    description:
      "Internal memo regarding scheduled weekend maintenance and controlled service downtime notice.",
    status: "In Approval",
    totalPages: 5,
    signers: [
      {
        id: "oth-2-s1",
        roleTitle: "IT Team Lead",
        signerName: "Reni Wahdini",
        signed: true,
        signedDate: "08/09/2026",
      },
      {
        id: "oth-2-s2",
        roleTitle: "IT DevOps",
        signerName: "Deni Andrean",
        signed: false,
        isCurrentApprover: true,
      },
    ],
  },
  {
    id: "app-oth-3",
    documentTypeLabel: "Other Document",
    documentNumber: "PTSME-HR-APPS-OTHER-011",
    documentName: "VENDOR ACCESS CLEARANCE FORM",
    revision: "Rev0",
    submittedDate: "09/09/2026",
    signedCount: 0,
    totalApprovers: 1,
    approverName: "Deni Andrean",
    approverRole: "Section Manager",
    rejectReason: "-",
    requestor: "Siti Aminah",
    department: "HR",
    relatedProject: "ISS Application",
    description:
      "Temporary facility and system access clearance form for external commissioning engineers.",
    status: "Pending Approval",
    totalPages: 5,
    signers: [
      {
        id: "oth-3-s1",
        roleTitle: "Section Manager",
        signerName: "Deni Andrean",
        signed: false,
        isCurrentApprover: true,
      },
    ],
  },
  {
    id: "app-oth-4",
    documentTypeLabel: "Other Document",
    documentNumber: "PTSME-ENG-APPS-OTHER-014",
    documentName: "EQUIPMENT TRANSFER HANDOVER",
    revision: "Rev2",
    submittedDate: "10/09/2026",
    signedCount: 2,
    totalApprovers: 3,
    approverName: "Deni Andrean",
    approverRole: "IT Manager",
    rejectReason: "-",
    requestor: "Neli Fauziyah",
    department: "ENGINEERING",
    relatedProject: "PCMS Application",
    description:
      "Inter-department equipment handover record for calibrated testing hardware relocation.",
    status: "In Approval",
    totalPages: 5,
    signers: [
      {
        id: "oth-4-s1",
        roleTitle: "Operations Lead",
        signerName: "Reni Wahdini",
        signed: true,
        signedDate: "10/09/2026",
      },
      {
        id: "oth-4-s2",
        roleTitle: "Asset Control",
        signerName: "Mahmud Amma Rizki",
        signed: true,
        signedDate: "10/09/2026",
      },
      {
        id: "oth-4-s3",
        roleTitle: "IT Manager",
        signerName: "Deni Andrean",
        signed: false,
        isCurrentApprover: true,
      },
    ],
  },
  {
    id: "app-oth-5",
    documentTypeLabel: "Other Document",
    documentNumber: "PTSME-FIN-APPS-OTHER-017",
    documentName: "BUDGET REALLOCATION JUSTIFICATION",
    revision: "Rev1",
    submittedDate: "11/09/2026",
    signedCount: 0,
    totalApprovers: 2,
    approverName: "Deni Andrean",
    approverRole: "Finance Controller",
    rejectReason: "-",
    requestor: "Rafi Pratama",
    department: "FINANCE",
    relatedProject: "Approval Document System",
    description:
      "Supporting memo for Q4 software licensing budget reallocation across application support.",
    status: "Pending Approval",
    totalPages: 5,
    signers: [
      {
        id: "oth-5-s1",
        roleTitle: "Finance Controller",
        signerName: "Deni Andrean",
        signed: false,
        isCurrentApprover: true,
      },
      {
        id: "oth-5-s2",
        roleTitle: "IT Manager",
        signerName: "Wahyu",
        signed: false,
      },
    ],
  },
];

export function findOtherPendingDocumentById(
  id: string | null
): OtherPendingDocumentItem {
  if (id) {
    const matched = OTHER_PENDING_DOCUMENTS.find((item) => item.id === id);
    if (matched) {
      return matched;
    }
  }
  return OTHER_PENDING_DOCUMENTS[0];
}
