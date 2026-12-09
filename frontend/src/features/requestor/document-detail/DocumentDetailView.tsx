"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import * as React from "react";
import { Button } from "@/components/ui/Button";
import { RequestorShell } from "../components/RequestorShell";
import { SubmissionStatusBadge } from "../my-submission/SubmissionStatusBadge";
import {
  removeStoredSubmission,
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
} from "./documentDetailData";
import { DocumentInfoCard } from "./DocumentInfoCard";
import { DocumentPreviewCard } from "./DocumentPreviewCard";

export interface DocumentDetailViewProps {
  documentType: DocumentTypeKey;
}

function DocumentDetailContent({ documentType }: DocumentDetailViewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedId = searchParams.get("id");
  const allSubmissions = useSubmissionsStore();

  const [isConfirmingCancel, setIsConfirmingCancel] = React.useState(false);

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

  const sequentialStages = buildSequentialApprovalStages(submission);
  const otherApprovers =
    submission.documentType === "other-documents"
      ? buildOtherDocumentApprovers(submission)
      : [];

  const isDraft = submission.status === "Draft";

  const handleConfirmCancelDocument = () => {
    removeStoredSubmission(submission.id);
    router.push(mySubmissionHref);
  };

  return (
    <div>
      <div className="mb-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-[22px] font-bold tracking-tight text-slate-900">
            Document Detail
          </h1>
          <span className="inline-flex items-center rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600">
            {DOCUMENT_TYPE_CONFIGS[submission.documentType].label}
          </span>
          <SubmissionStatusBadge status={submission.status} />
        </div>
        <p className="mt-0.5 text-[13px] text-slate-500">
          View your document details and approval progress.
        </p>
      </div>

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

      {isConfirmingCancel && isDraft ? (
        <div
          role="alertdialog"
          aria-labelledby="cancel-draft-title"
          className="mt-5 flex flex-col justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 sm:flex-row sm:items-center"
        >
          <div>
            <p
              id="cancel-draft-title"
              className="text-[13px] font-semibold text-red-800"
            >
              Cancel draft document &quot;{submission.documentName}&quot;?
            </p>
            <p className="text-[12px] text-red-700">
              This will remove the draft submission from My Submission.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setIsConfirmingCancel(false)}
            >
              Keep Draft
            </Button>
            <Button
              type="button"
              variant="danger"
              size="sm"
              onClick={handleConfirmCancelDocument}
            >
              Confirm Cancel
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
          <Button
            type="button"
            variant="danger"
            onClick={() => setIsConfirmingCancel(true)}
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
