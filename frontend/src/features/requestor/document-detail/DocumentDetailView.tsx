"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import * as React from "react";
import { Button } from "@/components/ui/Button";
import { RequestorShell } from "../components/RequestorShell";
import { SubmissionStatusBadge } from "../my-submission/SubmissionStatusBadge";
import {
  removeStoredSubmission,
  updateStoredSubmission,
  useSubmissionsStore,
} from "../my-submission/submissionStore";
import {
  DOCUMENT_TYPE_CONFIGS,
  type DocumentTypeKey,
} from "../upload-document/constants";
import { ApprovalInformationCard } from "./ApprovalInformationCard";
import {
  buildOtherDocumentApprovers,
  buildSequentialApprovalStages,
  deriveOtherDocumentStatus,
} from "./documentDetailData";
import { DocumentInfoCard } from "./DocumentInfoCard";
import { DocumentPreviewCard } from "./DocumentPreviewCard";
import { OtherDocumentPreviewCard } from "./OtherDocumentPreviewCard";

export interface DocumentDetailViewProps {
  documentType: DocumentTypeKey;
}

function DocumentDetailContent({ documentType }: DocumentDetailViewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedId = searchParams.get("id");
  const allSubmissions = useSubmissionsStore();

  const [pendingAction, setPendingAction] = React.useState<
    "cancel" | "submit" | null
  >(null);
  const [statusNotice, setStatusNotice] = React.useState<string | null>(null);

  const submission = React.useMemo(() => {
    const categoryItems = allSubmissions.filter(
      (item) => item.documentType === documentType
    );

    if (requestedId) {
      const exactMatch = categoryItems.find((item) => item.id === requestedId);
      if (exactMatch) {
        return exactMatch;
      }
    }

    return categoryItems[0] ?? null;
  }, [allSubmissions, documentType, requestedId]);

  const mySubmissionHref = `/requestor/${documentType}/my-submission`;

  if (!submission) {
    return (
      <div className="rounded-lg border border-slate-300 bg-white p-6 text-center">
        <p className="text-[14px] font-medium text-slate-700">
          Document not found.
        </p>
        <div className="mt-4">
          <Link
            href={mySubmissionHref}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-slate-500 px-4 text-[13px] font-medium text-white hover:bg-slate-600"
          >
            Back To My Submission
          </Link>
        </div>
      </div>
    );
  }

  const isOtherDocument = submission.documentType === "other-documents";
  const sequentialStages = buildSequentialApprovalStages(submission);
  const otherApprovers = isOtherDocument
    ? buildOtherDocumentApprovers(submission)
    : [];

  const displayStatus = isOtherDocument
    ? deriveOtherDocumentStatus(submission, otherApprovers)
    : submission.status;

  const isDraft = displayStatus === "Draft";

  const handleConfirmCancelDocument = () => {
    removeStoredSubmission(submission.id);
    router.push(mySubmissionHref);
  };

  const handleConfirmSubmitDocument = () => {
    updateStoredSubmission({
      ...submission,
      status: "Pending Approval",
    });
    setPendingAction(null);
    setStatusNotice(
      `Document "${submission.documentName}" (${submission.documentNumber}) has been submitted and is now Pending Approval.`
    );
  };

  return (
    <div>
      <div className="mb-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-[22px] font-bold tracking-tight text-slate-900">
            Document Detail
          </h1>
          <span className="inline-flex items-center rounded-full bg-[#003EFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#003EFF] ring-1 ring-[#003EFF]/25 ring-inset">
            {DOCUMENT_TYPE_CONFIGS[submission.documentType].label}
          </span>
          <SubmissionStatusBadge status={displayStatus} />
        </div>
        <p className="mt-0.5 text-[13px] text-[#505358]">
          View your document details and approval progress.
        </p>
      </div>

      {statusNotice ? (
        <div
          role="status"
          className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-[13px] font-medium text-emerald-800"
        >
          {statusNotice}
        </div>
      ) : null}

      {isOtherDocument ? (
        <>
          <div className="mb-5">
            <DocumentInfoCard submission={submission} />
          </div>

          <OtherDocumentPreviewCard
            submission={submission}
            approvers={otherApprovers}
          />
        </>
      ) : (
        <>
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <DocumentPreviewCard
                submission={submission}
                sequentialStages={sequentialStages}
                otherApprovers={otherApprovers}
              />
            </div>

            <div className="lg:col-span-5">
              <DocumentInfoCard submission={submission} />
            </div>
          </div>

          <ApprovalInformationCard
            documentType={submission.documentType}
            sequentialStages={sequentialStages}
            otherApprovers={otherApprovers}
          />
        </>
      )}

      {pendingAction && isDraft ? (
        <div
          role="alertdialog"
          aria-labelledby="draft-detail-action-title"
          className={`mt-5 flex flex-col justify-between gap-3 rounded-lg border px-4 py-3 sm:flex-row sm:items-center ${
            pendingAction === "cancel"
              ? "border-red-200 bg-red-50"
              : "border-[#003EFF]/25 bg-blue-50"
          }`}
        >
          <div>
            <p
              id="draft-detail-action-title"
              className={`text-[13px] font-semibold ${
                pendingAction === "cancel" ? "text-red-800" : "text-slate-900"
              }`}
            >
              {pendingAction === "submit"
                ? `Submit draft document "${submission.documentName}" for approval?`
                : `Cancel draft document "${submission.documentName}"?`}
            </p>
            <p
              className={`text-[12px] ${
                pendingAction === "cancel" ? "text-red-700" : "text-slate-600"
              }`}
            >
              {pendingAction === "submit"
                ? "Status will change from Draft to Pending Approval."
                : "This will remove the draft submission from My Submission."}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setPendingAction(null)}
            >
              Back
            </Button>
            <Button
              type="button"
              variant={pendingAction === "cancel" ? "danger" : "primary"}
              size="sm"
              onClick={
                pendingAction === "submit"
                  ? handleConfirmSubmitDocument
                  : handleConfirmCancelDocument
              }
            >
              {pendingAction === "submit" ? "Confirm Submit" : "Confirm Cancel"}
            </Button>
          </div>
        </div>
      ) : null}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href={mySubmissionHref}
          className="inline-flex h-10 items-center gap-2 rounded-md bg-[#8C939D] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#757C86]"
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
            <path d="M5 12h14" />
            <path d="m12 5-7 7 7 7" />
          </svg>
          <span>Back To My Submission</span>
        </Link>

        {isDraft ? (
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              variant="danger"
              onClick={() => setPendingAction("cancel")}
              className="h-10 gap-2 rounded-md px-4 text-[13px] font-medium"
            >
              <span>Cancel Document</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </Button>

            <Button
              type="button"
              variant="primary"
              onClick={() => setPendingAction("submit")}
              className="h-10 gap-2 rounded-md px-4 text-[13px] font-medium"
            >
              <span>Submit Document</span>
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
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function DocumentDetailView({ documentType }: DocumentDetailViewProps) {
  return (
    <RequestorShell activeRoute={`${documentType}:my-submission`}>
      <React.Suspense
        fallback={
          <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-500">
            Loading document detail...
          </div>
        }
      >
        <DocumentDetailContent documentType={documentType} />
      </React.Suspense>
    </RequestorShell>
  );
}
