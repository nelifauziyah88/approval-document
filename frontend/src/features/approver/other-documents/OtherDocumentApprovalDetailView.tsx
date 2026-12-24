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
import {
  OtherDocumentPageCanvas,
  type PlacedDigitalSignature,
} from "./OtherDocumentPageCanvas";
import { OtherDocumentSignatureModal } from "./OtherDocumentSignatureModal";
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
  const [placedSignature, setPlacedSignature] =
    React.useState<PlacedDigitalSignature | null>(null);
  const [isSignModalOpen, setIsSignModalOpen] = React.useState(false);

  const [isReviewPanelOpen, setIsReviewPanelOpen] = React.useState(false);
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
  const [isApproveModalOpen, setIsApproveModalOpen] = React.useState(false);
  const [isRejectModalOpen, setIsRejectModalOpen] = React.useState(false);

  const isFinalized = status === "Approved" || status === "Rejected";

  const handleApplyDrawnSignature = (dataUrl: string) => {
    const today = formatTodayDate();
    setPlacedSignature((prev) => ({
      dataUrl,
      page: currentPage,
      xPercent: prev?.xPercent ?? 12,
      yPercent: prev?.yPercent ?? 74,
      widthPx: prev?.widthPx ?? 156,
      signedDate: today,
      isLocked: false,
    }));
    setIsSignModalOpen(false);
    setNotice({
      tone: "info",
      text: `Signature added to Page ${currentPage}. Drag to position it on the document, then click the green checklist (✓) to stamp it in place.`,
    });
  };

  const handleMoveSignatureToCurrentPage = () => {
    if (!placedSignature || isFinalized) {
      return;
    }

    setPlacedSignature({
      ...placedSignature,
      page: currentPage,
      isLocked: false,
    });
    setNotice({
      tone: "info",
      text: `Signature moved to Page ${currentPage}. Drag to adjust its position and click the checklist (✓) to lock it.`,
    });
  };

  const handleRemoveSignature = () => {
    if (isFinalized) {
      return;
    }
    setPlacedSignature(null);
    setNotice({
      tone: "info",
      text: "Digital signature removed. Click Digital Sign to create a new signature.",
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

  const handleRequestApprove = () => {
    if (isFinalized) {
      return;
    }

    if (!placedSignature) {
      setNotice({
        tone: "warning",
        text: "Please click Digital Sign to draw and place your signature on the document before clicking Approve Document.",
      });
      return;
    }

    setIsApproveModalOpen(true);
  };

  const handleConfirmApprove = () => {
    const today = formatTodayDate();
    const updatedSigners = signers.map((slot) =>
      slot.isCurrentApprover
        ? { ...slot, signed: true, signedDate: today }
        : slot
    );
    const signedAfter = updatedSigners.filter((slot) => slot.signed).length;
    const allSigned = signedAfter >= updatedSigners.length;

    setSigners(updatedSigners);
    setPlacedSignature((prev) => (prev ? { ...prev, isLocked: true } : prev));
    setStatus(allSigned ? "Approved" : "In Approval");
    setIsApproveModalOpen(false);
    setNotice({
      tone: "success",
      text: allSigned
        ? `Document "${initialDocument.documentName}" has been signed and approved. All required signatures are complete.`
        : `Your approval signature for "${initialDocument.documentName}" has been saved on Page ${placedSignature?.page ?? currentPage} (${signedAfter}/${updatedSigners.length} signed).`,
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
            Review the document, draw and drag your digital signature onto the
            required spot, then approve or reject.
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
              disabled={isFinalized}
              onClick={() => setIsSignModalOpen(true)}
              className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3.5 text-[12.5px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                placedSignature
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
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
              <span>
                {placedSignature ? "Edit Digital Sign" : "Digital Sign"}
              </span>
            </button>

            {placedSignature &&
            placedSignature.page !== currentPage &&
            !isFinalized ? (
              <button
                type="button"
                onClick={handleMoveSignatureToCurrentPage}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#003EFF]/30 bg-[#EFF4FF] px-3 text-[12px] font-medium text-[#003EFF] transition-colors hover:bg-[#003EFF]/15"
              >
                <span>Move Sign to Page {currentPage}</span>
              </button>
            ) : null}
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
            onClick={() => setIsReviewPanelOpen((prev) => !prev)}
            className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 text-[12.5px] font-medium transition-colors ${
              isReviewPanelOpen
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
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6" />
              <path d="M16 13H8" />
              <path d="M16 17H8" />
            </svg>
            <span>Review Document</span>
          </button>
        </div>

        <div className="flex flex-col lg:flex-row">
          <OtherDocumentPageCanvas
            document={initialDocument}
            currentPage={currentPage}
            signers={signers}
            placedSignature={placedSignature}
            isFinalized={isFinalized}
            onUpdatePlacedSignature={setPlacedSignature}
            onRequestEditSignature={() => setIsSignModalOpen(true)}
            onRemoveSignature={handleRemoveSignature}
          />

          {isReviewPanelOpen ? (
            <OtherDocumentCommentPanel
              document={initialDocument}
              comments={comments}
              currentPage={currentPage}
              onAddComment={handleAddComment}
              onClose={() => setIsReviewPanelOpen(false)}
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
              onClick={handleRequestApprove}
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

      <OtherDocumentSignatureModal
        isOpen={isSignModalOpen}
        approverName={initialDocument.approverName}
        onClose={() => setIsSignModalOpen(false)}
        onApplySignature={handleApplyDrawnSignature}
      />

      <OtherDocumentDetailModals
        document={initialDocument}
        isSubmitModalOpen={isApproveModalOpen}
        isRejectModalOpen={isRejectModalOpen}
        onCloseSubmit={() => setIsApproveModalOpen(false)}
        onCloseReject={() => setIsRejectModalOpen(false)}
        onConfirmSubmit={handleConfirmApprove}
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
