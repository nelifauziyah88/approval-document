import * as React from "react";
import { Card } from "@/components/ui/Card";
import type { SubmissionItem } from "../my-submission/mySubmissionData";
import { DOCUMENT_TYPE_CONFIGS } from "../upload-document/constants";

export interface DocumentInfoCardProps {
  submission: SubmissionItem;
  columns?: 1 | 3;
}

export function DocumentInfoCard({
  submission,
  columns = 1,
}: DocumentInfoCardProps) {
  const rows = [
    {
      label: "Document Type",
      value: DOCUMENT_TYPE_CONFIGS[submission.documentType].label,
    },
    {
      label: "Document Number",
      value: submission.documentNumber,
    },
    {
      label: "Document Name",
      value: submission.documentName,
    },
    {
      label: "Uploaded Date",
      value: submission.submittedDate,
    },
    {
      label: "Uploaded By",
      value: submission.requestor,
    },
    {
      label: "Revision",
      value: submission.revision,
    },
    {
      label: "Department",
      value: submission.department,
    },
    {
      label: "Related Project",
      value: submission.relatedProject,
    },
    {
      label: "Description",
      value: submission.description || "-",
    },
  ];

  const renderRow = (row: { label: string; value: string }) => (
    <div
      key={row.label}
      className={
        columns === 3
          ? "grid grid-cols-[120px_1fr] items-start gap-2"
          : "grid grid-cols-[125px_1fr] items-start gap-2 sm:grid-cols-[135px_1fr]"
      }
    >
      <dt className="font-semibold text-slate-800">{row.label}</dt>
      <dd className="flex items-start gap-2 text-[#505358]">
        <span aria-hidden="true" className="text-[#505358]/60">
          |
        </span>
        <span className="min-w-0 break-words">{row.value}</span>
      </dd>
    </div>
  );

  return (
    <Card
      title="Document Detail"
      icon={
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
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <circle cx="11.5" cy="14.5" r="2.5" />
          <path d="M13.3 16.3 15 18" />
        </svg>
      }
      className="p-4 sm:p-5"
    >
      {columns === 3 ? (
        <div className="grid grid-cols-1 gap-x-8 gap-y-2 text-[13px] md:grid-cols-3">
          {[rows.slice(0, 3), rows.slice(3, 6), rows.slice(6, 9)].map(
            (group, groupIndex) => (
              <dl key={groupIndex} className="space-y-1.5">
                {group.map(renderRow)}
              </dl>
            )
          )}
        </div>
      ) : (
        <dl className="space-y-3 text-[13px]">{rows.map(renderRow)}</dl>
      )}
    </Card>
  );
}
