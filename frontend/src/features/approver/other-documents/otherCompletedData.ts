import type { SelectOption } from "@/components/ui/Select";
import type { OtherDocumentSignerSlot } from "./otherPendingData";

export interface OtherCompletedDocumentItem {
  id: string;
  documentTypeLabel: string;
  documentNumber: string;
  documentName: string;
  revision: string;
  submittedDate: string;
  completedDate: string;
  currentApprover: string;
  approverRole: string;
  requestor: string;
  department: string;
  relatedProject: string;
  description: string;
  status: "Completed";
  signers: OtherDocumentSignerSlot[];
}

export interface OtherCompletedFilterValues {
  department: string;
  relatedProject: string;
  status: string;
}

export const OTHER_COMPLETED_STATUS_OPTIONS: SelectOption[] = [
  { label: "Completed", value: "Completed" },
];

export const OTHER_COMPLETED_DOCUMENTS: OtherCompletedDocumentItem[] = [
  {
    id: "app-oth-cmp-1",
    documentTypeLabel: "Other Document",
    documentNumber: "PTSME-OPS-APPS-OTHER-003",
    documentName: "MATERIAL REQUEST",
    revision: "Rev0",
    submittedDate: "05/09/2026",
    completedDate: "07/09/2026",
    currentApprover: "Endah",
    approverRole: "HR Manager",
    requestor: "Neli Fauziyah",
    department: "OPERATIONS",
    relatedProject: "Overhead (YARD)",
    description:
      "Approved material request form for yard fabrication consumables and assembly support tools.",
    status: "Completed",
    signers: [
      {
        id: "cmp-1-s1",
        roleTitle: "Head of PMO",
        signerName: "Deni Andrean",
        signed: true,
        signedDate: "05/09/2026",
      },
      {
        id: "cmp-1-s2",
        roleTitle: "Contract Manager",
        signerName: "Mahmud Amma Rizki",
        signed: true,
        signedDate: "06/09/2026",
      },
      {
        id: "cmp-1-s3",
        roleTitle: "HR Staff",
        signerName: "Reni Wahdini",
        signed: true,
        signedDate: "06/09/2026",
      },
      {
        id: "cmp-1-s4",
        roleTitle: "HR Manager",
        signerName: "Endah",
        signed: true,
        signedDate: "07/09/2026",
      },
    ],
  },
  {
    id: "app-oth-cmp-2",
    documentTypeLabel: "Other Document",
    documentNumber: "PTSME-IT-APPS-OTHER-005",
    documentName: "INTERNAL MEMO NETWORK CUTOVER",
    revision: "Rev1",
    submittedDate: "02/09/2026",
    completedDate: "03/09/2026",
    currentApprover: "Deni Andrean",
    approverRole: "IT DevOps",
    requestor: "Rafi Pratama",
    department: "IT",
    relatedProject: "Internal Portal Upgrade",
    description:
      "Authorized internal memo covering planned network switchover window and fallback protocol.",
    status: "Completed",
    signers: [
      {
        id: "cmp-2-s1",
        roleTitle: "IT Team Lead",
        signerName: "Reni Wahdini",
        signed: true,
        signedDate: "02/09/2026",
      },
      {
        id: "cmp-2-s2",
        roleTitle: "IT DevOps",
        signerName: "Deni Andrean",
        signed: true,
        signedDate: "03/09/2026",
      },
    ],
  },
  {
    id: "app-oth-cmp-3",
    documentTypeLabel: "Other Document",
    documentNumber: "PTSME-HR-APPS-OTHER-008",
    documentName: "CONTRACTOR SAFETY INDUCTION CLEARANCE",
    revision: "Rev0",
    submittedDate: "01/09/2026",
    completedDate: "02/09/2026",
    currentApprover: "Mahmud Amma Rizki",
    approverRole: "Section Manager",
    requestor: "Siti Aminah",
    department: "HR",
    relatedProject: "ISS Application",
    description:
      "Completed site safety induction sign-off clearance for external inspection personnel.",
    status: "Completed",
    signers: [
      {
        id: "cmp-3-s1",
        roleTitle: "Section Manager",
        signerName: "Mahmud Amma Rizki",
        signed: true,
        signedDate: "02/09/2026",
      },
    ],
  },
  {
    id: "app-oth-cmp-4",
    documentTypeLabel: "Other Document",
    documentNumber: "PTSME-FIN-APPS-OTHER-010",
    documentName: "SOFTWARE LICENSE RENEWAL MEMO",
    revision: "Rev2",
    submittedDate: "28/08/2026",
    completedDate: "30/08/2026",
    currentApprover: "Wahyu",
    approverRole: "IT Manager",
    requestor: "Neli Fauziyah",
    department: "FINANCE",
    relatedProject: "Approval Document System",
    description:
      "Finalized budget approval memo for annual enterprise document platform subscription renewal.",
    status: "Completed",
    signers: [
      {
        id: "cmp-4-s1",
        roleTitle: "Finance Controller",
        signerName: "Endah",
        signed: true,
        signedDate: "29/08/2026",
      },
      {
        id: "cmp-4-s2",
        roleTitle: "IT Manager",
        signerName: "Wahyu",
        signed: true,
        signedDate: "30/08/2026",
      },
    ],
  },
];
