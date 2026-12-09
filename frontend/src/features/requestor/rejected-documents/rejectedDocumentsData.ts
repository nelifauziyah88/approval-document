import type { SelectOption } from "@/components/ui/Select";
import type { SequentialApprovalStage } from "../document-detail/documentDetailData";
import type { SubmissionItem } from "../my-submission/mySubmissionData";
import type { DocumentTypeKey } from "../upload-document/constants";

export interface RejectedDocumentItem {
  id: string;
  documentType: DocumentTypeKey;
  documentNumber: string;
  documentName: string;
  revision: string;
  submittedDate: string;
  rejectedDate: string;
  rejectedBy: string;
  rejectedAuthority: string;
  rejectedStageOrder: number;
  rejectionReason: string;
  requestor: string;
  department: string;
  relatedProject: string;
  description: string;
  status: "Rejected";
  hasDocx: boolean;
  hasPdf: boolean;
}

export interface RejectedFilterValues {
  department: string;
  relatedProject: string;
  status: string;
}

export const REJECTED_STATUS_OPTIONS: SelectOption[] = [
  { label: "Rejected", value: "Rejected" },
];

export const REJECTED_DOCUMENTS_DATA: RejectedDocumentItem[] = [
  {
    id: "rej-gdl-1",
    documentType: "guideline",
    documentNumber: "PTSME-IT-APPS-GUIDELINE-008",
    documentName: "GUIDELINE ISS",
    revision: "Rev1",
    submittedDate: "09/09/2026",
    rejectedDate: "11/09/2026",
    rejectedBy: "Deni Andrean",
    rejectedAuthority: "Team Lead (Verified By)",
    rejectedStageOrder: 2,
    rejectionReason: "Please revise the layout according to the latest standard.",
    requestor: "Neli Fauziyah",
    department: "IT",
    relatedProject: "ISS Application",
    description:
      "Guideline for ISS operational workflow and user role guidelines.",
    status: "Rejected",
    hasDocx: true,
    hasPdf: true,
  },
  {
    id: "rej-gdl-2",
    documentType: "guideline",
    documentNumber: "PTSME-IT-APPS-GUIDELINE-007",
    documentName: "GUIDELINE IT FORM",
    revision: "Rev0",
    submittedDate: "07/09/2026",
    rejectedDate: "10/09/2026",
    rejectedBy: "Mahmud Amma Rizki",
    rejectedAuthority: "Assistant Manager (Approved By)",
    rejectedStageOrder: 3,
    rejectionReason: "Incomplete supporting documents attached in appendix.",
    requestor: "Neli Fauziyah",
    department: "IT",
    relatedProject: "Approval Document System",
    description: "Guideline for submitting standardized IT request forms.",
    status: "Rejected",
    hasDocx: true,
    hasPdf: true,
  },
  {
    id: "rej-gdl-3",
    documentType: "guideline",
    documentNumber: "PTSME-OPS-APPS-GUIDELINE-003",
    documentName: "GUIDELINE YARD PERMIT",
    revision: "Rev0",
    submittedDate: "01/09/2026",
    rejectedDate: "04/09/2026",
    rejectedBy: "Reni Wahdini",
    rejectedAuthority: "Document Coordinator (Reviewed By)",
    rejectedStageOrder: 1,
    rejectionReason: "Missing HSE sign-off reference on section 3.2.",
    requestor: "Neli Fauziyah",
    department: "OPERATIONS",
    relatedProject: "Overhead (YARD)",
    description: "Yard work permit submission guideline for field contractors.",
    status: "Rejected",
    hasDocx: true,
    hasPdf: false,
  },
  {
    id: "rej-sop-1",
    documentType: "sop",
    documentNumber: "PTSME-IT-APPS-SOP-012",
    documentName: "SOP INCIDENT ESCALATION",
    revision: "Rev2",
    submittedDate: "06/09/2026",
    rejectedDate: "09/09/2026",
    rejectedBy: "Reni Wahdini",
    rejectedAuthority: "QA & Document Control (Checked By)",
    rejectedStageOrder: 2,
    rejectionReason: "SLA escalation matrix does not match current IT policy.",
    requestor: "Neli Fauziyah",
    department: "IT",
    relatedProject: "Internal Portal Upgrade",
    description: "Standard operating procedure for Tier-1 and Tier-2 incidents.",
    status: "Rejected",
    hasDocx: true,
    hasPdf: true,
  },
  {
    id: "rej-sop-2",
    documentType: "sop",
    documentNumber: "PTSME-HR-APPS-SOP-005",
    documentName: "SOP CUTI TAHUNAN KARYAWAN",
    revision: "Rev1",
    submittedDate: "02/09/2026",
    rejectedDate: "05/09/2026",
    rejectedBy: "Mahmud Amma Rizki",
    rejectedAuthority: "Section Manager (Approved By)",
    rejectedStageOrder: 3,
    rejectionReason: "Approval threshold for extended leave requires HR Director.",
    requestor: "Neli Fauziyah",
    department: "HR",
    relatedProject: "ISS Application",
    description: "Annual leave submission and manager approval SOP.",
    status: "Rejected",
    hasDocx: true,
    hasPdf: true,
  },
  {
    id: "rej-brd-1",
    documentType: "brd",
    documentNumber: "PTSME-IT-APPS-BRD-010",
    documentName: "BRD VENDOR PORTAL INTEGRATION",
    revision: "Rev1",
    submittedDate: "05/09/2026",
    rejectedDate: "08/09/2026",
    rejectedBy: "Deni Andrean",
    rejectedAuthority: "Section Manager (Verified By)",
    rejectedStageOrder: 2,
    rejectionReason: "Scope boundaries and acceptance criteria need clarification.",
    requestor: "Neli Fauziyah",
    department: "IT",
    relatedProject: "Approval Document System",
    description: "Business requirement for external vendor portal sync.",
    status: "Rejected",
    hasDocx: true,
    hasPdf: true,
  },
  {
    id: "rej-brd-2",
    documentType: "brd",
    documentNumber: "PTSME-FIN-APPS-BRD-007",
    documentName: "BRD BUDGET REALIZATION REPORT",
    revision: "Rev0",
    submittedDate: "28/08/2026",
    rejectedDate: "01/09/2026",
    rejectedBy: "Pak Wahyu",
    rejectedAuthority: "Document Feasibility Approver (Final Approval)",
    rejectedStageOrder: 4,
    rejectionReason: "Cost center mapping table is outdated for Q4 fiscal year.",
    requestor: "Neli Fauziyah",
    department: "FINANCE",
    relatedProject: "ISS Application",
    description: "Business requirement for automated monthly budget reports.",
    status: "Rejected",
    hasDocx: true,
    hasPdf: true,
  },
  {
    id: "rej-srs-1",
    documentType: "srs",
    documentNumber: "PTSME-IT-APPS-SRS-011",
    documentName: "SRS APPLICATION PCMS",
    revision: "Rev1",
    submittedDate: "08/09/2026",
    rejectedDate: "10/09/2026",
    rejectedBy: "Reni Wahdini",
    rejectedAuthority: "IT Security Lead (Verified By)",
    rejectedStageOrder: 2,
    rejectionReason:
      "Role-based access control matrix missing audit logging specification.",
    requestor: "Neli Fauziyah",
    department: "IT",
    relatedProject: "PCMS Application",
    description: "Software requirement specification for PCMS application.",
    status: "Rejected",
    hasDocx: true,
    hasPdf: true,
  },
  {
    id: "rej-srs-2",
    documentType: "srs",
    documentNumber: "PTSME-ENG-APPS-SRS-006",
    documentName: "SRS CAD VIEWER MODULE",
    revision: "Rev0",
    submittedDate: "30/08/2026",
    rejectedDate: "03/09/2026",
    rejectedBy: "Deni Andrean",
    rejectedAuthority: "Tech Lead (Reviewed By)",
    rejectedStageOrder: 1,
    rejectionReason: "File size limit and rendering latency targets not specified.",
    requestor: "Neli Fauziyah",
    department: "ENGINEERING",
    relatedProject: "Overhead (YARD)",
    description: "Technical specification for browser-based CAD preview.",
    status: "Rejected",
    hasDocx: false,
    hasPdf: true,
  },
  {
    id: "rej-oth-1",
    documentType: "other-documents",
    documentNumber: "PTSME-OPS-APPS-OTHER-009",
    documentName: "MATERIAL REQUEST BLOCK C",
    revision: "Rev0",
    submittedDate: "04/09/2026",
    rejectedDate: "07/09/2026",
    rejectedBy: "Mahmud Amma Rizki",
    rejectedAuthority: "Section Manager",
    rejectedStageOrder: 1,
    rejectionReason:
      "Material quantity exceeds approved project allocation for Block C.",
    requestor: "Neli Fauziyah",
    department: "OPERATIONS",
    relatedProject: "Overhead (YARD)",
    description: "Material request form for yard fabrication block C.",
    status: "Rejected",
    hasDocx: true,
    hasPdf: true,
  },
  {
    id: "rej-oth-2",
    documentType: "other-documents",
    documentNumber: "PTSME-IT-APPS-OTHER-006",
    documentName: "INTERNAL MEMO SERVER MAINTENANCE",
    revision: "Rev1",
    submittedDate: "27/08/2026",
    rejectedDate: "29/08/2026",
    rejectedBy: "Deni Andrean",
    rejectedAuthority: "IT Infrastructure Manager",
    rejectedStageOrder: 1,
    rejectionReason:
      "Maintenance window conflicts with payroll cutoff schedule.",
    requestor: "Neli Fauziyah",
    department: "IT",
    relatedProject: "Internal Portal Upgrade",
    description: "Internal memo regarding scheduled weekend server maintenance.",
    status: "Rejected",
    hasDocx: true,
    hasPdf: true,
  },
];

function toSignatureMonogram(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function toRejectedSubmissionItem(
  item: RejectedDocumentItem
): SubmissionItem {
  return {
    id: item.id,
    documentType: item.documentType,
    documentNumber: item.documentNumber,
    documentName: item.documentName,
    revision: item.revision,
    submittedDate: item.submittedDate,
    currentApprover: item.rejectedBy,
    requestor: item.requestor,
    department: item.department,
    relatedProject: item.relatedProject,
    description: item.description,
    status: "Pending Approval",
  };
}

export function buildRejectedSequentialStages(
  item: RejectedDocumentItem
): SequentialApprovalStage[] {
  if (item.documentType === "other-documents") {
    return [];
  }

  const stageTemplates: Array<{
    authority: string;
    approverName: string;
    roleTitle: string;
    includeInDocument: boolean;
  }> =
    item.documentType === "sop"
      ? [
          {
            authority: "Reviewed By",
            approverName: "Deni Andrean",
            roleTitle: "Team Lead",
            includeInDocument: true,
          },
          {
            authority: "Checked By",
            approverName: "Reni Wahdini",
            roleTitle: "QA & Document Control",
            includeInDocument: true,
          },
          {
            authority: "Approved By",
            approverName: "Mahmud Amma Rizki",
            roleTitle: "Section Manager",
            includeInDocument: true,
          },
          {
            authority: "Final Approval",
            approverName: "Pak Wahyu",
            roleTitle: "Document Feasibility Approver",
            includeInDocument: false,
          },
        ]
      : item.documentType === "guideline"
        ? [
            {
              authority: "Reviewed By",
              approverName: "Reni Wahdini",
              roleTitle: "Document Coordinator",
              includeInDocument: true,
            },
            {
              authority: "Verified By",
              approverName: "Deni Andrean",
              roleTitle: "Team Lead",
              includeInDocument: true,
            },
            {
              authority: "Approved By",
              approverName: "Mahmud Amma Rizki",
              roleTitle: "Assistant Manager",
              includeInDocument: true,
            },
            {
              authority: "Final Approval",
              approverName: "Pak Wahyu",
              roleTitle: "Document Feasibility Approver",
              includeInDocument: false,
            },
          ]
        : item.documentType === "brd"
          ? [
              {
                authority: "Reviewed By",
                approverName: "Reni Wahdini",
                roleTitle: "Business Analyst Lead",
                includeInDocument: true,
              },
              {
                authority: "Verified By",
                approverName: "Deni Andrean",
                roleTitle: "Section Manager",
                includeInDocument: true,
              },
              {
                authority: "Approved By",
                approverName: "Mahmud Amma Rizki",
                roleTitle: "Department Head",
                includeInDocument: true,
              },
              {
                authority: "Final Approval",
                approverName: "Pak Wahyu",
                roleTitle: "Document Feasibility Approver",
                includeInDocument: false,
              },
            ]
          : [
              {
                authority: "Reviewed By",
                approverName: "Deni Andrean",
                roleTitle: "Tech Lead",
                includeInDocument: true,
              },
              {
                authority: "Verified By",
                approverName: "Reni Wahdini",
                roleTitle: "IT Security Lead",
                includeInDocument: true,
              },
              {
                authority: "Approved By",
                approverName: "Mahmud Amma Rizki",
                roleTitle: "Department Head",
                includeInDocument: true,
              },
              {
                authority: "Final Approval",
                approverName: "Pak Wahyu",
                roleTitle: "Document Feasibility Approver",
                includeInDocument: false,
              },
            ];

  return stageTemplates.map((template, index) => {
    const order = index + 1;

    if (order < item.rejectedStageOrder) {
      return {
        id: `${item.id}-stage-${order}`,
        order,
        authority: template.authority,
        approverName: template.approverName,
        roleTitle: template.roleTitle,
        signatureText: template.includeInDocument
          ? toSignatureMonogram(template.approverName)
          : undefined,
        date: item.submittedDate,
        status: "Approved",
        includeInDocument: template.includeInDocument,
      };
    }

    if (order === item.rejectedStageOrder) {
      return {
        id: `${item.id}-stage-${order}`,
        order,
        authority: template.authority,
        approverName: item.rejectedBy,
        roleTitle: template.roleTitle,
        signatureText: undefined,
        date: item.rejectedDate,
        status: "Rejected",
        includeInDocument: template.includeInDocument,
      };
    }

    return {
      id: `${item.id}-stage-${order}`,
      order,
      authority: template.authority,
      approverName: template.approverName,
      roleTitle: template.roleTitle,
      signatureText: undefined,
      date: "—",
      status: "Pending",
      includeInDocument: template.includeInDocument,
    };
  });
}

export function buildRejectedOtherApprovers(
  item: RejectedDocumentItem
): SequentialApprovalStage[] {
  return [
    {
      id: `${item.id}-approver-1`,
      order: 1,
      authority: item.rejectedAuthority,
      approverName: item.rejectedBy,
      roleTitle: item.rejectedAuthority,
      signatureText: undefined,
      date: item.rejectedDate,
      status: "Rejected",
      includeInDocument: true,
    },
  ];
}
