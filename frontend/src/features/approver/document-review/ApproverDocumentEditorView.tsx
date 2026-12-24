"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import * as React from "react";
import { Button } from "@/components/ui/Button";
import { DocumentFormatIcon } from "@/components/ui/DocumentFormatIcon";
import { DOCUMENT_TYPE_CONFIGS } from "@/features/requestor/upload-document/constants";
import type { ApproverReviewFormat } from "../components/ApproverFormatPreviewFrame";
import { ApproverShell } from "../components/ApproverShell";
import { APPROVER_USER_NAME } from "../data/dashboardData";
import type { ApproverCategoryKey } from "../pending-approval/pendingApprovalData";
import {
  type ApproverDocumentReviewRecord,
  buildInitialStagesForRecord,
  findReviewRecord,
  formatCurrentApprovalTimestamp,
} from "./documentReviewData";

export interface ApproverDocumentEditorViewProps {
  documentType: ApproverCategoryKey;
}

interface ReviewCommentEntry {
  id: string;
  author: string;
  dateTime: string;
  text: string;
}

function ApproverDocumentEditorContent({
  documentType,
}: ApproverDocumentEditorViewProps) {
  const searchParams = useSearchParams();
  const requestedId = searchParams.get("id");
  const requestedStage = searchParams.get("stage");
  const fromSource = searchParams.get("from");

  const record = React.useMemo(
    () => findReviewRecord(documentType, requestedId, requestedStage),
    [documentType, requestedId, requestedStage]
  );

  const resolvedActiveRoute = record
    ? `${record.documentType}:${record.stage}`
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
              href={`/approver/${documentType}/team-lead`}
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
      <ApproverDocumentEditorSession
        key={`${record.id}:${record.stage}`}
        record={record}
        fromSource={fromSource}
      />
    </ApproverShell>
  );
}

function ApproverDocumentEditorSession({
  record,
  fromSource,
}: {
  record: ApproverDocumentReviewRecord;
  fromSource: string | null;
}) {
  const [format, setFormat] = React.useState<ApproverReviewFormat>("docx");
  const [showComments, setShowComments] = React.useState(false);
  const [comments, setComments] = React.useState<ReviewCommentEntry[]>([
    {
      id: "initial-comment-1",
      author: "Reni Wahdini",
      dateTime: `${record.uploadedDate} 10:15`,
      text: "Document structure verified against current standard template.",
    },
  ]);
  const [draftComment, setDraftComment] = React.useState("");
  const [commentError, setCommentError] = React.useState<string | null>(null);

  const initialSetup = React.useMemo(
    () => buildInitialStagesForRecord(record),
    [record]
  );
  const signOffRows = initialSetup.stages.filter(
    (stage) => stage.includeInDocument
  );

  const fileSlug = record.documentName
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  const fileName = `${fileSlug}_${record.revision}.${format}`;
  const typeLabel = DOCUMENT_TYPE_CONFIGS[record.documentType].label;

  const backHref =
    fromSource === "detail"
      ? `/approver/${record.documentType}/review?id=${encodeURIComponent(record.id)}&stage=${encodeURIComponent(record.stage)}`
      : `/approver/${record.documentType}/${record.stage}`;

  const handleAddComment = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = draftComment.trim();
    if (!trimmed) {
      setCommentError("Please write a comment before posting.");
      return;
    }

    setComments((prev) => [
      ...prev,
      {
        id: `comment-${Date.now()}`,
        author: APPROVER_USER_NAME,
        dateTime: formatCurrentApprovalTimestamp(),
        text: trimmed,
      },
    ]);
    setDraftComment("");
    setCommentError(null);
  };

  const commentButton = (
    <button
      type="button"
      onClick={() => setShowComments((prev) => !prev)}
      aria-pressed={showComments}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-white/15 px-3 py-1 text-[12px] font-semibold text-white transition-colors hover:bg-white/25"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3.5 w-3.5"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
      <span>Comment</span>
      {comments.length > 0 ? (
        <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-white/25 px-1 text-[10px]">
          {comments.length}
        </span>
      ) : null}
    </button>
  );

  const documentSheet = (
    <div className="mx-auto w-full max-w-[600px] border border-slate-300 bg-white px-7 py-10 shadow-2xs sm:px-11 sm:py-12">
      <div className="text-center">
        <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
          Seatrium Internal Service System
        </p>
        <h1 className="mt-4 text-[21px] font-bold tracking-tight text-[#003EFF] sm:text-[24px]">
          {record.documentName}
        </h1>
        <p className="mt-2.5 text-[18px] font-bold tracking-tight text-[#003EFF] sm:text-[20px]">
          {record.documentNumber}
        </p>
      </div>

      <div className="mt-10 overflow-x-auto">
        <table className="w-full border-collapse border border-slate-400 text-center text-[11.5px]">
          <thead>
            <tr className="bg-[#003EFF] text-white">
              <th className="border border-slate-400 px-3 py-2 font-medium">
                Authority
              </th>
              <th className="border border-slate-400 px-3 py-2 font-medium">
                Name
              </th>
              <th className="border border-slate-400 px-3 py-2 font-medium">
                Signature
              </th>
              <th className="border border-slate-400 px-3 py-2 font-medium">
                Date
              </th>
            </tr>
          </thead>
          <tbody>
            {signOffRows.map((row) => (
              <tr key={row.id} className="text-[#505358]">
                <td className="border border-slate-400 px-3 py-2.5 font-medium text-slate-800">
                  {row.authority}
                </td>
                <td className="border border-slate-400 px-3 py-2.5">
                  {row.approverName}
                </td>
                <td className="border border-slate-400 px-3 py-2.5">
                  {row.signatureText ? (
                    <span className="font-serif text-[14px] font-semibold italic text-[#003EFF]">
                      {row.signatureText}
                    </span>
                  ) : (
                    ""
                  )}
                </td>
                <td className="border border-slate-400 px-3 py-2.5 whitespace-nowrap">
                  {row.dateTime === "—" ? "" : row.dateTime.split(" ")[0]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-9 space-y-4 border-t border-slate-200 pt-6 text-left text-[12.5px] leading-relaxed text-[#505358]">
        <div>
          <h2 className="font-bold text-slate-900">1. Document Purpose</h2>
          <p className="mt-1">
            {record.description ||
              `This ${typeLabel} document (${record.documentNumber}) defines operational procedures for ${record.relatedProject}.`}
          </p>
        </div>

        <div>
          <h2 className="font-bold text-slate-900">
            2. Scope &amp; Applicability
          </h2>
          <p className="mt-1">
            Applicable to the {record.department} department under the{" "}
            {record.relatedProject} initiative. All submitted revisions must
            follow corporate governance and internal document control standards.
          </p>
        </div>

        <div>
          <h2 className="font-bold text-slate-900">
            3. Document Control Summary
          </h2>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            <li>
              Category: <strong>{typeLabel}</strong>
            </li>
            <li>
              Revision: <strong>{record.revision}</strong>
            </li>
            <li>
              Uploaded By: <strong>{record.uploadedBy}</strong> on{" "}
              <strong>{record.uploadedDate}</strong>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <DocumentFormatIcon format={format} className="h-5 w-5 shrink-0" />
          <span
            className={`text-[14px] font-semibold ${
              format === "docx" ? "text-[#003EFF]" : "text-[#D9383A]"
            }`}
          >
            {fileName}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Document version"
          className="inline-flex items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={format === "docx"}
            onClick={() => setFormat("docx")}
            className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[6px] border px-3 text-[12px] font-semibold transition-colors ${
              format === "docx"
                ? "border-[#003EFF] bg-[#003EFF] text-white"
                : "border-slate-300 bg-white text-[#505358] hover:border-[#003EFF]/40 hover:bg-slate-50"
            }`}
          >
            <DocumentFormatIcon format="docx" className="h-4 w-4" />
            <span>Word (.docx)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={format === "pdf"}
            onClick={() => setFormat("pdf")}
            className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[6px] border px-3 text-[12px] font-semibold transition-colors ${
              format === "pdf"
                ? "border-[#D9383A] bg-[#D9383A] text-white"
                : "border-slate-300 bg-white text-[#505358] hover:border-rose-300 hover:bg-slate-50"
            }`}
          >
            <DocumentFormatIcon format="pdf" className="h-4 w-4" />
            <span>PDF (.pdf)</span>
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-300 bg-white">
        {format === "docx" ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#003EFF] px-4 py-2 text-white">
              <div className="flex flex-wrap items-center gap-5 text-[12px] font-medium">
                <span className="cursor-default opacity-90">File</span>
                <span className="cursor-default border-b-2 border-white pb-0.5 font-semibold">
                  Home
                </span>
                <span className="cursor-default opacity-90">Insert</span>
                <span className="cursor-default opacity-90">View</span>
                <span className="cursor-default opacity-90">Help</span>
              </div>

              {commentButton}
            </div>

            <div className="flex flex-wrap items-center gap-3 border-b border-slate-300 bg-[#F8FAFC] px-4 py-2 text-[12px] text-[#505358]">
              <div className="flex items-center gap-1.5 text-[#505358]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.7}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <rect x="8" y="2" width="8" height="4" rx="1" />
                  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                </svg>
                <span className="text-[11px] font-medium">Paste</span>
              </div>

              <span className="h-5 w-px bg-slate-300" />

              <span className="inline-flex items-center gap-2 rounded border border-slate-300 bg-white px-2.5 py-1 text-[11.5px]">
                Calibri
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-3.5 w-3.5 text-slate-400"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-2 py-1 text-[11.5px]">
                11
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-3.5 w-3.5 text-slate-400"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>

              <span className="h-5 w-px bg-slate-300" />

              <div className="flex items-center gap-3 px-1 text-[12.5px]">
                <span className="font-bold text-slate-800">B</span>
                <span className="font-serif italic text-slate-800">I</span>
                <span className="underline text-slate-800">U</span>
                <span className="rounded bg-[#FFD43B]/80 px-1.5 py-0.5 text-[11px] font-semibold text-slate-900">
                  ab
                </span>
                <span className="border-b-2 border-red-600 px-0.5 font-semibold text-slate-800">
                  A
                </span>
              </div>

              <span className="h-5 w-px bg-slate-300" />

              <div className="hidden items-center gap-2 sm:flex">
                <span className="rounded bg-slate-200 px-1.5 py-1 text-slate-700">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    className="h-3.5 w-3.5"
                  >
                    <path d="M3 6h18M3 12h14M3 18h18" />
                  </svg>
                </span>
                <span className="px-1.5 py-1 text-slate-600">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    className="h-3.5 w-3.5"
                  >
                    <path d="M3 6h18M6 12h12M3 18h18" />
                  </svg>
                </span>
                <span className="px-1.5 py-1 text-slate-600">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    className="h-3.5 w-3.5"
                  >
                    <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
                  </svg>
                </span>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-slate-700 px-4 py-2 text-[12px] text-slate-100">
            <div className="flex items-center gap-2">
              <span className="rounded bg-[#D9383A] px-1.5 py-0.5 text-[10px] font-bold text-white">
                PDF
              </span>
              <span className="truncate font-medium">{fileName}</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[11px] text-slate-300">Page 1 / 1</span>
              <span className="rounded bg-slate-600 px-2 py-0.5 text-[11px] text-slate-100">
                100%
              </span>
              {commentButton}
            </div>
          </div>
        )}

        <div
          className={`relative flex max-h-[620px] overflow-y-auto ${
            format === "docx" ? "bg-[#E5E7EB]" : "bg-slate-200/85"
          }`}
        >
          {format === "docx" ? (
            <div
              aria-hidden="true"
              className="hidden w-7 shrink-0 flex-col items-center border-r border-slate-300 bg-[#F1F5F9] py-10 sm:flex"
            >
              <div className="flex h-full w-2.5 flex-col justify-between rounded-full border border-slate-300 bg-white py-2">
                {Array.from({ length: 16 }).map((_, index) => (
                  <span key={index} className="mx-auto h-px w-1.5 bg-slate-400" />
                ))}
              </div>
            </div>
          ) : null}

          <div className="min-w-0 flex-1 p-4 sm:p-6">
            {format === "docx" ? (
              <div
                aria-hidden="true"
                className="mx-auto mb-3 hidden h-3 max-w-[580px] items-center justify-between rounded-full border border-slate-300 bg-white px-3 sm:flex"
              >
                {Array.from({ length: 24 }).map((_, index) => (
                  <span key={index} className="h-1.5 w-px bg-slate-400" />
                ))}
              </div>
            ) : null}

            <div
              className={`mx-auto grid max-w-[960px] grid-cols-1 items-start gap-5 ${
                showComments ? "lg:grid-cols-[1fr_270px]" : ""
              }`}
            >
              {documentSheet}

              {showComments ? (
                <aside
                  aria-label="Document review comments"
                  className="w-full space-y-3 rounded-md border border-slate-300 bg-white p-3.5 shadow-xs"
                >
                  <h2 className="border-b border-slate-200 pb-2 text-[13px] font-semibold text-slate-900">
                    Review Comments ({comments.length})
                  </h2>

                  <div className="max-h-[260px] space-y-2.5 overflow-y-auto pr-0.5">
                    {comments.map((entry) => (
                      <div
                        key={entry.id}
                        className="rounded-md border border-slate-200 bg-slate-50/70 p-2.5"
                      >
                        <div className="flex items-start gap-2">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[11px] font-semibold text-[#505358]">
                            {entry.author.trim().charAt(0).toUpperCase()}
                          </span>
                          <div className="min-w-0">
                            <p className="text-[12px] font-semibold text-slate-900">
                              {entry.author}
                            </p>
                            <p className="text-[10px] text-[#505358]">
                              {entry.dateTime}
                            </p>
                          </div>
                        </div>
                        <p className="mt-1.5 text-[12px] leading-relaxed text-[#505358]">
                          {entry.text}
                        </p>
                      </div>
                    ))}
                  </div>

                  <form
                    onSubmit={handleAddComment}
                    noValidate
                    className="space-y-2 border-t border-slate-200 pt-2.5"
                  >
                    <textarea
                      rows={3}
                      aria-label="Write review comment"
                      placeholder="Add a review comment..."
                      value={draftComment}
                      onChange={(event) => {
                        setDraftComment(event.target.value);
                        if (commentError) {
                          setCommentError(null);
                        }
                      }}
                      className="w-full resize-none rounded-[5px] border border-slate-300 bg-white p-2 text-[12px] text-[#505358] placeholder:text-slate-400 focus:border-[#003EFF] focus:outline-none focus:ring-2 focus:ring-[#003EFF]/15"
                    />
                    {commentError ? (
                      <p role="alert" className="text-[11px] text-red-600">
                        {commentError}
                      </p>
                    ) : null}
                    <Button
                      type="submit"
                      fullWidth
                      className="h-8 text-[12px] font-semibold"
                    >
                      Post Comment
                    </Button>
                  </form>
                </aside>
              ) : null}
            </div>
          </div>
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
    </div>
  );
}

export function ApproverDocumentEditorView({
  documentType,
}: ApproverDocumentEditorViewProps) {
  return (
    <React.Suspense
      fallback={<div className="min-h-screen w-full bg-[#F7F7F7]" />}
    >
      <ApproverDocumentEditorContent documentType={documentType} />
    </React.Suspense>
  );
}
