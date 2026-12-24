"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import * as React from "react";
import { ApproverShell } from "../components/ApproverShell";
import { formatCurrentApprovalTimestamp } from "../document-review/documentReviewData";
import {
  type OtherDocumentCommentItem,
  OtherDocumentCommentPanel,
} from "./OtherDocumentCommentPanel";
import { OtherDocumentDetailModals } from "./OtherDocumentDetailModals";
import { OtherDocumentPageCanvas } from "./OtherDocumentPageCanvas";
import {
  findOtherPendingDocumentById,
  type OtherDocumentSignerSlot,
  type OtherPendingDocumentItem,
  type OtherPendingStatus,
} from "./otherPendingData";

const STATUS_BADGE_MAP: Record<OtherPendingStatus, string> = {
  "Pending Approval": "border-amber-200 bg-[#FEF9E7] text-[#B45309]",
  "In Approval": "border-[#003EFF]/25 bg-[#003EFF]/10 text-[#003EFF]",
  Approved: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Rejected: "border-red-200 bg-[#FEF2F2] text-[#B91C1C]",
};

function formatTodayDate(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function OtherDocumentApprovalDetailSession({
  initialDocument,
}: {
  initialDocument: OtherPendingDocumentItem;
}) {
  const [currentPage, setCurrentPage] = React.useState(1);
  const [signers, setSigners] = React.useState<OtherDocumentSignerSlot[]>(
    initialDocument.signers
  );
  const [status, setStatus] = React.useState<OtherPendingStatus>(
    initialDocument.status
  );
  const [rejectionReason, setRejectionReason] = React.useState<string | null>(
    initialDocument.rejectReason !== "-" ? initialDocument.rejectReason : null
  );
  const [isCommentsOpen, setIsCommentsOpen] = React.useState(false);
  const [comments, setComments] = React.useState<OtherDocumentCommentItem[]>([
    {
      id: `${initialDocument.id}-c1`,
      author: initialDocument.requestor,
      role: `Requestor (${initialDocument.department})`,
      page: 1,
      timestamp: `${initialDocument.submittedDate} 09:15`,
      message:
        "Submitted document for verification and digital signature approval.",
    },
  ]);

  const [notice, setNotice] = React.useState<{
    tone: "info" | "warning" | "success" | "danger";
    text: string;
  } | null>(null);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = React.useState(false);
  const [isRejectModalOpen, setIsRejectModalOpen] = React.useState(false);

  const isFinalized = status === "Approved" || status === "Rejected";
  const currentSigner = signers.find((slot) => slot.isCurrentApprover);
  const hasCurrentSigned = Boolean(currentSigner?.signed);

  const handleToggleDigitalSign = () => {
    if (isFinalized) {
      return;
    }

    const today = formatTodayDate();
    setSigners((prev) =>
      prev.map((slot) =>
        slot.isCurrentApprover
          ? {
              ...slot,
              signed: !slot.signed,
              signedDate: !slot.signed ? today : undefined,
            }
          : slot
      )
    );

    if (!hasCurrentSigned) {
      setNotice({
        tone: "info",
        text: `Digital signature placed on ${currentSigner?.roleTitle ?? "your"} signature field. You may now click Approve Document.`,
      });
    } else {
      setNotice({
        tone: "info",
        text: "Digital signature removed from the draft preview.",
      });
    }
  };

  const handleDownloadDocument = () => {
    const safeName = initialDocument.documentNumber.replace(
      /[^a-zA-Z0-9-_]/g,
      "_"
    );
    const content = [
      `${initialDocument.documentName}`,
      `Document Number: ${initialDocument.documentNumber}`,
      `Revision: ${initialDocument.revision}`,
      `Department: ${initialDocument.department}`,
      `Requestor: ${initialDocument.requestor}`,
      `Submitted Date: ${initialDocument.submittedDate}`,
      "",
      initialDocument.description,
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = window.document.createElement("a");
    link.href = url;
    link.download = `${safeName}_${initialDocument.revision}.txt`;
    link.click();
    URL.revokeObjectURL(url);

    setNotice({
      tone: "info",
      text: `Downloaded preview copy of "${initialDocument.documentName}".`,
    });
  };

  const handleAddComment = (message: string) => {
    const newItem: OtherDocumentCommentItem = {
      id: `cmt-${Date.now()}`,
      author: initialDocument.approverName,
      role: initialDocument.approverRole,
      page: currentPage,
      timestamp: formatCurrentApprovalTimestamp(),
      message,
    };
    setComments((prev) => [...prev, newItem]);
  };

  const handleRequestSubmit = () => {
    if (isFinalized) {
      return;
    }

    if (!hasCurrentSigned) {
      setNotice({
        tone: "warning",
        text: "Please apply your Digital Sign on the document before clicking Approve Document.",
      });
      return;
    }

    setIsSubmitModalOpen(true);
  };

  const handleConfirmSubmit = () => {
    const signedAfter = signers.filter((slot) => slot.signed).length;
    const allSigned = signedAfter >= signers.length;

    setStatus(allSigned ? "Approved" : "In Approval");
    setIsSubmitModalOpen(false);
    setNotice({
      tone: "success",
      text: allSigned
        ? `Document "${initialDocument.documentName}" has been signed and approved. All required signatures are complete.`
        : `Your approval signature for "${initialDocument.documentName}" has been recorded (${signedAfter}/${signers.length} signed).`,
    });
  };

  const handleConfirmReject = (reason: string) => {
    setStatus("Rejected");
    setRejectionReason(reason);
    setIsRejectModalOpen(false);
    setNotice({
      tone: "danger",
      text: `Document "${initialDocument.documentName}" has been rejected and returned to ${initialDocument.requestor}.`,
    });
  };

  const noticeClassMap = {
    info: "border-blue-200 bg-blue-50 text-[#003EFF]",
    warning: "border-amber-200 bg-[#FEF9E7] text-[#B45309]",
    success: "border-emerald-200 bg-emerald-50 text-emerald-800",
    danger: "border-red-200 bg-[#FEF2F2] text-[#B91C1C]",
  };

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-[22px] font-bold tracking-tight text-slate-900">
              Document Detail
            </h1>
            <span className="inline-flex items-center rounded-full bg-[#003EFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#003EFF] ring-1 ring-[#003EFF]/25 ring-inset">
              Other Documents
            </span>
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${STATUS_BADGE_MAP[status]}`}
            >
              {status}
            </span>
          </div>
          <p className="mt-0.5 text-[13px] text-[#505358]">
            Review the document, place your digital signature, and approve or
            reject before finalizing.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg border border-[#DEE2E6] bg-white px-3.5 py-2 text-[12px] text-[#505358]">
          <span>
            <strong className="font-semibold text-slate-800">No:</strong>{" "}
            {initialDocument.documentNumber}
          </span>
          <span className="hidden text-slate-300 sm:inline">|</span>
          <span>
            <strong className="font-semibold text-slate-800">Rev:</strong>{" "}
            {initialDocument.revision}
          </span>
          <span className="hidden text-slate-300 sm:inline">|</span>
          <span>
            <strong className="font-semibold text-slate-800">Requestor:</strong>{" "}
            {initialDocument.requestor}
          </span>
        </div>
      </div>

      {notice ? (
        <div
          role="status"
          className={`mb-4 flex items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-[12.5px] font-medium ${noticeClassMap[notice.tone]}`}
        >
          <span>{notice.text}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss notice"
            className="cursor-pointer text-xs font-semibold underline underline-offset-2"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      {rejectionReason ? (
        <div className="mb-4 rounded-lg border border-red-200 bg-[#FEF2F2]/80 px-4 py-3 text-[13px]">
          <p className="font-semibold text-[#B91C1C]">Rejection Remarks</p>
          <p className="mt-0.5 text-[#505358]">{rejectionReason}</p>
        </div>
      ) : null}

      <section
        aria-label="Other document viewer"
        className="overflow-hidden rounded-xl border border-[#DEE2E6] bg-white shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#DEE2E6] bg-[#FAFBFD] px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadDocument}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#D0D7DE] bg-white px-3.5 text-[12.5px] font-medium text-[#505358] transition-colors hover:border-[#003EFF]/40 hover:bg-slate-50 hover:text-[#003EFF]"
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
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download Document</span>
            </button>

            <button
              type="button"
              disabled={isFinalized}
              onClick={handleToggleDigitalSign}
              className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3.5 text-[12.5px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                hasCurrentSigned
                  ? "border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                  : "bg-[#003EFF] text-white hover:bg-[#0033D6]"
              }`}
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
                {hasCurrentSigned ? (
                  <path d="M20 6 9 17l-5-5" />
                ) : (
                  <>
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                  </>
                )}
              </svg>
              <span>{hasCurrentSigned ? "Digital Signed" : "Digital Sign"}</span>
            </button>
          </div>

          <div className="inline-flex items-center rounded-lg border border-[#DEE2E6] bg-white p-0.5">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              aria-label="Previous page"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-[#505358] transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <span className="px-2.5 text-[12.5px] font-semibold text-slate-800 tabular-nums">
              Page {currentPage} / {initialDocument.totalPages}
            </span>

            <button
              type="button"
              disabled={currentPage >= initialDocument.totalPages}
              onClick={() =>
                setCurrentPage((prev) =>
                  Math.min(initialDocument.totalPages, prev + 1)
                )
              }
              aria-label="Next page"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-[#505358] transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsCommentsOpen((prev) => !prev)}
            className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 text-[12.5px] font-medium transition-colors ${
              isCommentsOpen
                ? "border-[#003EFF] bg-[#EFF4FF] text-[#003EFF]"
                : "border-[#D0D7DE] bg-white text-[#505358] hover:border-[#003EFF]/40 hover:bg-slate-50 hover:text-[#003EFF]"
            }`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.9}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span>Comment</span>
            <span className="rounded-full bg-[#003EFF]/10 px-1.5 py-0.5 text-[10.5px] font-semibold text-[#003EFF]">
              {comments.length}
            </span>
          </button>
        </div>

        <div className="flex flex-col lg:flex-row">
          <OtherDocumentPageCanvas
            document={initialDocument}
            currentPage={currentPage}
            signers={signers}
            isFinalized={isFinalized}
            onToggleCurrentSignature={handleToggleDigitalSign}
          />

          {isCommentsOpen ? (
            <OtherDocumentCommentPanel
              comments={comments}
              currentPage={currentPage}
              onAddComment={handleAddComment}
              onClose={() => setIsCommentsOpen(false)}
            />
          ) : null}
        </div>
      </section>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/approver/other-documents/pending"
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#D0D7DE] bg-white px-4 text-[13px] font-medium text-[#505358] transition-colors hover:bg-slate-50 hover:text-slate-900"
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
          <span>Back</span>
        </Link>

        {!isFinalized ? (
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsRejectModalOpen(true)}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#DC2626] px-4.5 text-[13px] font-semibold text-white shadow-xs transition-colors hover:bg-[#B91C1C]"
            >
              <span>Reject Document</span>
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
                <circle cx="12" cy="12" r="10" />
                <path d="m15 9-6 6" />
                <path d="m9 9 6 6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={handleRequestSubmit}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#003EFF] px-5 text-[13px] font-semibold text-white shadow-xs transition-colors hover:bg-[#0033D6]"
            >
              <span>Approve Document</span>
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
                <circle cx="12" cy="12" r="10" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </button>
          </div>
        ) : null}
      </div>

      <OtherDocumentDetailModals
        document={initialDocument}
        isSubmitModalOpen={isSubmitModalOpen}
        isRejectModalOpen={isRejectModalOpen}
        onCloseSubmit={() => setIsSubmitModalOpen(false)}
        onCloseReject={() => setIsRejectModalOpen(false)}
        onConfirmSubmit={handleConfirmSubmit}
        onConfirmReject={handleConfirmReject}
      />
    </div>
  );
}

function OtherDocumentApprovalDetailContent() {
  const searchParams = useSearchParams();
  const requestedId = searchParams.get("id");
  const document = React.useMemo(
    () => findOtherPendingDocumentById(requestedId),
    [requestedId]
  );

  return (
    <ApproverShell activeRoute="other-documents:pending">
      <OtherDocumentApprovalDetailSession
        key={document.id}
        initialDocument={document}
      />
    </ApproverShell>
  );
}

export function OtherDocumentApprovalDetailView() {
  return (
    <React.Suspense
      fallback={<div className="min-h-screen w-full bg-[#F7F7F7]" />}
    >
      <OtherDocumentApprovalDetailContent />
    </React.Suspense>
  );
}
