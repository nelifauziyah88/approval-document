"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";
import { DOCUMENT_TYPE_CONFIGS } from "../upload-document/constants";
import type { SubmissionItem } from "./mySubmissionData";
import { SubmissionStatusBadge } from "./SubmissionStatusBadge";

export interface SubmissionDetailModalProps {
  item: SubmissionItem | null;
  onClose: () => void;
}

export function SubmissionDetailModal({
  item,
  onClose,
}: SubmissionDetailModalProps) {
  if (!item) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="submission-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
    >
      <div className="w-full max-w-lg rounded-lg border border-slate-200 bg-white p-5">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-3">
          <div>
            <h3
              id="submission-detail-title"
              className="text-[16px] font-bold text-slate-900"
            >
              Document Detail
            </h3>
            <p className="text-[12px] text-slate-500">
              {item.documentNumber} •{" "}
              {DOCUMENT_TYPE_CONFIGS[item.documentType].label}
            </p>
          </div>
          <SubmissionStatusBadge status={item.status} />
        </div>

        <dl className="mt-4 grid grid-cols-1 gap-3 text-[13px] sm:grid-cols-2">
          <div>
            <dt className="text-[11.5px] font-medium text-slate-500">
              Document Name
            </dt>
            <dd className="mt-0.5 font-semibold text-slate-900">
              {item.documentName}
            </dd>
          </div>
          <div>
            <dt className="text-[11.5px] font-medium text-slate-500">
              Revision
            </dt>
            <dd className="mt-0.5 text-slate-800">{item.revision}</dd>
          </div>
          <div>
            <dt className="text-[11.5px] font-medium text-slate-500">
              Submitted Date
            </dt>
            <dd className="mt-0.5 text-slate-800">{item.submittedDate}</dd>
          </div>
          <div>
            <dt className="text-[11.5px] font-medium text-slate-500">
              Current Approver
            </dt>
            <dd className="mt-0.5 text-slate-800">{item.currentApprover}</dd>
          </div>
          <div>
            <dt className="text-[11.5px] font-medium text-slate-500">
              Department
            </dt>
            <dd className="mt-0.5 text-slate-800">{item.department}</dd>
          </div>
          <div>
            <dt className="text-[11.5px] font-medium text-slate-500">
              Related Project
            </dt>
            <dd className="mt-0.5 text-slate-800">{item.relatedProject}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[11.5px] font-medium text-slate-500">
              Requestor
            </dt>
            <dd className="mt-0.5 text-slate-800">{item.requestor}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[11.5px] font-medium text-slate-500">
              Description
            </dt>
            <dd className="mt-0.5 text-slate-700">
              {item.description || "-"}
            </dd>
          </div>
        </dl>

        <div className="mt-5 flex justify-end border-t border-slate-200 pt-3">
          <Button type="button" variant="secondary" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
