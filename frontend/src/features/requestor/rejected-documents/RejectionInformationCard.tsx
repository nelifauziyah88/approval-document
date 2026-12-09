import { Card } from "@/components/ui/Card";
import type { SequentialApprovalStage } from "../document-detail/documentDetailData";
import { ApprovalStatusPill } from "../document-detail/ApprovalStatusPill";
import type { RejectedDocumentItem } from "./rejectedDocumentsData";

export interface RejectionInformationCardProps {
  item: RejectedDocumentItem;
  sequentialStages: SequentialApprovalStage[];
  otherApprovers: SequentialApprovalStage[];
}

const REJECTION_ICON = (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4 text-red-600"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="m15 9-6 6" />
    <path d="m9 9 6 6" />
  </svg>
);

export function RejectionInformationCard({
  item,
  sequentialStages,
  otherApprovers,
}: RejectionInformationCardProps) {
  const isOtherDocument = item.documentType === "other-documents";
  const directApprover = otherApprovers[0];

  return (
    <Card
      title="Rejection Information"
      icon={REJECTION_ICON}
      className="mt-5"
      headerClassName="text-red-700"
    >
      <div className="space-y-4">
        <div className="rounded-md border border-red-200 bg-[#FEF2F2]/70 p-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-[11.5px] font-medium text-slate-500">
                Rejected By
              </p>
              <p className="mt-0.5 text-[13px] font-semibold text-slate-900">
                {item.rejectedBy}
              </p>
            </div>
            <div>
              <p className="text-[11.5px] font-medium text-slate-500">
                Authority
              </p>
              <p className="mt-0.5 text-[13px] font-medium text-slate-800">
                {item.rejectedAuthority}
              </p>
            </div>
            <div>
              <p className="text-[11.5px] font-medium text-slate-500">
                Rejected Date
              </p>
              <p className="mt-0.5 text-[13px] font-medium text-slate-800">
                {item.rejectedDate}
              </p>
            </div>
            <div>
              <p className="text-[11.5px] font-medium text-slate-500">Status</p>
              <div className="mt-0.5">
                <ApprovalStatusPill status="Rejected" />
              </div>
            </div>
          </div>

          <div className="mt-3.5 border-t border-red-200/80 pt-3">
            <p className="text-[11.5px] font-medium text-slate-500">
              Rejection Reason
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-800">
              {item.rejectionReason}
            </p>
          </div>
        </div>

        {isOtherDocument ? (
          directApprover ? (
            <div className="rounded-md border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                <div>
                  <h3 className="text-[13px] font-semibold text-slate-900">
                    Direct Approver Review
                  </h3>
                  <p className="text-[11.5px] text-slate-500">
                    Other Documents are reviewed directly without sequential approval stages.
                  </p>
                </div>
                <ApprovalStatusPill status={directApprover.status} />
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <p className="text-[11.5px] font-medium text-slate-500">
                    Authority
                  </p>
                  <p className="mt-0.5 text-[13px] font-medium text-slate-900">
                    {directApprover.authority}
                  </p>
                </div>
                <div>
                  <p className="text-[11.5px] font-medium text-slate-500">
                    Approver Name
                  </p>
                  <p className="mt-0.5 text-[13px] font-medium text-slate-800">
                    {directApprover.approverName}
                  </p>
                  <p className="text-[11.5px] text-slate-500">
                    {directApprover.roleTitle}
                  </p>
                </div>
                <div>
                  <p className="text-[11.5px] font-medium text-slate-500">
                    Decision Date
                  </p>
                  <p className="mt-0.5 text-[13px] text-slate-700">
                    {directApprover.date}
                  </p>
                </div>
                <div>
                  <p className="text-[11.5px] font-medium text-slate-500">
                    Signature
                  </p>
                  <p className="mt-0.5 text-[13px] text-slate-400">
                    {directApprover.signatureText ?? "Not signed (Rejected)"}
                  </p>
                </div>
              </div>
            </div>
          ) : null
        ) : (
          <div>
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[13px] font-semibold text-slate-900">
                Approval Progress History
              </h3>
              <span className="text-[12px] text-slate-500">
                Stopped at Stage {item.rejectedStageOrder} of {sequentialStages.length}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#EAF0FA] text-[12.5px] font-medium text-slate-600">
                    <th className="rounded-l-md px-3 py-2.5 text-center font-medium">
                      Stage
                    </th>
                    <th className="px-3 py-2.5 font-medium">Authority</th>
                    <th className="px-3 py-2.5 font-medium">Approver Name</th>
                    <th className="px-3 py-2.5 text-center font-medium">
                      Signature
                    </th>
                    <th className="px-3 py-2.5 text-center font-medium">Date</th>
                    <th className="rounded-r-md px-3 py-2.5 text-center font-medium">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-200 text-[12.5px] text-slate-800">
                  {sequentialStages.map((stage) => (
                    <tr
                      key={stage.id}
                      className={
                        stage.status === "Rejected" ? "bg-[#FEF2F2]/50" : undefined
                      }
                    >
                      <td className="px-3 py-2.5 text-center font-semibold text-slate-600">
                        {stage.order}
                      </td>
                      <td className="px-3 py-2.5 font-medium text-slate-900">
                        {stage.authority}
                      </td>
                      <td className="px-3 py-2.5">
                        <span className="font-medium text-slate-800">
                          {stage.approverName}
                        </span>
                        <span className="ml-1.5 text-[11.5px] text-slate-500">
                          ({stage.roleTitle})
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-center">
                        {stage.signatureText ? (
                          <span className="inline-block rounded border border-blue-200 bg-blue-50/50 px-2.5 py-0.5 font-serif text-[13px] font-semibold italic text-[#003EFF]">
                            {stage.signatureText}
                          </span>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-center whitespace-nowrap text-slate-700">
                        {stage.date}
                      </td>
                      <td className="px-3 py-2.5 text-center">
                        <ApprovalStatusPill status={stage.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
