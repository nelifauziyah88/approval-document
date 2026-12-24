import type { ApprovalStageStatus } from "@/features/requestor/document-detail/documentDetailData";
import type { SubmissionItem } from "@/features/requestor/my-submission/mySubmissionData";
import type { DocumentTypeKey } from "@/features/requestor/upload-document/constants";
import { OTHER_PENDING_DOCUMENTS } from "../other-documents/otherPendingData";
import {
  type ApproverStageKey,
  PENDING_APPROVAL_DATA,
} from "../pending-approval/pendingApprovalData";

export type ApproverReviewOverallStatus =
  | "Pending Approval"
  | "In Approval"
  | "Completed"
  | "Rejected";

export interface ApproverSequentialStage {
  id: string;
  order: number;
  authority: string;
  approverName: string;
  roleTitle: string;
  signatureText?: string;
  dateTime: string;
  status: ApprovalStageStatus;
  includeInDocument: boolean;
}

export interface ApproverDocumentReviewRecord {
  id: string;
  documentType: DocumentTypeKey;
  stage: ApproverStageKey;
  documentNumber: string;
  documentName: string;
  revision: string;
  uploadedDate: string;
  uploadedBy: string;
  department: string;
  relatedProject: string;
  description: string;
  overallStatus: ApproverReviewOverallStatus;
  approverName?: string;
  approverRole?: string;
  rejectionReason?: string;
}

const OTHER_DOCUMENT_REVIEW_RECORDS: ApproverDocumentReviewRecord[] =
  OTHER_PENDING_DOCUMENTS.map((item) => ({
    id: item.id,
    documentType: "other-documents",
    stage: "team-lead",
    documentNumber: item.documentNumber,
    documentName: item.documentName,
    revision: item.revision,
    uploadedDate: item.submittedDate,
    uploadedBy: item.requestor,
    department: item.department,
    relatedProject: item.relatedProject,
    description: item.description,
    approverName: item.approverName,
    approverRole: item.approverRole,
    overallStatus:
      item.status === "Approved"
        ? "Completed"
        : item.status === "In Approval"
          ? "In Approval"
          : item.status === "Rejected"
            ? "Rejected"
            : "Pending Approval",
    rejectionReason: item.rejectReason !== "-" ? item.rejectReason : undefined,
  }));

const SEQUENTIAL_STAGE_BLUEPRINTS: Array<{
  order: number;
  stageKey: ApproverStageKey;
  authority: string;
  approverName: string;
  roleTitle: string;
  includeInDocument: boolean;
}> = [
  {
    order: 1,
    stageKey: "team-lead",
    authority: "Prepared By",
    approverName: "Reni Wahdini",
    roleTitle: "IT Team Lead",
    includeInDocument: true,
  },
  {
    order: 2,
    stageKey: "devops",
    authority: "Reviewed By",
    approverName: "Deni Andrean",
    roleTitle: "IT DevOps",
    includeInDocument: true,
  },
  {
    order: 3,
    stageKey: "assistant-manager",
    authority: "Approved By",
    approverName: "Mahmud Amma Rizki",
    roleTitle: "IT Assistant Manager",
    includeInDocument: true,
  },
  {
    order: 4,
    stageKey: "manager",
    authority: "Final Approval",
    approverName: "Wahyu",
    roleTitle: "IT Manager",
    includeInDocument: false,
  },
];

export function toSignatureMonogram(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function formatCurrentApprovalTimestamp(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();
  const hh = String(now.getHours()).padStart(2, "0");
  const min = String(now.getMinutes()).padStart(2, "0");
  return `${dd}/${mm}/${yyyy} ${hh}:${min}`;
}

export function findReviewRecord(
  documentType: DocumentTypeKey,
  requestedId: string | null,
  requestedStage: string | null
): ApproverDocumentReviewRecord | null {
  if (documentType === "other-documents") {
    if (requestedId) {
      const exactOther = OTHER_DOCUMENT_REVIEW_RECORDS.find(
        (item) => item.id === requestedId
      );
      if (exactOther) {
        return exactOther;
      }
    }
    return OTHER_DOCUMENT_REVIEW_RECORDS[0] ?? null;
  }

  const categoryItems = PENDING_APPROVAL_DATA.filter(
    (item) => item.documentType === documentType
  );

  const matchedItem =
    (requestedId
      ? categoryItems.find((item) => item.id === requestedId)
      : undefined) ??
    (requestedStage
      ? categoryItems.find((item) => item.stage === requestedStage)
      : undefined) ??
    categoryItems[0];

  if (!matchedItem) {
    return null;
  }

  const initialOverallStatus: ApproverReviewOverallStatus =
    matchedItem.status === "Approved"
      ? "Completed"
      : matchedItem.status === "In Approval"
        ? "In Approval"
        : matchedItem.status === "Rejected"
          ? "Rejected"
          : "Pending Approval";

  return {
    id: matchedItem.id,
    documentType: matchedItem.documentType,
    stage: matchedItem.stage,
    documentNumber: matchedItem.documentNumber,
    documentName: matchedItem.documentName,
    revision: matchedItem.revision,
    uploadedDate: matchedItem.submittedDate,
    uploadedBy: matchedItem.requestor,
    department: matchedItem.department,
    relatedProject: matchedItem.relatedProject,
    description: matchedItem.description,
    overallStatus: initialOverallStatus,
  };
}

export function buildInitialStagesForRecord(
  record: ApproverDocumentReviewRecord
): {
  stages: ApproverSequentialStage[];
  activeTurnOrder: number | null;
} {
  if (record.documentType === "other-documents") {
    const singleApprover: ApproverSequentialStage = {
      id: `${record.id}-single`,
      order: 1,
      authority: "Authorized Approver",
      approverName: record.approverName ?? "Mahmud Amma Rizki",
      roleTitle: record.approverRole ?? "Section Manager",
      dateTime: "—",
      status: "Pending",
      includeInDocument: true,
    };
    return {
      stages: [singleApprover],
      activeTurnOrder: 1,
    };
  }

  const stageOrderMap: Record<ApproverStageKey, number> = {
    "team-lead": 1,
    devops: 2,
    "assistant-manager": 3,
    manager: 4,
  };

  const targetOrder = stageOrderMap[record.stage] ?? 1;
  const isCompletedAlready = record.overallStatus === "Completed";

  const stages: ApproverSequentialStage[] = SEQUENTIAL_STAGE_BLUEPRINTS.map(
    (blueprint) => {
      if (isCompletedAlready || blueprint.order < targetOrder) {
        return {
          id: `${record.id}-stage-${blueprint.order}`,
          order: blueprint.order,
          authority: blueprint.authority,
          approverName: blueprint.approverName,
          roleTitle: blueprint.roleTitle,
          signatureText: toSignatureMonogram(blueprint.approverName),
          dateTime: `${record.uploadedDate} 09:${15 + blueprint.order * 10}`,
          status: "Approved",
          includeInDocument: blueprint.includeInDocument,
        };
      }

      return {
        id: `${record.id}-stage-${blueprint.order}`,
        order: blueprint.order,
        authority: blueprint.authority,
        approverName: blueprint.approverName,
        roleTitle: blueprint.roleTitle,
        dateTime: "—",
        status: "Pending",
        includeInDocument: blueprint.includeInDocument,
      };
    }
  );

  return {
    stages,
    activeTurnOrder: isCompletedAlready ? null : targetOrder,
  };
}

export function toReviewSubmissionItem(
  record: ApproverDocumentReviewRecord,
  overallStatus: ApproverReviewOverallStatus
): SubmissionItem {
  const mappedStatus =
    overallStatus === "In Approval"
      ? "In Approval"
      : overallStatus === "Completed"
        ? "In Approval"
        : "Pending Approval";

  return {
    id: record.id,
    documentType: record.documentType,
    documentNumber: record.documentNumber,
    documentName: record.documentName,
    revision: record.revision,
    submittedDate: record.uploadedDate,
    currentApprover: "Pending Review",
    requestor: record.uploadedBy,
    department: record.department,
    relatedProject: record.relatedProject,
    description: record.description,
    status: mappedStatus,
  };
}
