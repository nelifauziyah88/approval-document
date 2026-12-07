"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import {
  DEPARTMENT_OPTIONS,
  DOCUMENT_TYPE_CONFIGS,
  MAX_DESCRIPTION_LENGTH,
  RELATED_PROJECT_OPTIONS,
} from "../upload-document/constants";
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

export interface UpdateDraftModalProps {
  item: SubmissionItem | null;
  onClose: () => void;
  onSave: (updatedItem: SubmissionItem) => void;
}

export function UpdateDraftModal({
  item,
  onClose,
  onSave,
}: UpdateDraftModalProps) {
  const [documentName, setDocumentName] = React.useState(
    item?.documentName ?? ""
  );
  const [revision, setRevision] = React.useState(item?.revision ?? "");
  const [department, setDepartment] = React.useState(item?.department ?? "");
  const [relatedProject, setRelatedProject] = React.useState(
    item?.relatedProject ?? ""
  );
  const [description, setDescription] = React.useState(item?.description ?? "");
  const [error, setError] = React.useState<string | null>(null);

  if (!item) {
    return null;
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !documentName.trim() ||
      !revision.trim() ||
      !department ||
      !relatedProject
    ) {
      setError("Please complete all required fields.");
      return;
    }

    onSave({
      ...item,
      documentName: documentName.trim(),
      revision: revision.trim(),
      department,
      relatedProject,
      description: description.trim(),
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="update-draft-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
    >
      <div className="w-full max-w-lg rounded-lg border border-slate-200 bg-white p-5">
        <div className="border-b border-slate-200 pb-3">
          <h3
            id="update-draft-title"
            className="text-[16px] font-bold text-slate-900"
          >
            Update Draft Document
          </h3>
          <p className="text-[12px] text-slate-500">{item.documentNumber}</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5">
          {error ? (
            <div
              role="alert"
              className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
            >
              {error}
            </div>
          ) : null}

          <Input
            label="Document Name"
            required
            value={documentName}
            onChange={(event) => {
              setDocumentName(event.target.value);
              setError(null);
            }}
            labelClassName="text-slate-800"
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Input
              label="Revision"
              required
              value={revision}
              onChange={(event) => {
                setRevision(event.target.value);
                setError(null);
              }}
              labelClassName="text-slate-800"
            />

            <Select
              label="Department"
              required
              options={DEPARTMENT_OPTIONS}
              value={department}
              onChange={(event) => {
                setDepartment(event.target.value);
                setError(null);
              }}
            />
          </div>

          <Select
            label="Related Project"
            required
            options={RELATED_PROJECT_OPTIONS}
            value={relatedProject}
            onChange={(event) => {
              setRelatedProject(event.target.value);
              setError(null);
            }}
          />

          <Textarea
            label="Description (Optional)"
            maxLength={MAX_DESCRIPTION_LENGTH}
            showCount
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />

          <div className="flex justify-end gap-2 border-t border-slate-200 pt-3">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-[#004DE8] hover:bg-[#003EC2]"
            >
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
