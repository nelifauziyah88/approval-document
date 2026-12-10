"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import * as React from "react";
import { Button } from "@/components/ui/Button";
import { RequestorShell } from "../components/RequestorShell";
import { DocumentInfoCard } from "../document-detail/DocumentInfoCard";
import { OtherDocumentPreviewCard } from "../document-detail/OtherDocumentPreviewCard";
import { upsertStoredSubmission } from "../my-submission/submissionStore";
import {
  DOCUMENT_TYPE_CONFIGS,
  type DocumentTypeKey,
} from "../upload-document/constants";
import { ApprovalSignatureProcessCard } from "./ApprovalSignatureProcessCard";
import { RejectedDocumentPreviewCard } from "./RejectedDocumentPreviewCard";
import {
  buildRejectedOtherApprovers,
  buildRejectedSequentialStages,
  REJECTED_DOCUMENTS_DATA,
  toRejectedSubmissionItem,
} from "./rejectedDocumentsData";
import { RejectionInformationCard } from "./RejectionInformationCard";

export interface RejectedDocumentDetailViewProps {
  documentType: DocumentTypeKey;
}

function RejectedDocumentDetailContent({
  documentType,
}: RejectedDocumentDetailViewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedId = searchParams.get("id");
  const [downloadNotice, setDownloadNotice] = React.useState<string | null>(null);

  const rejectedItem = React.useMemo(() => {
    const categoryItems = REJECTED_DOCUMENTS_DATA.filter(
      (item) => item.documentType === documentType
    );

    if (requestedId) {
      const exactMatch = categoryItems.find((item) => item.id === requestedId);
      if (exactMatch) {
        return exactMatch;
      }
    }

    return categoryItems[0] ?? null;
  }, [documentType, requestedId]);

  const backHref = `/requestor/${documentType}/rejected`;

  if (!rejectedItem) {
    return (
      <div className="rounded-lg border border-slate-300 bg-white p-6 text-center">
        <p className="text-[14px] font-medium text-slate-700">
          Rejected document not found.
        </p>
        <div className="mt-4">
          <Link
            href={backHref}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-slate-500 px-4 text-[13px] font-medium text-white hover:bg-slate-600"
          >
            Back To Rejected Document
          </Link>
        </div>
      </div>
    );
  }

  const isOtherDocument = rejectedItem.documentType === "other-documents";
  const submission = toRejectedSubmissionItem(rejectedItem);
  const sequentialStages = buildRejectedSequentialStages(rejectedItem);
  const otherApprovers = isOtherDocument
    ? buildRejectedOtherApprovers(rejectedItem)
    : [];

  const handleResubmit = () => {
    upsertStoredSubmission({
      ...submission,
      status: "Draft",
    });
    router.push(
      `/requestor/${documentType}/update?id=${encodeURIComponent(rejectedItem.id)}`
    );
  };

  const handleDownloadOtherDocument = () => {
    const fileSlug = rejectedItem.documentName
      .trim()
      .replace(/[^a-zA-Z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");
    const ext = rejectedItem.hasPdf ? "pdf" : "docx";
    setDownloadNotice(
      `Prepared ${ext.toUpperCase()} download preview for "${fileSlug}_${rejectedItem.revision}.${ext}".`
    );
  };

  if (isOtherDocument) {
    return (
      <div>
        <div className="mb-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-[22px] font-bold tracking-tight text-slate-900">
              Rejected Document Detail
            </h1>
            <span className="inline-flex items-center rounded-full bg-[#003EFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#003EFF] ring-1 ring-[#003EFF]/25 ring-inset">
              {DOCUMENT_TYPE_CONFIGS[rejectedItem.documentType].label}
            </span>
            <span className="inline-flex items-center rounded-full border border-red-200 bg-[#FEF2F2] px-2.5 py-0.5 text-[11.5px] font-medium text-[#B91C1C]">
              Rejected
            </span>
          </div>
          <p className="mt-0.5 text-[13px] text-[#505358]">
            Review the document details and direct approver rejection note before revising.
          </p>
        </div>

        <div className="mb-5">
          <DocumentInfoCard submission={submission} columns={3} />
        </div>

        {downloadNotice ? (
          <div
            role="status"
            className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2.5 text-[12.5px] text-[#003EFF]"
          >
            <span>{downloadNotice}</span>
            <button
              type="button"
              onClick={() => setDownloadNotice(null)}
              aria-label="Dismiss notice"
              className="cursor-pointer text-xs font-medium underline underline-offset-2"
            >
              Dismiss
            </button>
          </div>
        ) : null}

        <OtherDocumentPreviewCard
          submission={submission}
          approvers={otherApprovers}
          rejectionComment={{
            author: rejectedItem.rejectedBy,
            date: rejectedItem.rejectedDate,
            reason: rejectedItem.rejectionReason,
          }}
          onDownloadDocument={handleDownloadOtherDocument}
        />

        <RejectionInformationCard
          item={rejectedItem}
          sequentialStages={sequentialStages}
        />

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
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
            Back To Rejected Document
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-[22px] font-bold tracking-tight text-slate-900">
            Document Rejection Detail
          </h1>
          <span className="inline-flex items-center rounded-full bg-[#003EFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#003EFF] ring-1 ring-[#003EFF]/25 ring-inset">
            {DOCUMENT_TYPE_CONFIGS[rejectedItem.documentType].label}
          </span>
          <span className="inline-flex items-center rounded-full border border-red-200 bg-[#FEF2F2] px-2.5 py-0.5 text-[11.5px] font-medium text-[#B91C1C]">
            Rejected
          </span>
        </div>
        <p className="mt-0.5 text-[13px] text-[#505358]">
          Please double-check the details of the documents you submitted and make corrections based on the revisions.
        </p>
      </div>

      <DocumentInfoCard submission={submission} columns={3} />

      <RejectedDocumentPreviewCard item={rejectedItem} />

      <ApprovalSignatureProcessCard
        item={rejectedItem}
        stages={sequentialStages}
      />

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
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
          Back To Rejected Document
        </Link>

        <Button type="button" onClick={handleResubmit}>
          Resubmit
        </Button>
      </div>
    </div>
  );
}

export function RejectedDocumentDetailView({
  documentType,
}: RejectedDocumentDetailViewProps) {
  return (
    <RequestorShell activeRoute={`${documentType}:rejected`}>
      <React.Suspense
        fallback={
          <div className="rounded-lg border border-slate-200 bg-white p-6 text-[13px] text-slate-500">
            Loading rejected document details...
          </div>
        }
      >
        <RejectedDocumentDetailContent documentType={documentType} />
      </React.Suspense>
    </RequestorShell>
  );
}
