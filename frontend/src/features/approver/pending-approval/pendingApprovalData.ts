import type { SelectOption } from "@/components/ui/Select";

export type ApproverCategoryKey = "sop" | "guideline" | "brd" | "srs";

export type ApproverStageKey =
  | "pending-it-team-lead"
  | "pending-it-devops"
  | "pending-it-assistant-manager"
  | "pending-it-manager";

export type ApproverPendingStatus =
  | "Pending Approval"
  | "In Approval"
  | "Approved"
  | "Revision Requested"
  | "Rejected";

export interface ApproverStageConfig {
  key: ApproverStageKey;
  label: string;
  roleTitle: string;
  description: string;
}

export interface PendingApprovalItem {
  id: string;
  documentType: ApproverCategoryKey;
  stage: ApproverStageKey;
  documentNumber: string;
  documentName: string;
  revision: string;
  submittedDate: string;
  currentApprover: string;
  requestor: string;
  department: string;
  relatedProject: string;
  description: string;
  status: ApproverPendingStatus;
}

export interface PendingApprovalFilterValues {
  department: string;
  relatedProject: string;
  status: string;
}

export const APPROVER_STAGE_CONFIGS: Record<
  ApproverStageKey,
  ApproverStageConfig
> = {
  "pending-it-team-lead": {
    key: "pending-it-team-lead",
    label: "Pending IT Team Lead",
    roleTitle: "IT Team Lead",
    description:
      "Review documents that are currently waiting for your approval. Click action to approve or review the document.",
  },
  "pending-it-devops": {
    key: "pending-it-devops",
    label: "Pending IT DevOps",
    roleTitle: "IT DevOps",
    description:
      "Review documents assigned to IT DevOps stage before forwarding to the next approver.",
  },
  "pending-it-assistant-manager": {
    key: "pending-it-assistant-manager",
    label: "Pending IT Assistant Manager",
    roleTitle: "IT Assistant Manager",
    description:
      "Review documents awaiting IT Assistant Manager verification and approval.",
  },
  "pending-it-manager": {
    key: "pending-it-manager",
    label: "Pending IT Manager",
    roleTitle: "IT Manager",
    description:
      "Review documents awaiting final IT Manager approval and sign-off.",
  },
};

export const APPROVER_CATEGORY_KEYS: ApproverCategoryKey[] = [
  "sop",
  "guideline",
  "brd",
  "srs",
];

export const APPROVER_STAGE_KEYS: ApproverStageKey[] = [
  "pending-it-team-lead",
  "pending-it-devops",
  "pending-it-assistant-manager",
  "pending-it-manager",
];

export function isApproverCategoryKey(
  value: string
): value is ApproverCategoryKey {
  return APPROVER_CATEGORY_KEYS.includes(value as ApproverCategoryKey);
}

export function isApproverStageKey(value: string): value is ApproverStageKey {
  return APPROVER_STAGE_KEYS.includes(value as ApproverStageKey);
}

export const APPROVER_PENDING_STATUS_OPTIONS: SelectOption[] = [
  { label: "Pending Approval", value: "Pending Approval" },
  { label: "In Approval", value: "In Approval" },
  { label: "Approved", value: "Approved" },
  { label: "Revision Requested", value: "Revision Requested" },
  { label: "Rejected", value: "Rejected" },
];

export function getStatusOptionsForStage(
  stage: ApproverStageKey
): SelectOption[] {
  if (stage === "pending-it-team-lead") {
    return [
      { label: "Pending Approval", value: "Pending Approval" },
      { label: "Approved", value: "Approved" },
      { label: "Revision Requested", value: "Revision Requested" },
      { label: "Rejected", value: "Rejected" },
    ];
  }

  return [
    { label: "In Approval", value: "In Approval" },
    { label: "Approved", value: "Approved" },
    { label: "Revision Requested", value: "Revision Requested" },
    { label: "Rejected", value: "Rejected" },
  ];
}

export const PENDING_APPROVAL_DATA: PendingApprovalItem[] = [
  {
    id: "app-gdl-tl-1",
    documentType: "guideline",
    stage: "pending-it-team-lead",
    documentNumber: "PTSME-IT-APPS-GUIDELINE-002",
    documentName: "GUIDELINE REQUEST OVERTIME",
    revision: "Rev0",
    submittedDate: "05/09/2026",
    currentApprover: "Reni Wahdini",
    requestor: "Neli Fauziyah",
    department: "IT",
    relatedProject: "ISS Application",
    description:
      "Operational guideline for submitting and verifying overtime requests in the internal portal.",
    status: "Pending Approval",
  },
  {
    id: "app-gdl-tl-2",
    documentType: "guideline",
    stage: "pending-it-team-lead",
    documentNumber: "PTSME-IT-APPS-GUIDELINE-009",
    documentName: "GUIDELINE ACCESS PROVISIONING",
    revision: "Rev1",
    submittedDate: "08/09/2026",
    currentApprover: "Deni Andrean",
    requestor: "Rafi Pratama",
    department: "IT",
    relatedProject: "Internal Portal Upgrade",
    description:
      "Standard access provisioning checklist for new application environments.",
    status: "Pending Approval",
  },
  {
    id: "app-gdl-tl-3",
    documentType: "guideline",
    stage: "pending-it-team-lead",
    documentNumber: "PTSME-OPS-APPS-GUIDELINE-004",
    documentName: "GUIDELINE DEPLOYMENT HANDOVER",
    revision: "Rev0",
    submittedDate: "10/09/2026",
    currentApprover: "Deni Andrean",
    requestor: "Siti Aminah",
    department: "OPERATIONS",
    relatedProject: "Approval Document System",
    description:
      "Handover guideline between application support and yard operations teams.",
    status: "Pending Approval",
  },
  {
    id: "app-sop-tl-1",
    documentType: "sop",
    stage: "pending-it-team-lead",
    documentNumber: "PTSME-IT-APPS-SOP-014",
    documentName: "SOP INCIDENT ESCALATION",
    revision: "Rev2",
    submittedDate: "09/09/2026",
    currentApprover: "Deni Andrean",
    requestor: "Neli Fauziyah",
    department: "IT",
    relatedProject: "Internal Portal Upgrade",
    description:
      "Standard operating procedure for incident escalation and resolution SLA.",
    status: "Pending Approval",
  },
  {
    id: "app-sop-tl-2",
    documentType: "sop",
    stage: "pending-it-team-lead",
    documentNumber: "PTSME-HR-APPS-SOP-007",
    documentName: "SOP ONBOARDING SYSTEM ACCESS",
    revision: "Rev1",
    submittedDate: "07/09/2026",
    currentApprover: "Deni Andrean",
    requestor: "Rafi Pratama",
    department: "HR",
    relatedProject: "ISS Application",
    description:
      "Procedure for provisioning corporate system accounts during employee onboarding.",
    status: "Pending Approval",
  },
  {
    id: "app-brd-tl-1",
    documentType: "brd",
    stage: "pending-it-team-lead",
    documentNumber: "PTSME-IT-APPS-BRD-011",
    documentName: "BRD VENDOR PORTAL INTEGRATION",
    revision: "Rev1",
    submittedDate: "08/09/2026",
    currentApprover: "Deni Andrean",
    requestor: "Neli Fauziyah",
    department: "IT",
    relatedProject: "Approval Document System",
    description:
      "Business requirement document for external vendor portal synchronization.",
    status: "Pending Approval",
  },
  {
    id: "app-brd-tl-2",
    documentType: "brd",
    stage: "pending-it-team-lead",
    documentNumber: "PTSME-FIN-APPS-BRD-008",
    documentName: "BRD AUTOMATED INVOICE MATCHING",
    revision: "Rev0",
    submittedDate: "04/09/2026",
    currentApprover: "Deni Andrean",
    requestor: "Siti Aminah",
    department: "FINANCE",
    relatedProject: "PCMS Application",
    description:
      "Business requirement specification for three-way invoice matching workflow.",
    status: "Pending Approval",
  },
  {
    id: "app-srs-tl-1",
    documentType: "srs",
    stage: "pending-it-team-lead",
    documentNumber: "PTSME-IT-APPS-SRS-013",
    documentName: "SRS APPLICATION PCMS",
    revision: "Rev1",
    submittedDate: "10/09/2026",
    currentApprover: "Deni Andrean",
    requestor: "Neli Fauziyah",
    department: "IT",
    relatedProject: "PCMS Application",
    description:
      "Software requirement specification for PCMS access control and audit logging.",
    status: "Pending Approval",
  },
  {
    id: "app-srs-tl-2",
    documentType: "srs",
    stage: "pending-it-team-lead",
    documentNumber: "PTSME-ENG-APPS-SRS-009",
    documentName: "SRS DOCUMENT WATERMARK ENGINE",
    revision: "Rev0",
    submittedDate: "06/09/2026",
    currentApprover: "Deni Andrean",
    requestor: "Rafi Pratama",
    department: "ENGINEERING",
    relatedProject: "Overhead (YARD)",
    description:
      "Technical specification for controlled PDF watermarking upon approval completion.",
    status: "Pending Approval",
  },
  {
    id: "app-gdl-dev-1",
    documentType: "guideline",
    stage: "pending-it-devops",
    documentNumber: "PTSME-IT-APPS-GUIDELINE-002",
    documentName: "GUIDELINE REQUEST OVERTIME",
    revision: "Rev0",
    submittedDate: "05/09/2026",
    currentApprover: "Deni Andrean",
    requestor: "Neli Fauziyah",
    department: "IT",
    relatedProject: "ISS Application",
    description:
      "Operational guideline for submitting and verifying overtime requests in the internal portal.",
    status: "In Approval",
  },
  {
    id: "app-gdl-dev-2",
    documentType: "guideline",
    stage: "pending-it-devops",
    documentNumber: "PTSME-IT-APPS-GUIDELINE-010",
    documentName: "GUIDELINE CI/CD RELEASE CHECKLIST",
    revision: "Rev1",
    submittedDate: "09/09/2026",
    currentApprover: "Reni Wahdini",
    requestor: "Neli Fauziyah",
    department: "IT",
    relatedProject: "Approval Document System",
    description:
      "Production release checklist and rollback verification guideline.",
    status: "In Approval",
  },
  {
    id: "app-sop-dev-1",
    documentType: "sop",
    stage: "pending-it-devops",
    documentNumber: "PTSME-IT-APPS-SOP-015",
    documentName: "SOP DATABASE BACKUP RECOVERY",
    revision: "Rev0",
    submittedDate: "08/09/2026",
    currentApprover: "Deni Andrean",
    requestor: "Rafi Pratama",
    department: "IT",
    relatedProject: "Internal Portal Upgrade",
    description:
      "Scheduled backup verification and point-in-time recovery procedure.",
    status: "In Approval",
  },
  {
    id: "app-sop-dev-2",
    documentType: "sop",
    stage: "pending-it-devops",
    documentNumber: "PTSME-OPS-APPS-SOP-009",
    documentName: "SOP SERVER PATCH DEPLOYMENT",
    revision: "Rev1",
    submittedDate: "06/09/2026",
    currentApprover: "Reni Wahdini",
    requestor: "Siti Aminah",
    department: "OPERATIONS",
    relatedProject: "Overhead (YARD)",
    description:
      "Standard operating procedure for monthly production patch deployment.",
    status: "In Approval",
  },
  {
    id: "app-brd-dev-1",
    documentType: "brd",
    stage: "pending-it-devops",
    documentNumber: "PTSME-IT-APPS-BRD-014",
    documentName: "BRD CONTAINER PIPELINE TELEMETRY",
    revision: "Rev0",
    submittedDate: "09/09/2026",
    currentApprover: "Deni Andrean",
    requestor: "Neli Fauziyah",
    department: "IT",
    relatedProject: "Approval Document System",
    description:
      "Business requirements for centralized container build and deployment logs.",
    status: "In Approval",
  },
  {
    id: "app-srs-dev-1",
    documentType: "srs",
    stage: "pending-it-devops",
    documentNumber: "PTSME-IT-APPS-SRS-016",
    documentName: "SRS ZERO DOWNTIME DEPLOYMENT",
    revision: "Rev1",
    submittedDate: "07/09/2026",
    currentApprover: "Deni Andrean",
    requestor: "Rafi Pratama",
    department: "IT",
    relatedProject: "Internal Portal Upgrade",
    description:
      "Technical specification for blue-green deployment health check orchestration.",
    status: "In Approval",
  },
  {
    id: "app-gdl-am-1",
    documentType: "guideline",
    stage: "pending-it-assistant-manager",
    documentNumber: "PTSME-IT-APPS-GUIDELINE-002",
    documentName: "GUIDELINE REQUEST OVERTIME",
    revision: "Rev0",
    submittedDate: "05/09/2026",
    currentApprover: "Mahmud Amma Rizki",
    requestor: "Neli Fauziyah",
    department: "IT",
    relatedProject: "ISS Application",
    description:
      "Operational guideline for submitting and verifying overtime requests in the internal portal.",
    status: "In Approval",
  },
  {
    id: "app-gdl-am-2",
    documentType: "guideline",
    stage: "pending-it-assistant-manager",
    documentNumber: "PTSME-IT-APPS-GUIDELINE-011",
    documentName: "GUIDELINE CHANGE MANAGEMENT",
    revision: "Rev1",
    submittedDate: "08/09/2026",
    currentApprover: "Mahmud Amma Rizki",
    requestor: "Rafi Pratama",
    department: "IT",
    relatedProject: "Internal Portal Upgrade",
    description:
      "Change advisory review workflow guideline for application releases.",
    status: "In Approval",
  },
  {
    id: "app-sop-am-1",
    documentType: "sop",
    stage: "pending-it-assistant-manager",
    documentNumber: "PTSME-IT-APPS-SOP-016",
    documentName: "SOP PRODUCTION RELEASE SIGN-OFF",
    revision: "Rev1",
    submittedDate: "09/09/2026",
    currentApprover: "Mahmud Amma Rizki",
    requestor: "Neli Fauziyah",
    department: "IT",
    relatedProject: "Approval Document System",
    description:
      "Release verification and management sign-off standard operating procedure.",
    status: "In Approval",
  },
  {
    id: "app-brd-am-1",
    documentType: "brd",
    stage: "pending-it-assistant-manager",
    documentNumber: "PTSME-IT-APPS-BRD-012",
    documentName: "BRD APPROVAL AUDIT DASHBOARD",
    revision: "Rev1",
    submittedDate: "07/09/2026",
    currentApprover: "Mahmud Amma Rizki",
    requestor: "Neli Fauziyah",
    department: "IT",
    relatedProject: "Approval Document System",
    description:
      "Requirements for management audit visibility across active approval queues.",
    status: "In Approval",
  },
  {
    id: "app-srs-am-1",
    documentType: "srs",
    stage: "pending-it-assistant-manager",
    documentNumber: "PTSME-IT-APPS-SRS-017",
    documentName: "SRS ROLE PERMISSION MATRIX",
    revision: "Rev0",
    submittedDate: "06/09/2026",
    currentApprover: "Mahmud Amma Rizki",
    requestor: "Siti Aminah",
    department: "IT",
    relatedProject: "PCMS Application",
    description:
      "Software requirement specification for multi-stage approval permission matrix.",
    status: "In Approval",
  },
  {
    id: "app-gdl-mgr-1",
    documentType: "guideline",
    stage: "pending-it-manager",
    documentNumber: "PTSME-IT-APPS-GUIDELINE-002",
    documentName: "GUIDELINE REQUEST OVERTIME",
    revision: "Rev0",
    submittedDate: "05/09/2026",
    currentApprover: "Wahyu",
    requestor: "Neli Fauziyah",
    department: "IT",
    relatedProject: "ISS Application",
    description:
      "Operational guideline for submitting and verifying overtime requests in the internal portal.",
    status: "Approved",
  },
  {
    id: "app-gdl-mgr-2",
    documentType: "guideline",
    stage: "pending-it-manager",
    documentNumber: "PTSME-IT-APPS-GUIDELINE-012",
    documentName: "GUIDELINE ENTERPRISE DATA RETENTION",
    revision: "Rev1",
    submittedDate: "04/09/2026",
    currentApprover: "Wahyu",
    requestor: "Neli Fauziyah",
    department: "IT",
    relatedProject: "Approval Document System",
    description:
      "Corporate retention and archival guideline for approved electronic documents.",
    status: "Approved",
  },
  {
    id: "app-sop-mgr-1",
    documentType: "sop",
    stage: "pending-it-manager",
    documentNumber: "PTSME-IT-APPS-SOP-018",
    documentName: "SOP ANNUAL SECURITY AUDIT",
    revision: "Rev2",
    submittedDate: "05/09/2026",
    currentApprover: "Wahyu",
    requestor: "Rafi Pratama",
    department: "IT",
    relatedProject: "Internal Portal Upgrade",
    description:
      "Standard operating procedure for yearly IT security compliance audits.",
    status: "Approved",
  },
  {
    id: "app-brd-mgr-1",
    documentType: "brd",
    stage: "pending-it-manager",
    documentNumber: "PTSME-FIN-APPS-BRD-015",
    documentName: "BRD EXECUTIVE APPROVAL SUMMARY",
    revision: "Rev1",
    submittedDate: "06/09/2026",
    currentApprover: "Wahyu",
    requestor: "Neli Fauziyah",
    department: "FINANCE",
    relatedProject: "ISS Application",
    description:
      "Executive reporting requirements for cross-department approval SLAs.",
    status: "Approved",
  },
  {
    id: "app-srs-mgr-1",
    documentType: "srs",
    stage: "pending-it-manager",
    documentNumber: "PTSME-IT-APPS-SRS-014",
    documentName: "SRS SINGLE SIGN-ON PORTAL",
    revision: "Rev2",
    submittedDate: "06/09/2026",
    currentApprover: "Wahyu",
    requestor: "Siti Aminah",
    department: "IT",
    relatedProject: "Internal Portal Upgrade",
    description:
      "Authentication integration specification for enterprise SSO sign-in.",
    status: "Approved",
  },
];
