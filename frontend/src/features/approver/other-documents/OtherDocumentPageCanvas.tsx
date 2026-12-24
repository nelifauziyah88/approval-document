"use client";

import * as React from "react";
import type {
  OtherDocumentSignerSlot,
  OtherPendingDocumentItem,
} from "./otherPendingData";

export interface OtherDocumentPageCanvasProps {
  document: OtherPendingDocumentItem;
  currentPage: number;
  signers: OtherDocumentSignerSlot[];
  isFinalized: boolean;
  onToggleCurrentSignature: () => void;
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
      subtitle: "Planned fulfillment dates and receiving pic confirmation",
    },
    5: {
      heading: "Supporting Notes & Final Sign-Off",
      subtitle: "Additional remarks and complete authorized sign-off summary",
    },
  };

function CursiveSignatureSvg({ isCurrent }: { isCurrent?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 150 42"
      fill="none"
      className={`h-8 w-28 ${isCurrent ? "text-[#003EFF]" : "text-slate-700"}`}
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
  isFinalized,
  onToggleCurrentSignature,
}: OtherDocumentPageCanvasProps) {
  const pageInfo = PAGE_SECTION_TITLES[currentPage] ?? PAGE_SECTION_TITLES[1];

  const gridColsClass =
    signers.length === 1
      ? "grid-cols-1 max-w-[220px] mx-auto"
      : signers.length === 2
        ? "grid-cols-2"
        : signers.length === 3
          ? "grid-cols-3"
          : "grid-cols-2 sm:grid-cols-4";

  return (
    <div className="max-h-[680px] flex-1 overflow-y-auto bg-[#EEF1F5] px-4 py-6 sm:px-8">
      <div className="mx-auto min-h-[760px] w-full max-w-[680px] rounded-md border border-[#D8DEE6] bg-white px-7 py-8 shadow-[0_6px_24px_rgba(15,23,42,0.06)] sm:px-11 sm:py-10">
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
                By placing a digital signature below, the authorized approver
                confirms that this document has been reviewed and approved for
                official internal execution.
              </p>
            </div>
          ) : null}
        </div>

        <div className="mt-12 border-t border-slate-200 pt-6">
          <p className="mb-4 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            Authorization & Digital Signatures
          </p>

          <div className={`grid gap-4 ${gridColsClass}`}>
            {signers.map((slot) => {
              const canClickSlot = slot.isCurrentApprover && !isFinalized;

              return (
                <div
                  key={slot.id}
                  className={`flex flex-col items-center rounded-lg border px-3 py-3 text-center transition-colors ${
                    slot.isCurrentApprover
                      ? slot.signed
                        ? "border-[#003EFF]/35 bg-[#003EFF]/[0.03]"
                        : "border-dashed border-[#003EFF]/50 bg-[#EFF4FF]/40"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <p className="text-[11px] font-semibold text-slate-800">
                    {slot.roleTitle}
                  </p>

                  <div className="my-2 flex h-12 w-full items-center justify-center">
                    {slot.signed ? (
                      <div className="flex flex-col items-center">
                        <CursiveSignatureSvg isCurrent={slot.isCurrentApprover} />
                        {slot.signedDate ? (
                          <span className="text-[9.5px] text-slate-400">
                            {slot.signedDate}
                          </span>
                        ) : null}
                      </div>
                    ) : canClickSlot ? (
                      <button
                        type="button"
                        onClick={onToggleCurrentSignature}
                        className="cursor-pointer rounded-md border border-[#003EFF]/30 bg-white px-2.5 py-1 text-[10.5px] font-medium text-[#003EFF] transition-colors hover:bg-[#003EFF] hover:text-white"
                      >
                        Click to Sign
                      </button>
                    ) : (
                      <span className="text-[10.5px] text-slate-300">
                        Pending
                      </span>
                    )}
                  </div>

                  <div className="w-full border-t border-slate-300 pt-1.5">
                    <p className="truncate text-[11px] font-medium text-[#505358]">
                      {slot.signerName}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
