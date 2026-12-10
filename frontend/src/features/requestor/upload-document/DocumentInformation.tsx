"use client";

import * as React from "react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import {
  DEPARTMENT_OPTIONS,
  DOCUMENT_TYPE_CONFIGS,
  DOCUMENT_TYPE_OPTIONS,
  MAX_DESCRIPTION_LENGTH,
  RELATED_PROJECT_OPTIONS,
  type UploadDocumentErrors,
  type UploadDocumentFormValues,
} from "./constants";

export interface DocumentInformationProps {
  values: UploadDocumentFormValues;
  errors: UploadDocumentErrors;
  lockDocumentType?: boolean;
  onFieldChange: <K extends keyof UploadDocumentFormValues>(
    field: K,
    value: UploadDocumentFormValues[K]
  ) => void;
}

export function DocumentInformation({
  values,
  errors,
  lockDocumentType = false,
  onFieldChange,
}: DocumentInformationProps) {
  const typeConfig = DOCUMENT_TYPE_CONFIGS[values.documentType];

  return (
    <Card
      title="Document Information"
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
          <path d="M9 17v-3" />
          <path d="M12 17v-5" />
          <path d="M15 17v-2" />
        </svg>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select
          name="documentType"
          label="Document Type"
          required
          disabled={lockDocumentType}
          options={DOCUMENT_TYPE_OPTIONS}
          value={values.documentType}
          onChange={(event) =>
            onFieldChange(
              "documentType",
              event.target.value as UploadDocumentFormValues["documentType"]
            )
          }
          labelClassName="font-semibold text-[#505358]"
          error={errors.documentType}
        />

        <Input
          name="documentNumber"
          label="Document Number"
          required
          readOnly
          value={values.documentNumber}
          labelClassName="font-semibold text-[#505358]"
          error={errors.documentNumber}
        />

        <Input
          name="documentName"
          label="Document Name"
          required
          placeholder={typeConfig.namePlaceholder}
          value={values.documentName}
          onChange={(event) =>
            onFieldChange("documentName", event.target.value)
          }
          labelClassName="font-semibold text-[#505358]"
          error={errors.documentName}
        />

        <Input
          name="date"
          type="date"
          label="Date"
          required
          value={values.date}
          onChange={(event) => onFieldChange("date", event.target.value)}
          labelClassName="font-semibold text-[#505358]"
          error={errors.date}
        />

        <Input
          name="revision"
          label="Revision"
          required
          placeholder="Rev0"
          value={values.revision}
          onChange={(event) => onFieldChange("revision", event.target.value)}
          labelClassName="font-semibold text-[#505358]"
          error={errors.revision}
        />

        <Select
          name="department"
          label="Department"
          required
          placeholder="Select department"
          options={DEPARTMENT_OPTIONS}
          value={values.department}
          onChange={(event) => onFieldChange("department", event.target.value)}
          labelClassName="font-semibold text-[#505358]"
          error={errors.department}
        />

        <Select
          name="relatedProject"
          label="Related Project"
          required
          placeholder="Select related project"
          options={RELATED_PROJECT_OPTIONS}
          value={values.relatedProject}
          onChange={(event) =>
            onFieldChange("relatedProject", event.target.value)
          }
          labelClassName="font-semibold text-[#505358]"
          error={errors.relatedProject}
        />

        <div className="sm:col-span-2">
          <Textarea
            name="description"
            label="Description (Optional)"
            placeholder={typeConfig.descriptionPlaceholder}
            maxLength={MAX_DESCRIPTION_LENGTH}
            showCount
            value={values.description}
            onChange={(event) =>
              onFieldChange("description", event.target.value)
            }
            labelClassName="font-semibold text-[#505358]"
          />
        </div>
      </div>
    </Card>
  );
}
