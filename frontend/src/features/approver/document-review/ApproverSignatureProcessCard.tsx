"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ApprovalStatusPill } from "@/features/requestor/document-detail/ApprovalStatusPill";
import type { DocumentTypeKey } from "@/features/requestor/upload-document/constants";
import type { ApproverSequentialStage } from "./documentReviewData";

export interface ApproverSignatureProcessCardProps {
  documentType: DocumentTypeKey;
  stages: ApproverSequentialStage[];
  activeTurnOrder: number | null;
  isFinalized: boolean;
  onRequestAccept: (stage: ApproverSequentialStage) => void;
  onRequestReject: (stage: ApproverSequentialStage) => void;
}

const PROCESS_ICON = (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
  >
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </svg>
);

export function ApproverSignatureProcessCard({
  documentType,
  stages,
  activeTurnOrder,
  isFinalized,
  onRequestAccept,
  onRequestReject,
}: ApproverSignatureProcessCardProps) {
  const [openMenu, setOpenMenu] = React.useState<{
    stage: ApproverSequentialStage;
    top: number;
    left: number;
  } | null>(null);

  React.useEffect(() => {
    if (!openMenu) {
      return;
    }

    const handleClose = () => setOpenMenu(null);
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
      }
    };

    window.addEventListener("scroll", handleClose, true);
    window.addEventListener("resize", handleClose);
    document.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("scroll", handleClose, true);
      window.removeEventListener("resize", handleClose);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [openMenu]);

  const handleToggleMenu = (
    event: React.MouseEvent<HTMLButtonElement>,
    stage: ApproverSequentialStage
  ) => {
    if (openMenu?.stage.id === stage.id) {
      setOpenMenu(null);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    setOpenMenu({
      stage,
      top: rect.bottom + 4,
      left: Math.max(8, rect.right - 116),
    });
  };

  if (documentType === "other-documents") {
    const singleApprover = stages[0];
    const isActiveTurn =
      Boolean(singleApprover) && !isFinalized && activeTurnOrder === 1;

    return (
      <Card
        title="Approval/Signature Process"
        icon={PROCESS_ICON}
        className="mt-5 p-4 sm:p-5"
      >
        {singleApprover ? (
          <div className="rounded-lg border border-[#DEE2E6] bg-slate-50/70 p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
              <div>
                <h3 className="text-[13.5px] font-semibold text-slate-900">
                  Authorized Single Approver
                </h3>
                <p className="text-[12px] text-[#505358]">
                  Other Documents are reviewed and finalized directly without sequential approval stages.
                </p>
              </div>
              <ApprovalStatusPill status={singleApprover.status} />
            </div>

            <dl className="grid grid-cols-1 gap-3 text-[13px] sm:grid-cols-2">
              <div>
                <dt className="text-[11.5px] font-medium text-[#505358]">
                  Authority
                </dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {singleApprover.authority}
                </dd>
              </div>

              <div>
                <dt className="text-[11.5px] font-medium text-[#505358]">
                  Approver Name
                </dt>
                <dd className="mt-0.5 font-medium text-[#505358]">
                  {singleApprover.approverName} ({singleApprover.roleTitle})
                </dd>
              </div>

              <div>
                <dt className="text-[11.5px] font-medium text-[#505358]">
                  Signature
                </dt>
                <dd className="mt-0.5">
                  {singleApprover.signatureText ? (
                    <span className="inline-block rounded border border-blue-200 bg-white px-2.5 py-0.5 font-serif text-[13px] font-semibold italic text-[#003EFF]">
                      {singleApprover.signatureText}
                    </span>
                  ) : (
                    <span className="text-[#505358]/70">—</span>
                  )}
                </dd>
              </div>

              <div>
                <dt className="text-[11.5px] font-medium text-[#505358]">
                  Date &amp; Time
                </dt>
                <dd className="mt-0.5 text-[#505358]">
                  {singleApprover.dateTime}
                </dd>
              </div>
            </dl>

            {isActiveTurn ? (
              <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-slate-200 pt-3">
                <Button
                  type="button"
                  variant="danger"
                  onClick={() => onRequestReject(singleApprover)}
                  className="h-9 px-4 text-[12.5px] font-semibold"
                >
                  Reject
                </Button>
                <Button
                  type="button"
                  onClick={() => onRequestAccept(singleApprover)}
                  className="h-9 bg-emerald-600 px-4 text-[12.5px] font-semibold hover:bg-emerald-700"
                >
                  Accept
                </Button>
              </div>
            ) : null}
          </div>
        ) : null}
      </Card>
    );
  }

  return (
    <>
      <Card
        title="Approval/Signature Process"
        icon={PROCESS_ICON}
        className="mt-5 p-4 sm:p-5"
      >
        <div className="overflow-x-auto rounded-lg border border-[#DEE2E6]">
          <table className="w-full min-w-[540px] border-collapse text-left [&_tr>*:first-child]:border-l-0 [&_tr>*:last-child]:border-r-0 [&_thead>tr:first-child>*]:border-t-0 [&_tbody>tr:last-child>*]:border-b-0">
            <thead>
              <tr className="bg-[#F0EFEF] text-[12px] font-semibold text-slate-900">
                <th className="w-12 border border-[#DEE2E6] px-2.5 py-2.5 text-center font-semibold">
                  No.
                </th>
                <th className="border border-[#DEE2E6] px-3 py-2.5 font-semibold">
                  Approver
                </th>
                <th className="border border-[#DEE2E6] px-2.5 py-2.5 text-center font-semibold">
                  Action
                </th>
                <th className="border border-[#DEE2E6] px-2.5 py-2.5 text-center font-semibold">
                  Signature
                </th>
                <th className="border border-[#DEE2E6] px-2.5 py-2.5 text-center font-semibold">
                  Date &amp; Time
                </th>
                <th className="border border-[#DEE2E6] px-2.5 py-2.5 text-center font-semibold">
                  Status
                </th>
              </tr>
            </thead>

            <tbody className="text-[12px] text-[#505358]">
              {stages.map((stage, index) => {
                const isFinalManagerStage = stage.order === stages.length;
                const isActiveTurn =
                  !isFinalized &&
                  activeTurnOrder === stage.order &&
                  stage.status === "Pending";
                const hasNext = index < stages.length - 1;
                const isOpen = openMenu?.stage.id === stage.id;

                const circleClass =
                  stage.status === "Approved"
                    ? isFinalManagerStage
                      ? "bg-[#003EFF]/10 text-[#003EFF] ring-1 ring-[#003EFF]/35"
                      : "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-300"
                    : stage.status === "Rejected"
                      ? "bg-[#FEF2F2] text-[#B91C1C] ring-1 ring-red-300"
                      : isActiveTurn
                        ? "bg-[#003EFF]/10 text-[#003EFF] ring-1 ring-[#003EFF]/35"
                        : "bg-slate-200 text-[#505358]";

                return (
                  <tr key={stage.id}>
                    <td className="relative border border-[#DEE2E6] px-2.5 py-3 text-center align-middle">
                      {hasNext ? (
                        <span
                          aria-hidden="true"
                          className="absolute top-1/2 left-1/2 h-full w-px -translate-x-1/2 bg-slate-200"
                        />
                      ) : null}
                      <span
                        className={`relative z-10 inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold ${circleClass}`}
                      >
                        {stage.order}.
                      </span>
                    </td>

                    <td className="border border-[#DEE2E6] px-3 py-3 align-middle">
                      <p className="font-medium text-slate-900">
                        {stage.approverName}
                      </p>
                      <p className="text-[11px] text-[#505358]">
                        {stage.roleTitle}
                      </p>
                    </td>

                    <td className="border border-[#DEE2E6] px-2.5 py-3 text-center align-middle">
                      {isActiveTurn ? (
                        <button
                          type="button"
                          aria-haspopup="menu"
                          aria-expanded={isOpen}
                          onClick={(event) => handleToggleMenu(event, stage)}
                          className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-[5px] border border-slate-300 bg-slate-100 px-2.5 text-[11.5px] font-medium text-[#505358] transition-colors hover:border-[#003EFF]/40 hover:bg-slate-200/70"
                        >
                          <span>Action</span>
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={`h-3 w-3 transition-transform ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          >
                            <path d="m6 9 6 6 6-6" />
                          </svg>
                        </button>
                      ) : stage.status === "Approved" ? (
                        <span
                          className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-semibold ${
                            isFinalManagerStage
                              ? "border-[#003EFF]/25 bg-[#003EFF]/10 text-[#003EFF]"
                              : "border-emerald-200 bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {isFinalManagerStage ? "Approved" : "Accept"}
                        </span>
                      ) : stage.status === "Rejected" ? (
                        <span className="inline-flex items-center rounded border border-red-200 bg-[#FEF2F2] px-2 py-0.5 text-[11px] font-semibold text-[#B91C1C]">
                          Reject
                        </span>
                      ) : (
                        <span className="text-[#505358]/60">-</span>
                      )}
                    </td>

                    <td className="border border-[#DEE2E6] px-2.5 py-3 text-center align-middle">
                      {stage.signatureText ? (
                        <span className="inline-block rounded border border-blue-200 bg-blue-50/50 px-2 py-0.5 font-serif text-[12px] font-semibold italic text-[#003EFF]">
                          {stage.signatureText}
                        </span>
                      ) : (
                        <span className="text-[#505358]/60">-</span>
                      )}
                    </td>

                    <td className="border border-[#DEE2E6] px-2.5 py-3 text-center align-middle whitespace-nowrap text-[#505358]">
                      {stage.dateTime === "—" ? (
                        <span className="text-[#505358]/60">-</span>
                      ) : (
                        stage.dateTime
                      )}
                    </td>

                    <td className="border border-[#DEE2E6] px-2.5 py-3 text-center align-middle">
                      {stage.status === "Pending" && !isActiveTurn ? (
                        <span className="text-[#505358]/60">-</span>
                      ) : stage.status === "Approved" && isFinalManagerStage ? (
                        <span className="inline-flex items-center justify-center rounded-full border border-[#003EFF]/25 bg-[#003EFF]/10 px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap text-[#003EFF]">
                          Final Approved
                        </span>
                      ) : (
                        <ApprovalStatusPill status={stage.status} />
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {openMenu ? (
        <>
          <div
            aria-hidden="true"
            onClick={() => setOpenMenu(null)}
            className="fixed inset-0 z-40"
          />
          <div
            role="menu"
            style={{ top: openMenu.top, left: openMenu.left }}
            className="fixed z-50 w-[116px] rounded-lg border border-slate-200 bg-white p-1 shadow-lg"
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                const target = openMenu.stage;
                setOpenMenu(null);
                onRequestAccept(target);
              }}
              className={`flex w-full cursor-pointer items-center justify-center rounded-md px-2.5 py-1.5 text-[12px] font-semibold text-white transition-colors ${
                openMenu.stage.order === stages.length
                  ? "bg-[#003EFF] hover:bg-[#0033D6]"
                  : "bg-emerald-500 hover:bg-emerald-600"
              }`}
            >
              {openMenu.stage.order === stages.length ? "Approved" : "Accept"}
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                const target = openMenu.stage;
                setOpenMenu(null);
                onRequestReject(target);
              }}
              className="mt-1 flex w-full cursor-pointer items-center justify-center rounded-md bg-[#E61919] px-2.5 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#CC1414]"
            >
              Reject
            </button>
          </div>
        </>
      ) : null}
    </>
  );
}
