"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import * as React from "react";
import { DocumentInfoCard } from "@/features/requestor/document-detail/DocumentInfoCard";
import {
  DOCUMENT_TYPE_CONFIGS,
  type DocumentTypeKey,
} from "@/features/requestor/upload-document/constants";
import { ApproverShell } from "../components/ApproverShell";
import { isApproverCategoryKey } from "../pending-approval/pendingApprovalData";
import { ApproverDocumentPreviewCard } from "./ApproverDocumentPreviewCard";
import { ApproverReviewModals } from "./ApproverReviewModals";
import { ApproverSignatureProcessCard } from "./ApproverSignatureProcessCard";
import {
  type ApproverDocumentReviewRecord,
  type ApproverReviewOverallStatus,
  type ApproverSequentialStage,
  buildInitialStagesForRecord,
  findReviewRecord,
  formatCurrentApprovalTimestamp,
  toReviewSubmissionItem,
  toSignatureMonogram,
} from "./documentReviewData";

export interface ApproverDocumentReviewViewProps {
  documentType: DocumentTypeKey;
}

const OVERALL_STATUS_BADGE: Record<ApproverReviewOverallStatus, string> = {
  "Pending Approval": "border-amber-200 bg-[#FEF9E7] text-[#B45309]",
  "In Approval": "border-[#003EFF]/25 bg-[#003EFF]/10 text-[#003EFF]",
  Completed: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Rejected: "border-red-200 bg-[#FEF2F2] text-[#B91C1C]",
};

function ApproverDocumentReviewSession({
  initialRecord,
}: {
  initialRecord: ApproverDocumentReviewRecord;
}) {
  const router = useRouter();
  const initialSetup = React.useMemo(
    () => buildInitialStagesForRecord(initialRecord),
    [initialRecord]
  );

  const [stages, setStages] = React.useState<ApproverSequentialStage[]>(
    initialSetup.stages
  );
  const [activeTurnOrder, setActiveTurnOrder] = React.useState<number | null>(
    initialSetup.activeTurnOrder
  );
  const [overallStatus, setOverallStatus] =
    React.useState<ApproverReviewOverallStatus>(initialRecord.overallStatus);
  const [rejectionReason, setRejectionReason] = React.useState<string | null>(
    initialRecord.rejectionReason ?? null
  );
  const [statusNotice, setStatusNotice] = React.useState<string | null>(null);

  const [acceptStage, setAcceptStage] =
    React.useState<ApproverSequentialStage | null>(null);
  const [rejectStage, setRejectStage] =
    React.useState<ApproverSequentialStage | null>(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = React.useState(false);

  const backHref = isApproverCategoryKey(initialRecord.documentType)
    ? `/approver/${initialRecord.documentType}/${initialRecord.stage}`
    : "/approver/other-documents/pending";

  const adaptedSubmission = toReviewSubmissionItem(initialRecord, overallStatus);
  const isFinalized =
    overallStatus === "Completed" || overallStatus === "Rejected";
  const isFinalStage =
    initialRecord.documentType === "other-documents" ||
    (acceptStage !== null && acceptStage.order === stages.length);

  const handleConfirmAccept = (stage: ApproverSequentialStage) => {
    const timestamp = formatCurrentApprovalTimestamp();
    const signature = toSignatureMonogram(stage.approverName);

    const nextStages = stages.map((item) =>
      item.id === stage.id
        ? {
            ...item,
            status: "Approved" as const,
            signatureText: signature,
            dateTime: timestamp,
          }
        : item
    );

    const nextPending = nextStages.find((item) => item.status === "Pending");
    setStages(nextStages);
    setAcceptStage(null);

    if (!nextPending) {
      setActiveTurnOrder(null);
      setOverallStatus("Completed");
      setStatusNotice(
        `Document "${initialRecord.documentName}" has been accepted by all required approvers and is now Completed.`
      );
      return;
    }

    setActiveTurnOrder(nextPending.order);
    setOverallStatus("In Approval");
    setStatusNotice(
      `${stage.approverName} accepted the document. Forwarded to ${nextPending.approverName} (${nextPending.roleTitle}).`
    );
  };

  const handleConfirmReject = (
    stage: ApproverSequentialStage,
    reason: string
  ) => {
    const timestamp = formatCurrentApprovalTimestamp();

    const nextStages = stages.map((item) =>
      item.id === stage.id
        ? {
            ...item,
            status: "Rejected" as const,
            dateTime: timestamp,
          }
        : item
    );

    setStages(nextStages);
    setActiveTurnOrder(null);
    setOverallStatus("Rejected");
    setRejectionReason(reason);
    setRejectStage(null);
    setStatusNotice(
      `Document "${initialRecord.documentName}" was rejected by ${stage.approverName}.`
    );
  };

  const handleSaveReviewNotes = (notes: string) => {
    setIsReviewModalOpen(false);
    setStatusNotice(
      notes
        ? `Review note recorded for "${initialRecord.documentName}": "${notes}".`
        : `Completed document preview check for "${initialRecord.documentName}".`
    );
  };

  return (
    <div>
      <div className="mb-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-[22px] font-bold tracking-tight text-slate-900">
            Document Review Detail
          </h1>
          <span className="inline-flex items-center rounded-full bg-[#003EFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#003EFF] ring-1 ring-[#003EFF]/25 ring-inset">
            {DOCUMENT_TYPE_CONFIGS[initialRecord.documentType].label}
          </span>
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11.5px] font-medium ${OVERALL_STATUS_BADGE[overallStatus]}`}
          >
            {overallStatus}
          </span>
        </div>
        <p className="mt-0.5 text-[13px] text-[#505358]">
          Review document details, preview content, and take approval action.
        </p>
      </div>

      {statusNotice ? (
        <div
          role="status"
          className={`mb-4 flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-[13px] font-medium ${
            overallStatus === "Rejected"
              ? "border-red-200 bg-[#FEF2F2] text-[#B91C1C]"
              : overallStatus === "Completed"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-blue-200 bg-blue-50 text-[#003EFF]"
          }`}
        >
          <span>{statusNotice}</span>
          <button
            type="button"
            onClick={() => setStatusNotice(null)}
            aria-label="Dismiss notice"
            className="cursor-pointer text-xs font-medium underline underline-offset-2"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      {rejectionReason ? (
        <div className="mb-4 rounded-lg border border-red-200 bg-[#FEF2F2]/80 px-4 py-3 text-[13px]">
          <p className="font-semibold text-[#B91C1C]">Rejection Reason</p>
          <p className="mt-0.5 text-[#505358]">{rejectionReason}</p>
        </div>
      ) : null}

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <ApproverDocumentPreviewCard
            record={initialRecord}
            stages={stages}
            overallStatus={overallStatus}
            onOpenReviewModal={() => {
              if (initialRecord.documentType !== "other-documents") {
                router.push(
                  `/approver/${initialRecord.documentType}/preview?id=${encodeURIComponent(initialRecord.id)}&stage=${encodeURIComponent(initialRecord.stage)}&from=detail`
                );
                return;
              }
              setIsReviewModalOpen(true);
            }}
          />
        </div>

        <div>
          <DocumentInfoCard submission={adaptedSubmission} />

          <ApproverSignatureProcessCard
            documentType={initialRecord.documentType}
            stages={stages}
            activeTurnOrder={activeTurnOrder}
            isFinalized={isFinalized}
            onRequestAccept={(stage) => setAcceptStage(stage)}
            onRequestReject={(stage) => setRejectStage(stage)}
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Link
          href={backHref}
          className="inline-flex h-10 items-center gap-2 rounded-md bg-slate-500 px-4 text-[13px] font-medium text-white transition-colors hover:bg-slate-600"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>
          Back
        </Link>
      </div>

      <ApproverReviewModals
        record={initialRecord}
        acceptStage={acceptStage}
        rejectStage={rejectStage}
        isReviewModalOpen={isReviewModalOpen}
        isFinalStage={isFinalStage}
        onCloseAccept={() => setAcceptStage(null)}
        onCloseReject={() => setRejectStage(null)}
        onCloseReviewModal={() => setIsReviewModalOpen(false)}
        onConfirmAccept={handleConfirmAccept}
        onConfirmReject={handleConfirmReject}
        onSaveReviewNotes={handleSaveReviewNotes}
      />
    </div>
  );
}

function ApproverDocumentReviewContent({
  documentType,
}: ApproverDocumentReviewViewProps) {
  const searchParams = useSearchParams();
  const requestedId = searchParams.get("id");
  const requestedStage = searchParams.get("stage");

  const record = React.useMemo(
    () => findReviewRecord(documentType, requestedId, requestedStage),
    [documentType, requestedId, requestedStage]
  );

  const resolvedActiveRoute = record
    ? record.documentType === "other-documents"
      ? "other-documents:pending"
      : `${record.documentType}:${record.stage}`
    : documentType === "other-documents"
      ? "other-documents:pending"
      : `${documentType}:team-lead`;

  if (!record) {
    return (
      <ApproverShell activeRoute={resolvedActiveRoute}>
        <div className="rounded-lg border border-slate-300 bg-white p-6 text-center">
          <p className="text-[14px] font-medium text-[#505358]">
            Document not found.
          </p>
          <div className="mt-4">
            <Link
              href="/approver"
              className="inline-flex h-10 items-center gap-2 rounded-md bg-slate-500 px-4 text-[13px] font-medium text-white hover:bg-slate-600"
            >
              Back
            </Link>
          </div>
        </div>
      </ApproverShell>
    );
  }

  return (
    <ApproverShell activeRoute={resolvedActiveRoute}>
      <ApproverDocumentReviewSession
        key={`${record.id}:${record.stage}`}
        initialRecord={record}
      />
    </ApproverShell>
  );
}

export function ApproverDocumentReviewView({
  documentType,
}: ApproverDocumentReviewViewProps) {
  return (
    <React.Suspense
      fallback={<div className="min-h-screen w-full bg-[#F7F7F7]" />}
    >
      <ApproverDocumentReviewContent documentType={documentType} />
    </React.Suspense>
  );
}
