"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import * as React from "react";
import { ApproverShell } from "../components/ApproverShell";
import { APPROVER_USER_NAME } from "../data/dashboardData";
import { formatCurrentApprovalTimestamp } from "../document-review/documentReviewData";
import {
  findOtherPendingDocumentById,
  type OtherPendingDocumentItem,
} from "./otherPendingData";

interface DocumentLineBlock {
  id: string;
  label: string;
  content: string;
}

interface InlineDocumentComment {
  id: string;
  page: number;
  lineId: string;
  lineLabel: string;
  author: string;
  timestamp: string;
  text: string;
}

function getPageLines(
  document: OtherPendingDocumentItem,
  page: number
): DocumentLineBlock[] {
  switch (page) {
    case 1:
      return [
        {
          id: "p1-l1",
          label: "Request Overview",
          content: document.description,
        },
        {
          id: "p1-l2",
          label: "Material Item 1",
          content: `Primary operational material allocation for ${document.department} under project ${document.relatedProject} — Quantity: 12 Units.`,
        },
        {
          id: "p1-l3",
          label: "Material Item 2",
          content:
            "Supporting fabrication consumables, calibration spares, and verification checklist package — Quantity: 4 Sets.",
        },
        {
          id: "p1-l4",
          label: "Delivery Target",
          content: `Scheduled yard handover requested by ${document.requestor} based on submission date ${document.submittedDate}.`,
        },
      ];
    case 2:
      return [
        {
          id: "p2-l1",
          label: "Technical Specification",
          content: `All items listed under ${document.documentNumber} must comply with corporate QA/QC and safety standards.`,
        },
        {
          id: "p2-l2",
          label: "Quantity Verification",
          content:
            "Requested quantities have been cross-checked against warehouse stock levels and active work order balances.",
        },
        {
          id: "p2-l3",
          label: "Inspection Requirement",
          content:
            "Incoming material verification certificate must be attached prior to yard block release.",
        },
      ];
    case 3:
      return [
        {
          id: "p3-l1",
          label: "Budget Alignment",
          content: `Estimated cost allocation is charged to ${document.relatedProject} cost center (${document.department}).`,
        },
        {
          id: "p3-l2",
          label: "Compliance Check",
          content:
            "No policy exception or unapproved vendor substitution is included in this submission.",
        },
      ];
    case 4:
      return [
        {
          id: "p4-l1",
          label: "Handover Timeline",
          content:
            "Expected fulfillment within 5 working days after completion of required digital sign-off.",
        },
        {
          id: "p4-l2",
          label: "Receiving PIC",
          content: `Site coordination and receipt acknowledgement handled by ${document.requestor} (${document.department}).`,
        },
      ];
    default:
      return [
        {
          id: "p5-l1",
          label: "Final Declaration",
          content:
            "Authorized reviewers confirm that all document details, quantities, and supporting notes have been verified.",
        },
        {
          id: "p5-l2",
          label: "Revision Reference",
          content: `Controlled document reference ${document.documentNumber} (${document.revision}).`,
        },
      ];
  }
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return "A";
  }
  return parts[0][0]?.toUpperCase() ?? "A";
}

function OtherDocumentReviewSession({
  document,
  fromSource,
}: {
  document: OtherPendingDocumentItem;
  fromSource: string | null;
}) {
  const [currentPage, setCurrentPage] = React.useState(1);
  const [selectedLineId, setSelectedLineId] = React.useState<string | null>(
    null
  );
  const [isComposing, setIsComposing] = React.useState(false);
  const [draftText, setDraftText] = React.useState("");
  const [draftError, setDraftError] = React.useState<string | null>(null);
  const [comments, setComments] = React.useState<InlineDocumentComment[]>([]);
  const [activeCommentId, setActiveCommentId] = React.useState<string | null>(
    null
  );

  const pageLines = React.useMemo(
    () => getPageLines(document, currentPage),
    [document, currentPage]
  );

  const pageComments = React.useMemo(
    () => comments.filter((item) => item.page === currentPage),
    [comments, currentPage]
  );

  const commentedLineIds = React.useMemo(
    () => new Set(pageComments.map((item) => item.lineId)),
    [pageComments]
  );

  const backHref =
    fromSource === "detail"
      ? `/approver/other-documents/review?id=${encodeURIComponent(document.id)}`
      : "/approver/other-documents/pending";

  const handleOpenCommentComposer = () => {
    const defaultLine =
      (selectedLineId
        ? pageLines.find((line) => line.id === selectedLineId)
        : undefined) ??
      pageLines.find((line) => !commentedLineIds.has(line.id)) ??
      pageLines[0];

    if (defaultLine) {
      setSelectedLineId(defaultLine.id);
    }
    setDraftError(null);
    setIsComposing(true);
  };

  const handleCancelComment = () => {
    setIsComposing(false);
    setDraftText("");
    setDraftError(null);
  };

  const handleSaveComment = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = draftText.trim();
    if (!trimmed) {
      setDraftError("Please enter a comment before saving.");
      return;
    }

    const targetLine =
      pageLines.find((line) => line.id === selectedLineId) ?? pageLines[0];

    const newComment: InlineDocumentComment = {
      id: `oth-cmt-${Date.now()}`,
      page: currentPage,
      lineId: targetLine.id,
      lineLabel: targetLine.label,
      author: APPROVER_USER_NAME,
      timestamp: formatCurrentApprovalTimestamp(),
      text: trimmed,
    };

    setComments((prev) => [...prev, newComment]);
    setActiveCommentId(newComment.id);
    setIsComposing(false);
    setDraftText("");
    setDraftError(null);
  };

  const handleDeleteComment = (commentId: string) => {
    setComments((prev) => prev.filter((item) => item.id !== commentId));
    if (activeCommentId === commentId) {
      setActiveCommentId(null);
    }
  };

  const handlePageChange = (nextPage: number) => {
    setCurrentPage(nextPage);
    setSelectedLineId(null);
    setIsComposing(false);
    setDraftText("");
    setDraftError(null);
  };

  const selectedLine =
    pageLines.find((line) => line.id === selectedLineId) ?? pageLines[0];

  const gridColsClass =
    document.signers.length === 1
      ? "grid-cols-1 max-w-[200px] mx-auto"
      : document.signers.length === 2
        ? "grid-cols-2"
        : document.signers.length === 3
          ? "grid-cols-3"
          : "grid-cols-2 sm:grid-cols-4";

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-[22px] font-bold tracking-tight text-slate-900">
              Review Document
            </h1>
            <span className="inline-flex items-center rounded-full bg-[#003EFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#003EFF] ring-1 ring-[#003EFF]/25 ring-inset">
              Other Documents
            </span>
          </div>
          <p className="mt-0.5 text-[13px] text-[#505358]">
            Click a line on the document and use Comment to highlight and record
            review feedback.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg border border-[#DEE2E6] bg-white px-3.5 py-2 text-[12px] text-[#505358]">
          <span>
            <strong className="font-semibold text-slate-800">No:</strong>{" "}
            {document.documentNumber}
          </span>
          <span className="hidden text-slate-300 sm:inline">|</span>
          <span>
            <strong className="font-semibold text-slate-800">Rev:</strong>{" "}
            {document.revision}
          </span>
          <span className="hidden text-slate-300 sm:inline">|</span>
          <span>
            <strong className="font-semibold text-slate-800">Requestor:</strong>{" "}
            {document.requestor}
          </span>
        </div>
      </div>

      <section
        aria-label="Other document review canvas"
        className="overflow-hidden rounded-xl border border-[#DEE2E6] bg-white shadow-xs"
      >
        <div className="grid grid-cols-1 items-center gap-2.5 border-b border-[#DEE2E6] bg-[#FAFBFD] px-4 py-2.5 sm:grid-cols-3">
          <div className="hidden sm:block" />

          <div className="flex justify-center">
            <div className="inline-flex items-center rounded-lg border border-[#DEE2E6] bg-white p-0.5">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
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
                Page {currentPage} / {document.totalPages}
              </span>

              <button
                type="button"
                disabled={currentPage >= document.totalPages}
                onClick={() =>
                  handlePageChange(
                    Math.min(document.totalPages, currentPage + 1)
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
          </div>

          <div className="flex justify-center sm:justify-end">
            <button
              type="button"
              onClick={handleOpenCommentComposer}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#003EFF] px-4 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[#0033D6]"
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
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <span>Comment</span>
            </button>
          </div>
        </div>

        <div className="max-h-[680px] overflow-y-auto bg-[#EEF1F5] px-4 py-6 sm:px-7">
          <div className="mx-auto flex max-w-[1040px] flex-col items-start gap-5 lg:flex-row lg:justify-center">
            <div className="min-h-[720px] w-full max-w-[660px] shrink-0 rounded-md border border-[#D8DEE6] bg-white px-7 py-8 shadow-[0_6px_24px_rgba(15,23,42,0.06)] sm:px-11 sm:py-10">
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-[10.5px] font-semibold tracking-wider text-[#003EFF] uppercase">
                    SEATRIUM • INTERNAL CONTROLLED DOCUMENT
                  </p>
                  <h2 className="mt-1 text-[19px] font-bold tracking-tight text-slate-900">
                    {document.documentName}
                  </h2>
                  <p className="mt-0.5 text-[12px] text-[#505358]">
                    {document.department} • {document.relatedProject}
                  </p>
                </div>
                <div className="shrink-0 rounded border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-right text-[11px] text-[#505358]">
                  <p className="font-semibold text-slate-800">
                    {document.documentNumber}
                  </p>
                  <p>
                    {document.revision} • Page {currentPage} of{" "}
                    {document.totalPages}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {pageLines.map((line) => {
                  const isCommented = commentedLineIds.has(line.id);
                  const isSelectedForCompose =
                    isComposing && selectedLine?.id === line.id;
                  const isHighlighted = isCommented || isSelectedForCompose;
                  const isSelectedIdle =
                    !isComposing && selectedLineId === line.id;

                  return (
                    <button
                      key={line.id}
                      type="button"
                      onClick={() => {
                        setSelectedLineId(line.id);
                        const linked = pageComments.find(
                          (item) => item.lineId === line.id
                        );
                        if (linked) {
                          setActiveCommentId(linked.id);
                        }
                      }}
                      className={`block w-full cursor-pointer rounded-md border px-3.5 py-3 text-left transition-colors ${
                        isHighlighted
                          ? "border-amber-300 bg-[#FDE68A]/75"
                          : isSelectedIdle
                            ? "border-[#003EFF]/45 bg-[#EFF4FF]/60"
                            : "border-transparent bg-transparent hover:border-slate-200 hover:bg-slate-50/70"
                      }`}
                    >
                      <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                        {line.label}
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-slate-800">
                        {line.content}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-20 border-t border-slate-200 pt-6">
                <div className={`grid gap-6 ${gridColsClass}`}>
                  {document.signers.map((slot) => (
                    <div
                      key={slot.id}
                      className="flex flex-col items-center px-2 pt-1 text-center"
                    >
                      <p className="text-[11.5px] font-semibold text-slate-800">
                        {slot.roleTitle}
                      </p>
                      <div className="my-2 h-12 w-full" />
                      <div className="w-full border-t border-slate-400 pt-1.5">
                        <p className="truncate text-[11px] font-medium text-[#505358]">
                          {slot.signerName}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {isComposing || pageComments.length > 0 ? (
              <div className="w-full space-y-3 lg:w-[300px] lg:shrink-0">
                {isComposing ? (
                  <form
                    onSubmit={handleSaveComment}
                    noValidate
                    className="rounded-xl border border-[#003EFF]/30 bg-white p-4 shadow-md"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="other-inline-comment-input"
                        className="text-[13px] font-semibold text-slate-900"
                      >
                        Comment
                      </label>
                      {selectedLine ? (
                        <span className="rounded bg-amber-100 px-2 py-0.5 text-[10.5px] font-medium text-amber-800">
                          {selectedLine.label}
                        </span>
                      ) : null}
                    </div>

                    <textarea
                      id="other-inline-comment-input"
                      rows={3}
                      autoFocus
                      value={draftText}
                      onChange={(event) => {
                        setDraftText(event.target.value);
                        if (draftError) {
                          setDraftError(null);
                        }
                      }}
                      placeholder="Please revise the material quantity."
                      className="mt-2.5 w-full resize-none rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-[12.5px] text-[#505358] placeholder:text-slate-400 focus:border-[#003EFF] focus:outline-none focus:ring-2 focus:ring-[#003EFF]/15"
                    />

                    {draftError ? (
                      <p
                        role="alert"
                        className="mt-1 text-[11.5px] font-medium text-red-600"
                      >
                        {draftError}
                      </p>
                    ) : null}

                    <div className="mt-3 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={handleCancelComment}
                        className="inline-flex h-8 cursor-pointer items-center justify-center rounded-md border border-red-200 bg-[#FEF2F2] px-3 text-[12px] font-medium text-[#B91C1C] transition-colors hover:bg-red-100"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="inline-flex h-8 cursor-pointer items-center justify-center rounded-md bg-[#003EFF] px-3.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#0033D6]"
                      >
                        Save
                      </button>
                    </div>
                  </form>
                ) : null}

                {pageComments.map((comment) => {
                  const isFocused = activeCommentId === comment.id;

                  return (
                    <div
                      key={comment.id}
                      onClick={() => {
                        setActiveCommentId(comment.id);
                        setSelectedLineId(comment.lineId);
                      }}
                      className={`cursor-pointer rounded-xl border bg-white p-3.5 shadow-sm transition-colors ${
                        isFocused
                          ? "border-amber-400 ring-2 ring-amber-200/70"
                          : "border-[#DEE2E6] hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[12.5px] font-bold text-slate-800">
                            {getInitials(comment.author)}
                          </span>
                          <div>
                            <p className="text-[13px] font-semibold leading-tight text-slate-900">
                              {comment.author}
                            </p>
                            <p className="mt-0.5 text-[11px] text-slate-400">
                              {comment.timestamp}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            handleDeleteComment(comment.id);
                          }}
                          aria-label="Delete comment"
                          className="cursor-pointer rounded p-1 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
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
                            <path d="M18 6 6 18" />
                            <path d="m6 6 12 12" />
                          </svg>
                        </button>
                      </div>

                      <span className="mt-2 inline-block rounded bg-amber-100/90 px-2 py-0.5 text-[10.5px] font-medium text-amber-800">
                        {comment.lineLabel}
                      </span>

                      <p className="mt-2 text-[12.5px] leading-relaxed text-[#505358]">
                        {comment.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <div className="mt-4 flex items-center justify-between gap-3">
        <Link
          href={backHref}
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
      </div>
    </div>
  );
}

function OtherDocumentReviewPageContent() {
  const searchParams = useSearchParams();
  const requestedId = searchParams.get("id");
  const fromSource = searchParams.get("from");

  const document = React.useMemo(
    () => findOtherPendingDocumentById(requestedId),
    [requestedId]
  );

  return (
    <ApproverShell activeRoute="other-documents:pending">
      <OtherDocumentReviewSession
        key={document.id}
        document={document}
        fromSource={fromSource}
      />
    </ApproverShell>
  );
}

export function OtherDocumentReviewPageView() {
  return (
    <React.Suspense
      fallback={<div className="min-h-screen w-full bg-[#F7F7F7]" />}
    >
      <OtherDocumentReviewPageContent />
    </React.Suspense>
  );
}
