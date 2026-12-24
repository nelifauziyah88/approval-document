"use client";

import * as React from "react";
import type { OtherPendingDocumentItem } from "./otherPendingData";

export interface OtherDocumentCommentItem {
  id: string;
  author: string;
  role: string;
  page: number;
  timestamp: string;
  message: string;
}

export interface OtherDocumentCommentPanelProps {
  document: OtherPendingDocumentItem;
  comments: OtherDocumentCommentItem[];
  currentPage: number;
  onAddComment: (message: string) => void;
  onClose: () => void;
}

export function OtherDocumentCommentPanel({
  document,
  comments,
  currentPage,
  onAddComment,
  onClose,
}: OtherDocumentCommentPanelProps) {
  const [draft, setDraft] = React.useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) {
      return;
    }
    onAddComment(trimmed);
    setDraft("");
  };

  return (
    <aside
      aria-label="Review document panel"
      className="flex w-full shrink-0 flex-col border-t border-[#DEE2E6] bg-white lg:w-[310px] lg:border-t-0 lg:border-l"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#EEF1F4] px-4 py-3">
        <div className="flex items-center gap-2">
          <h3 className="text-[13.5px] font-semibold text-slate-900">
            Review Document
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close review document panel"
          className="cursor-pointer rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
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
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>

      <div className="border-b border-[#EEF1F4] bg-[#FAFBFD] px-4 py-3 text-[12px]">
        <p className="font-semibold text-slate-900">{document.documentName}</p>
        <p className="mt-0.5 text-[11.5px] text-[#505358]">
          {document.department} • {document.relatedProject}
        </p>
        <p className="mt-1.5 leading-relaxed text-[#505358]">
          {document.description}
        </p>
      </div>

      <div className="max-h-[360px] flex-1 space-y-2.5 overflow-y-auto p-4">
        <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
          Review Notes ({comments.length})
        </p>
        {comments.length === 0 ? (
          <p className="rounded-lg border border-dashed border-slate-200 bg-slate-50/70 p-4 text-center text-[12px] text-slate-400">
            No review notes yet. Add notes for this document below.
          </p>
        ) : (
          comments.map((comment) => (
            <div
              key={comment.id}
              className="rounded-lg border border-[#E5E9F0] bg-[#FAFBFD] p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12px] font-semibold text-slate-800">
                  {comment.author}
                </p>
                <span className="rounded bg-[#003EFF]/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#003EFF]">
                  Page {comment.page}
                </span>
              </div>
              <p className="text-[10.5px] text-slate-400">
                {comment.role} • {comment.timestamp}
              </p>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#505358]">
                {comment.message}
              </p>
            </div>
          ))
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="border-t border-[#EEF1F4] bg-[#FAFBFD] p-3.5"
      >
        <label
          htmlFor="other-doc-comment-input"
          className="mb-1.5 block text-[11.5px] font-semibold text-slate-700"
        >
          Add review note (Page {currentPage})
        </label>
        <textarea
          id="other-doc-comment-input"
          rows={3}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Write a review note..."
          className="w-full resize-none rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-[12.5px] text-[#505358] placeholder:text-slate-400 focus:border-[#003EFF] focus:outline-none focus:ring-2 focus:ring-[#003EFF]/15"
        />
        <div className="mt-2 flex justify-end">
          <button
            type="submit"
            disabled={!draft.trim()}
            className="inline-flex h-8 cursor-pointer items-center justify-center rounded-md bg-[#003EFF] px-3.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#0033D6] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Save Note
          </button>
        </div>
      </form>
    </aside>
  );
}
