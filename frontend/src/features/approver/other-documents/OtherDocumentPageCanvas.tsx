"use client";

import Image from "next/image";
import * as React from "react";
import type {
  OtherDocumentSignerSlot,
  OtherPendingDocumentItem,
} from "./otherPendingData";

export interface PlacedDigitalSignature {
  dataUrl: string;
  page: number;
  xPercent: number;
  yPercent: number;
  widthPx: number;
  signedDate: string;
  isLocked: boolean;
}

export interface OtherDocumentPageCanvasProps {
  document: OtherPendingDocumentItem;
  currentPage: number;
  signers: OtherDocumentSignerSlot[];
  placedSignature: PlacedDigitalSignature | null;
  isFinalized: boolean;
  onUpdatePlacedSignature: (next: PlacedDigitalSignature) => void;
  onRequestEditSignature: () => void;
  onRemoveSignature: () => void;
}

const PAGE_SECTION_TITLES: Record<number, { heading: string; subtitle: string }> =
  {
    1: {
      heading: "Request Summary & Authorization",
      subtitle: "Primary request details and mandatory approval signatures",
    },
    2: {
      heading: "Scope & Item Specification",
      subtitle: "Detailed breakdown of requested items, quantities, and usage",
    },
    3: {
      heading: "Compliance & Operational Verification",
      subtitle: "Department verification notes and operational readiness check",
    },
    4: {
      heading: "Schedule & Handover Timeline",
      subtitle: "Planned fulfillment dates and receiving PIC confirmation",
    },
    5: {
      heading: "Supporting Notes & Final Sign-Off",
      subtitle: "Additional remarks and complete authorized sign-off summary",
    },
  };

function ExistingSignerInkSvg() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 150 42"
      fill="none"
      className="h-8 w-24 text-slate-700"
    >
      <path
        d="M12 31C19 14 26 7 31 12C35 17 24 31 33 29C42 27 49 12 56 15C62 18 55 29 64 27C73 25 81 17 89 19C96 21 94 27 104 25C114 23 125 18 138 20"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OtherDocumentPageCanvas({
  document,
  currentPage,
  signers,
  placedSignature,
  isFinalized,
  onUpdatePlacedSignature,
  onRequestEditSignature,
  onRemoveSignature,
}: OtherDocumentPageCanvasProps) {
  const pageInfo = PAGE_SECTION_TITLES[currentPage] ?? PAGE_SECTION_TITLES[1];
  const paperRef = React.useRef<HTMLDivElement>(null);
  const signatureBoxRef = React.useRef<HTMLDivElement>(null);

  const [isDragging, setIsDragging] = React.useState(false);
  const [isResizing, setIsResizing] = React.useState(false);

  const dragOriginRef = React.useRef<{
    startClientX: number;
    startClientY: number;
    startXPercent: number;
    startYPercent: number;
  } | null>(null);

  const resizeOriginRef = React.useRef<{
    startClientX: number;
    startWidthPx: number;
  } | null>(null);

  const showOverlayOnCurrentPage =
    placedSignature !== null && placedSignature.page === currentPage;

  const handleDragPointerDown = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (isFinalized || !placedSignature || placedSignature.isLocked) {
      return;
    }

    const targetElement = event.target as HTMLElement;
    if (targetElement.closest("button") || targetElement.dataset.resizeHandle) {
      return;
    }

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    dragOriginRef.current = {
      startClientX: event.clientX,
      startClientY: event.clientY,
      startXPercent: placedSignature.xPercent,
      startYPercent: placedSignature.yPercent,
    };
  };

  const handleDragPointerMove = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (!isDragging || !dragOriginRef.current || !placedSignature) {
      return;
    }

    const paper = paperRef.current;
    const box = signatureBoxRef.current;
    if (!paper || !box) {
      return;
    }

    const paperRect = paper.getBoundingClientRect();
    const boxRect = box.getBoundingClientRect();
    if (paperRect.width === 0 || paperRect.height === 0) {
      return;
    }

    const deltaXPercent =
      ((event.clientX - dragOriginRef.current.startClientX) / paperRect.width) *
      100;
    const deltaYPercent =
      ((event.clientY - dragOriginRef.current.startClientY) /
        paperRect.height) *
      100;

    const maxXPercent = Math.max(
      0,
      ((paperRect.width - boxRect.width) / paperRect.width) * 100
    );
    const maxYPercent = Math.max(
      0,
      ((paperRect.height - boxRect.height) / paperRect.height) * 100
    );

    const nextX = Math.min(
      maxXPercent,
      Math.max(0, dragOriginRef.current.startXPercent + deltaXPercent)
    );
    const nextY = Math.min(
      maxYPercent,
      Math.max(0, dragOriginRef.current.startYPercent + deltaYPercent)
    );

    onUpdatePlacedSignature({
      ...placedSignature,
      xPercent: Number(nextX.toFixed(2)),
      yPercent: Number(nextY.toFixed(2)),
    });
  };

  const handleDragPointerUp = () => {
    setIsDragging(false);
    dragOriginRef.current = null;
  };

  const handleResizePointerDown = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (isFinalized || !placedSignature || placedSignature.isLocked) {
      return;
    }

    event.stopPropagation();
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsResizing(true);
    resizeOriginRef.current = {
      startClientX: event.clientX,
      startWidthPx: placedSignature.widthPx,
    };
  };

  const handleResizePointerMove = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (!isResizing || !resizeOriginRef.current || !placedSignature) {
      return;
    }

    const deltaX = event.clientX - resizeOriginRef.current.startClientX;
    const nextWidth = Math.min(
      280,
      Math.max(96, Math.round(resizeOriginRef.current.startWidthPx + deltaX))
    );

    onUpdatePlacedSignature({
      ...placedSignature,
      widthPx: nextWidth,
    });
  };

  const handleResizePointerUp = () => {
    setIsResizing(false);
    resizeOriginRef.current = null;
  };

  const gridColsClass =
    signers.length === 1
      ? "grid-cols-1 max-w-[200px] mx-auto"
      : signers.length === 2
        ? "grid-cols-2"
        : signers.length === 3
          ? "grid-cols-3"
          : "grid-cols-2 sm:grid-cols-4";

  return (
    <div className="max-h-[680px] flex-1 overflow-y-auto bg-[#EEF1F5] px-4 py-6 sm:px-8">
      <div
        ref={paperRef}
        className="relative mx-auto min-h-[760px] w-full max-w-[680px] select-none rounded-md border border-[#D8DEE6] bg-white px-7 py-8 shadow-[0_6px_24px_rgba(15,23,42,0.06)] sm:px-11 sm:py-10"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-[10.5px] font-semibold tracking-wider text-[#003EFF] uppercase">
              SEATRIUM • INTERNAL CONTROLLED DOCUMENT
            </p>
            <h2 className="mt-1 text-[19px] font-bold tracking-tight text-slate-900">
              {document.documentName}
            </h2>
            <p className="mt-0.5 text-[12px] text-[#505358]">
              {pageInfo.heading} — {pageInfo.subtitle}
            </p>
          </div>
          <div className="shrink-0 rounded border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-right text-[11px] text-[#505358]">
            <p className="font-semibold text-slate-800">
              {document.documentNumber}
            </p>
            <p>
              {document.revision} • Page {currentPage} of {document.totalPages}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 rounded-lg border border-slate-200/80 bg-[#FAFBFD] px-4 py-3 text-[12px] sm:grid-cols-3">
          <div>
            <p className="text-[10.5px] font-medium text-slate-400 uppercase">
              Requestor
            </p>
            <p className="mt-0.5 font-semibold text-slate-800">
              {document.requestor}
            </p>
          </div>
          <div>
            <p className="text-[10.5px] font-medium text-slate-400 uppercase">
              Department
            </p>
            <p className="mt-0.5 font-semibold text-slate-800">
              {document.department}
            </p>
          </div>
          <div>
            <p className="text-[10.5px] font-medium text-slate-400 uppercase">
              Submitted Date
            </p>
            <p className="mt-0.5 font-semibold text-slate-800">
              {document.submittedDate}
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4 text-[12.5px] leading-relaxed text-[#505358]">
          {currentPage === 1 ? (
            <>
              <div>
                <h3 className="text-[13px] font-bold text-slate-900">
                  1. Purpose & Request Description
                </h3>
                <p className="mt-1.5">{document.description}</p>
                <p className="mt-2">
                  All requested items and operational specifications listed in
                  this document have been prepared by the requesting unit under{" "}
                  <span className="font-medium text-slate-800">
                    {document.relatedProject}
                  </span>{" "}
                  and require digital authorization prior to execution.
                </p>
              </div>

              <div>
                <h3 className="text-[13px] font-bold text-slate-900">
                  2. Summary Line Items
                </h3>
                <div className="mt-2 overflow-hidden rounded border border-[#DEE2E6]">
                  <table className="w-full border-collapse text-[12px]">
                    <thead>
                      <tr className="bg-[#F5F7FA] text-slate-800">
                        <th className="border-b border-r border-[#DEE2E6] px-3 py-2 text-center font-semibold">
                          No
                        </th>
                        <th className="border-b border-r border-[#DEE2E6] px-3 py-2 text-left font-semibold">
                          Item / Scope Description
                        </th>
                        <th className="border-b border-r border-[#DEE2E6] px-3 py-2 text-center font-semibold">
                          Qty
                        </th>
                        <th className="border-b border-[#DEE2E6] px-3 py-2 text-center font-semibold">
                          Target Date
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border-b border-r border-[#DEE2E6] px-3 py-2 text-center">
                          1
                        </td>
                        <td className="border-b border-r border-[#DEE2E6] px-3 py-2">
                          Primary operational deliverable ({document.department})
                        </td>
                        <td className="border-b border-r border-[#DEE2E6] px-3 py-2 text-center">
                          1 Lot
                        </td>
                        <td className="border-b border-[#DEE2E6] px-3 py-2 text-center">
                          {document.submittedDate}
                        </td>
                      </tr>
                      <tr>
                        <td className="border-r border-[#DEE2E6] px-3 py-2 text-center">
                          2
                        </td>
                        <td className="border-r border-[#DEE2E6] px-3 py-2">
                          Supporting verification checklist & compliance log
                        </td>
                        <td className="border-r border-[#DEE2E6] px-3 py-2 text-center">
                          1 Set
                        </td>
                        <td className="px-3 py-2 text-center">
                          {document.submittedDate}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : null}

          {currentPage === 2 ? (
            <div className="space-y-3">
              <h3 className="text-[13px] font-bold text-slate-900">
                3. Technical & Quantity Breakdown
              </h3>
              <p>
                This section documents the detailed technical specifications,
                safety compliance prerequisites, and inventory codes tied to{" "}
                <span className="font-medium text-slate-800">
                  {document.documentNumber}
                </span>
                .
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  Verification of approved project allocation under{" "}
                  {document.relatedProject}.
                </li>
                <li>
                  Conformity with internal yard safety and QA/QC documentation
                  standards.
                </li>
                <li>
                  Inspection handover documentation attached prior to release.
                </li>
              </ul>
            </div>
          ) : null}

          {currentPage === 3 ? (
            <div className="space-y-3">
              <h3 className="text-[13px] font-bold text-slate-900">
                4. Compliance & Risk Review
              </h3>
              <p>
                Department representatives confirm that no policy conflicts or
                unapproved resource allocations exist within this request.
              </p>
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 text-[12px]">
                <p className="font-semibold text-slate-800">
                  Control Checkpoint
                </p>
                <p className="mt-1">
                  All mandatory attachments, revision logs ({document.revision}
                  ), and department sign-off fields have been verified by{" "}
                  {document.requestor}.
                </p>
              </div>
            </div>
          ) : null}

          {currentPage === 4 ? (
            <div className="space-y-3">
              <h3 className="text-[13px] font-bold text-slate-900">
                5. Execution Schedule & Handover
              </h3>
              <p>
                Upon completion of all required digital signatures, execution
                will proceed according to the coordinated schedule between{" "}
                {document.department} and related project stakeholders.
              </p>
              <p>
                Any revision requested during the review cycle will require a
                new submission version tracked under the same document reference
                number.
              </p>
            </div>
          ) : null}

          {currentPage === 5 ? (
            <div className="space-y-3">
              <h3 className="text-[13px] font-bold text-slate-900">
                6. Final Declaration
              </h3>
              <p>
                By placing a digital signature on this document, the authorized
                approver confirms that this document has been reviewed and
                approved for official internal execution.
              </p>
            </div>
          ) : null}
        </div>

        <div className="mt-16 border-t border-slate-200 pt-6">
          <div className={`grid gap-6 ${gridColsClass}`}>
            {signers.map((slot) => (
              <div
                key={slot.id}
                className="flex flex-col items-center px-2 pt-1 text-center"
              >
                <p className="text-[11.5px] font-semibold text-slate-800">
                  {slot.roleTitle}
                </p>

                <div className="my-2 flex h-14 w-full items-center justify-center">
                  {slot.signed && !slot.isCurrentApprover ? (
                    <div className="flex flex-col items-center">
                      <ExistingSignerInkSvg />
                      {slot.signedDate ? (
                        <span className="text-[9.5px] text-slate-400">
                          {slot.signedDate}
                        </span>
                      ) : null}
                    </div>
                  ) : null}
                </div>

                <div className="w-full border-t border-slate-400 pt-1.5">
                  <p className="truncate text-[11px] font-medium text-[#505358]">
                    {slot.signerName}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {showOverlayOnCurrentPage && placedSignature ? (
          <div
            ref={signatureBoxRef}
            onPointerDown={handleDragPointerDown}
            onPointerMove={handleDragPointerMove}
            onPointerUp={handleDragPointerUp}
            onPointerCancel={handleDragPointerUp}
            onClick={() => {
              if (!isFinalized && placedSignature.isLocked) {
                onUpdatePlacedSignature({
                  ...placedSignature,
                  isLocked: false,
                });
              }
            }}
            title={
              !isFinalized && placedSignature.isLocked
                ? "Click to adjust signature position"
                : undefined
            }
            style={{
              left: `${placedSignature.xPercent}%`,
              top: `${placedSignature.yPercent}%`,
              width: `${placedSignature.widthPx}px`,
            }}
            className={`absolute z-20 touch-none rounded-lg transition-shadow ${
              isFinalized
                ? "pointer-events-none"
                : placedSignature.isLocked
                  ? "cursor-pointer p-1.5 hover:ring-1 hover:ring-[#003EFF]/40"
                  : isDragging
                    ? "cursor-grabbing border-2 border-[#003EFF] bg-[#003EFF]/[0.06] p-1.5 shadow-lg"
                    : "cursor-grab border-2 border-dashed border-[#003EFF]/80 bg-[#EFF4FF]/55 p-1.5 shadow-sm hover:border-[#003EFF] hover:bg-[#EFF4FF]/80"
            }`}
          >
            {!isFinalized && !placedSignature.isLocked ? (
              <div className="absolute -top-8 left-0 flex items-center gap-1 whitespace-nowrap rounded-md border border-[#DEE2E6] bg-white px-1.5 py-0.5 text-[10.5px] font-medium text-[#505358] shadow-sm">
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onUpdatePlacedSignature({
                      ...placedSignature,
                      isLocked: true,
                    });
                  }}
                  title="Place signature here"
                  aria-label="Confirm signature position"
                  className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded bg-emerald-600 text-white transition-colors hover:bg-emerald-700"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </button>
                <span className="text-slate-300">|</span>
                <span className="inline-flex items-center gap-1 text-[#003EFF]">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3 w-3"
                  >
                    <path d="M5 9l-3 3 3 3" />
                    <path d="M9 5l3-3 3 3" />
                    <path d="M15 19l-3 3-3-3" />
                    <path d="M19 9l3 3-3 3" />
                    <path d="M2 12h20" />
                    <path d="M12 2v20" />
                  </svg>
                  Drag
                </span>
                <span className="text-slate-300">|</span>
                <button
                  type="button"
                  onClick={onRequestEditSignature}
                  className="cursor-pointer px-1 text-[#505358] hover:text-[#003EFF]"
                >
                  Edit
                </button>
                <span className="text-slate-300">|</span>
                <button
                  type="button"
                  onClick={onRemoveSignature}
                  aria-label="Remove signature"
                  className="cursor-pointer px-1 text-red-500 hover:text-red-700"
                >
                  Remove
                </button>
              </div>
            ) : null}

            <Image
              src={placedSignature.dataUrl}
              alt="Approver digital signature"
              width={280}
              height={140}
              unoptimized
              draggable={false}
              className="pointer-events-none block h-auto w-full object-contain"
            />

            {!isFinalized && !placedSignature.isLocked ? (
              <div
                data-resize-handle="true"
                onPointerDown={handleResizePointerDown}
                onPointerMove={handleResizePointerMove}
                onPointerUp={handleResizePointerUp}
                onPointerCancel={handleResizePointerUp}
                title="Drag to resize signature"
                className="absolute -right-1.5 -bottom-1.5 flex h-4 w-4 cursor-nwse-resize items-center justify-center rounded-full border border-white bg-[#003EFF] shadow-sm"
              />
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
