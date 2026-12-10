import * as React from "react";
import { Card } from "@/components/ui/Card";
import type { DocumentTypeKey } from "../upload-document/constants";
import { ApprovalStatusPill } from "./ApprovalStatusPill";
import type { SequentialApprovalStage } from "./documentDetailData";

export interface ApprovalInformationCardProps {
  documentType: DocumentTypeKey;
  sequentialStages: SequentialApprovalStage[];
  otherApprovers: SequentialApprovalStage[];
}

function ApprovalStagesTable({
  stages,
  firstColumnLabel,
}: {
  stages: SequentialApprovalStage[];
  firstColumnLabel: string;
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-[#DEE2E6]">
      <table className="w-full min-w-[680px] border-collapse text-left [&_tr>*:first-child]:border-l-0 [&_tr>*:last-child]:border-r-0 [&_thead>tr:first-child>*]:border-t-0 [&_tbody>tr:last-child>*]:border-b-0">
        <thead>
          <tr className="bg-[#F0EFEF] text-[12.5px] font-semibold text-slate-900">
            <th className="border border-[#DEE2E6] px-3 py-2.5 text-center font-semibold">
              {firstColumnLabel}
            </th>
            <th className="border border-[#DEE2E6] px-3 py-2.5 font-semibold">
              Authority
            </th>
            <th className="border border-[#DEE2E6] px-3 py-2.5 font-semibold">
              Approver Name
            </th>
            <th className="border border-[#DEE2E6] px-3 py-2.5 text-center font-semibold">
              Signature
            </th>
            <th className="border border-[#DEE2E6] px-3 py-2.5 text-center font-semibold">
              Date
            </th>
            <th className="border border-[#DEE2E6] px-3 py-2.5 text-center font-semibold">
              Status
            </th>
          </tr>
        </thead>

        <tbody className="text-[12.5px] text-[#505358]">
          {stages.map((stage) => (
            <tr key={stage.id}>
              <td className="border border-[#DEE2E6] px-3 py-2.5 text-center font-semibold text-slate-700">
                {stage.order}
              </td>
              <td className="border border-[#DEE2E6] px-3 py-2.5 font-medium text-[#505358]">
                {stage.authority}
              </td>
              <td className="border border-[#DEE2E6] px-3 py-2.5">
                <span className="font-medium text-[#505358]">
                  {stage.approverName}
                </span>
                <span className="ml-1.5 text-[11.5px] text-[#505358]">
                  ({stage.roleTitle})
                </span>
              </td>
              <td className="border border-[#DEE2E6] px-3 py-2.5 text-center">
                {stage.signatureText ? (
                  <span className="inline-block rounded border border-blue-200 bg-blue-50/50 px-2.5 py-0.5 font-serif text-[13px] font-semibold italic text-[#003EFF]">
                    {stage.signatureText}
                  </span>
                ) : (
                  <span className="text-[#505358]/60">—</span>
                )}
              </td>
              <td className="border border-[#DEE2E6] px-3 py-2.5 text-center whitespace-nowrap text-[#505358]">
                {stage.date}
              </td>
              <td className="border border-[#DEE2E6] px-3 py-2.5 text-center">
                <ApprovalStatusPill status={stage.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const APPROVAL_ICON = (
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
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export function ApprovalInformationCard({
  documentType,
  sequentialStages,
  otherApprovers,
}: ApprovalInformationCardProps) {
  if (documentType === "other-documents") {
    if (otherApprovers.length === 1) {
      const singleApprover = otherApprovers[0];

      return (
        <Card
          title="Approval Information"
          icon={APPROVAL_ICON}
          className="mt-5 p-4 sm:p-5"
        >
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
              <div>
                <h3 className="text-[13.5px] font-semibold text-slate-900">
                  Single Approver Authorization
                </h3>
                <p className="text-[12px] text-[#505358]">
                  This uploaded document requires single-approver authorization.
                </p>
              </div>
              <ApprovalStatusPill status={singleApprover.status} />
            </div>

            <dl className="grid grid-cols-1 gap-4 text-[13px] sm:grid-cols-2 lg:grid-cols-5">
              <div>
                <dt className="text-[11.5px] font-medium text-[#505358]">
                  Authority
                </dt>
                <dd className="mt-0.5 font-semibold text-slate-800">
                  {singleApprover.authority}
                </dd>
              </div>

              <div>
                <dt className="text-[11.5px] font-medium text-[#505358]">
                  Approver Name
                </dt>
                <dd className="mt-0.5 font-medium text-[#505358]">
                  {singleApprover.approverName}
                </dd>
                <dd className="text-[11px] text-[#505358]">
                  {singleApprover.roleTitle}
                </dd>
              </div>

              <div>
                <dt className="text-[11.5px] font-medium text-[#505358]">
                  Status
                </dt>
                <dd className="mt-1">
                  <ApprovalStatusPill status={singleApprover.status} />
                </dd>
              </div>

              <div>
                <dt className="text-[11.5px] font-medium text-[#505358]">
                  Date
                </dt>
                <dd className="mt-0.5 text-[#505358]">{singleApprover.date}</dd>
              </div>

              <div>
                <dt className="text-[11.5px] font-medium text-[#505358]">
                  Signature
                </dt>
                <dd className="mt-0.5 text-[#505358]">
                  {singleApprover.signatureText ? (
                    <span className="inline-block rounded border border-blue-200 bg-white px-2.5 py-0.5 font-serif text-[13px] font-semibold italic text-[#003EFF]">
                      {singleApprover.signatureText}
                    </span>
                  ) : (
                    <span className="text-[12px] text-[#505358]/70">
                      Not available yet
                    </span>
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </Card>
      );
    }

    const signedCount = otherApprovers.filter(
      (approver) => approver.status === "Approved"
    ).length;

    return (
      <Card
        title="Approval Information"
        icon={APPROVAL_ICON}
        className="mt-5 p-4 sm:p-5"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[12.5px] text-[#505358]">
            Assigned approvers for this document ({signedCount} of{" "}
            {otherApprovers.length} signed).
          </p>
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
              signedCount > 0
                ? "border-[#003EFF]/25 bg-[#003EFF]/10 text-[#003EFF]"
                : "border-amber-200 bg-amber-50 text-amber-700"
            }`}
          >
            {signedCount}/{otherApprovers.length} Signed
          </span>
        </div>
        <ApprovalStagesTable
          stages={otherApprovers}
          firstColumnLabel="Signer"
        />
      </Card>
    );
  }

  return (
    <Card
      title="Approval Information"
      icon={APPROVAL_ICON}
      className="mt-5 p-4 sm:p-5"
    >
      <p className="mb-3 text-[12.5px] text-[#505358]">
        Sequential approval stages required for this document category.
      </p>
      <ApprovalStagesTable
        stages={sequentialStages}
        firstColumnLabel="Stage"
      />
    </Card>
  );
}
