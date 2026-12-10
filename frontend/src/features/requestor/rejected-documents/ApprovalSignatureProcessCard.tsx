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
      <div className="overflow-x-auto">
        <table className="w-full min-w-[740px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 text-[12.5px] font-semibold text-slate-800">
              <th className="w-16 px-3 py-2.5 text-center">No.</th>
              <th className="px-3 py-2.5">Approver</th>
              <th className="px-3 py-2.5">Date &amp; Time</th>
              <th className="px-3 py-2.5 text-center">Signature</th>
              <th className="px-3 py-2.5 text-center">Status</th>
              <th className="px-3 py-2.5 text-center">Action</th>
              <th className="px-3 py-2.5">Remarks</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200 text-[12.5px] text-slate-800">
            {stages.map((stage, index) => {
              const isRejectedStage = stage.status === "Rejected";
              const isApprovedStage = stage.status === "Approved";
              const hasNext = index < stages.length - 1;

              const circleClass = isRejectedStage
                ? "bg-[#FEF2F2] text-[#B91C1C] ring-1 ring-red-200"
                : isApprovedStage
                  ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                  : "bg-slate-200 text-slate-600";

              return (
                <tr key={stage.id}>
                  <td className="relative px-3 py-3.5 text-center align-middle">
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

                  <td className="px-3 py-3.5 align-middle">
                    <p className="font-medium text-slate-900">
                      {stage.approverName}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {stage.roleTitle} ({stage.authority})
                    </p>
                  </td>

                  <td className="px-3 py-3.5 align-middle whitespace-nowrap text-slate-700">
                    {stage.status === "Pending" ? (
                      <span className="text-slate-400">-</span>
                    ) : (
                      <span>{stage.date} 10:24</span>
                    )}
                  </td>

                  <td className="px-3 py-3.5 text-center align-middle">
                    {stage.signatureText ? (
                      <span className="inline-block rounded border border-blue-200 bg-blue-50/50 px-2.5 py-0.5 font-serif text-[12.5px] font-semibold italic text-[#003EFF]">
                        {stage.signatureText}
                      </span>
                    ) : (
                      <span className="text-slate-400">-</span>
                    )}
                  </td>

                  <td className="px-3 py-3.5 text-center align-middle">
                    {stage.status === "Pending" ? (
                      <span className="text-slate-400">-</span>
                    ) : (
                      <ApprovalStatusPill status={stage.status} />
                    )}
                  </td>

                  <td className="px-3 py-3.5 text-center align-middle">
                    {isRejectedStage ? (
                      <span className="inline-flex items-center rounded-md border border-red-200 bg-[#FEF2F2] px-3 py-1 text-[11.5px] font-semibold text-[#B91C1C]">
                        Reject
                      </span>
                    ) : isApprovedStage ? (
                      <span className="inline-flex items-center rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11.5px] font-semibold text-emerald-700">
                        Approve
                      </span>
                    ) : (
                      <span className="text-slate-400">-</span>
                    )}
                  </td>

                  <td className="max-w-[260px] px-3 py-3.5 align-middle text-slate-700">
                    {isRejectedStage ? (
                      <span className="leading-snug">{item.rejectionReason}</span>
                    ) : (
                      <span className="text-slate-400">-</span>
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
