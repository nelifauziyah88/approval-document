import type {
  SubmissionItem,
  SubmissionStatus,
} from "../my-submission/mySubmissionData";
import type { DocumentTypeKey } from "../upload-document/constants";

export type ApprovalStageStatus =
  | "Pending"
  | "In Approval"
  | "Approved"
  | "Rejected";

export interface SequentialApprovalStage {
  id: string;
  order: number;
  authority: string;
  approverName: string;
  roleTitle: string;
  signatureText?: string;
  date: string;
  status: ApprovalStageStatus;
  includeInDocument: boolean;
}

interface StageTemplate {
  authority: string;
  approverName: string;
  roleTitle: string;
  includeInDocument: boolean;
}

const FINAL_APPROVER_STAGE: StageTemplate = {
  authority: "Final Approval",
  approverName: "Pak Wahyu",
  roleTitle: "Document Feasibility Approver",
  includeInDocument: false,
};

const SEQUENTIAL_STAGE_TEMPLATES: Record<
  Exclude<DocumentTypeKey, "other-documents">,
  StageTemplate[]
> = {
  sop: [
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
    FINAL_APPROVER_STAGE,
  ],
  guideline: [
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
      roleTitle: "Section Manager",
      includeInDocument: true,
    },
    FINAL_APPROVER_STAGE,
  ],
  brd: [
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
    FINAL_APPROVER_STAGE,
  ],
  srs: [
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
    FINAL_APPROVER_STAGE,
  ],
};

function toSignatureMonogram(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function buildSequentialApprovalStages(
  submission: SubmissionItem
): SequentialApprovalStage[] {
  if (submission.documentType === "other-documents") {
    return [];
  }

  const templates = SEQUENTIAL_STAGE_TEMPLATES[submission.documentType];

  return templates.map((template, index) => {
    const order = index + 1;
    let status: ApprovalStageStatus = "Pending";
    let date = "—";
    let signatureText: string | undefined;

    if (submission.status === "In Approval") {
      if (index === 0) {
        status = "Approved";
        date = submission.submittedDate;
        signatureText = template.includeInDocument
          ? toSignatureMonogram(template.approverName)
          : undefined;
      } else if (index === 1) {
        status = "In Approval";
      }
    }

    return {
      id: `${submission.id}-stage-${order}`,
      order,
      authority: template.authority,
      approverName: template.approverName,
      roleTitle: template.roleTitle,
      signatureText,
      date,
      status,
      includeInDocument: template.includeInDocument,
    };
  });
}

export function buildOtherDocumentApprovers(
  submission: SubmissionItem
): SequentialApprovalStage[] {
  const configs =
    submission.customApprovers && submission.customApprovers.length > 0
      ? submission.customApprovers
      : [
          {
            authority: "Authorized Approver",
            approverName: "Mahmud Amma Rizki",
            roleTitle: submission.currentApprover || "Section Manager",
            signed: false,
          },
        ];

  return configs.map((config, index) => {
    const order = index + 1;
    const isSigned = submission.status !== "Draft" && Boolean(config.signed);

    return {
      id: `${submission.id}-approver-${order}`,
      order,
      authority: config.authority,
      approverName: config.approverName,
      roleTitle: config.roleTitle,
      signatureText: isSigned
        ? toSignatureMonogram(config.approverName)
        : undefined,
      date: isSigned ? config.signedDate || submission.submittedDate : "—",
      status: isSigned ? "Approved" : "Pending",
      includeInDocument: true,
    };
  });
}

export function deriveOtherDocumentStatus(
  submission: SubmissionItem,
  approvers: SequentialApprovalStage[]
): SubmissionStatus {
  if (submission.status === "Draft") {
    return "Draft";
  }

  const signedCount = approvers.filter(
    (approver) => approver.status === "Approved"
  ).length;

  return signedCount > 0 ? "In Approval" : "Pending Approval";
}
