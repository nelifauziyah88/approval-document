import { Card } from "@/components/ui/Card";
import type { SequentialApprovalStage } from "../document-detail/documentDetailData";
import { ApprovalStatusPill } from "../document-detail/ApprovalStatusPill";
import type { RejectedDocumentItem } from "./rejectedDocumentsData";

export interface ApprovalSignatureProcessCardProps {
  item: RejectedDocumentItem;
  stages: SequentialApprovalStage[];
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

export function ApprovalSignatureProcessCard({
  item,
  stages,
}: ApprovalSignatureProcessCardProps) {
  return (
    <Card
      title="Approval/Signature Process"
      icon={PROCESS_ICON}
      className="mt-5"
    >
      <div className="overflow-x-auto rounded-lg border border-[#DEE2E6]">
        <table className="w-full min-w-[740px] border-collapse text-left [&_tr>*:first-child]:border-l-0 [&_tr>*:last-child]:border-r-0 [&_thead>tr:first-child>*]:border-t-0 [&_tbody>tr:last-child>*]:border-b-0">
          <thead>
            <tr className="bg-[#F0EFEF] text-[12.5px] font-semibold text-slate-900">
              <th className="w-16 border border-[#DEE2E6] px-3 py-2.5 text-center font-semibold">
                No.
              </th>
              <th className="border border-[#DEE2E6] px-3 py-2.5 font-semibold">
                Approver
              </th>
              <th className="border border-[#DEE2E6] px-3 py-2.5 font-semibold">
                Date &amp; Time
              </th>
              <th className="border border-[#DEE2E6] px-3 py-2.5 text-center font-semibold">
                Signature
              </th>
              <th className="border border-[#DEE2E6] px-3 py-2.5 text-center font-semibold">
                Status
              </th>
              <th className="border border-[#DEE2E6] px-3 py-2.5 text-center font-semibold">
                Action
              </th>
              <th className="border border-[#DEE2E6] px-3 py-2.5 font-semibold">
                Remarks
              </th>
            </tr>
          </thead>

          <tbody className="text-[12.5px] text-[#505358]">
            {stages.map((stage, index) => {
              const isRejectedStage = stage.status === "Rejected";
              const isApprovedStage = stage.status === "Approved";
              const hasNext = index < stages.length - 1;

              const circleClass = isRejectedStage
                ? "bg-[#FEF2F2] text-[#B91C1C] ring-1 ring-red-200"
                : isApprovedStage
                  ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                  : "bg-slate-200 text-[#505358]";

              return (
                <tr key={stage.id}>
                  <td className="relative border border-[#DEE2E6] px-3 py-3.5 text-center align-middle">
                    {hasNext ? (
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 left-1/2 h-full w-px -translate-x-1/2 bg-slate-200"
                      />
                    ) : null}
                    <span
                      className={`relative z-10 inline-flex h-7 w-7 items-center justify-center rounded-full text-[11.5px] font-semibold ${circleClass}`}
                    >
                      {stage.order}.
                    </span>
                  </td>

                  <td className="border border-[#DEE2E6] px-3 py-3.5 align-middle">
                    <p className="font-medium text-[#505358]">
                      {stage.approverName}
                    </p>
                    <p className="text-[11px] text-[#505358]">
                      {stage.roleTitle} ({stage.authority})
                    </p>
                  </td>

                  <td className="border border-[#DEE2E6] px-3 py-3.5 align-middle whitespace-nowrap text-[#505358]">
                    {stage.status === "Pending" ? (
                      <span className="text-[#505358]/60">-</span>
                    ) : (
                      <span>{stage.date} 10:24</span>
                    )}
                  </td>

                  <td className="border border-[#DEE2E6] px-3 py-3.5 text-center align-middle">
                    {stage.signatureText ? (
                      <span className="inline-block rounded border border-blue-200 bg-blue-50/50 px-2.5 py-0.5 font-serif text-[12.5px] font-semibold italic text-[#003EFF]">
                        {stage.signatureText}
                      </span>
                    ) : (
                      <span className="text-[#505358]/60">-</span>
                    )}
                  </td>

                  <td className="border border-[#DEE2E6] px-3 py-3.5 text-center align-middle">
                    {stage.status === "Pending" ? (
                      <span className="text-[#505358]/60">-</span>
                    ) : (
                      <ApprovalStatusPill status={stage.status} />
                    )}
                  </td>

                  <td className="border border-[#DEE2E6] px-3 py-3.5 text-center align-middle">
                    {isRejectedStage ? (
                      <span className="inline-flex items-center rounded-md border border-red-200 bg-[#FEF2F2] px-3 py-1 text-[11.5px] font-semibold text-[#B91C1C]">
                        Reject
                      </span>
                    ) : isApprovedStage ? (
                      <span className="inline-flex items-center rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11.5px] font-semibold text-emerald-700">
                        Approve
                      </span>
                    ) : (
                      <span className="text-[#505358]/60">-</span>
                    )}
                  </td>

                  <td className="max-w-[260px] border border-[#DEE2E6] px-3 py-3.5 align-middle text-[#505358]">
                    {isRejectedStage ? (
                      <span className="leading-snug">{item.rejectionReason}</span>
                    ) : (
                      <span className="text-[#505358]/60">-</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
