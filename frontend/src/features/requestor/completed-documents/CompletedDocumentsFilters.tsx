"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import {
  DEPARTMENT_OPTIONS,
  RELATED_PROJECT_OPTIONS,
} from "../upload-document/constants";
import {
  COMPLETED_STATUS_OPTIONS,
  type CompletedFilterValues,
} from "./completedDocumentsData";

export interface CompletedDocumentsFiltersProps {
  values: CompletedFilterValues;
  onChange: (nextValues: CompletedFilterValues) => void;
  onFilter: () => void;
}

export function CompletedDocumentsFilters({
  values,
  onChange,
  onFilter,
}: CompletedDocumentsFiltersProps) {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onFilter();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-slate-300/80 bg-white px-4 py-3.5"
    >
      <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
        <Select
          name="department"
          label="Department"
          placeholder="ALL"
          options={DEPARTMENT_OPTIONS}
          value={values.department}
          onChange={(event) =>
            onChange({ ...values, department: event.target.value })
          }
          labelClassName="text-[12.5px] font-semibold text-slate-800"
          className="h-[38px] border-slate-300 text-[13px]"
        />

        <Select
          name="relatedProject"
          label="Related Project"
          placeholder="ALL"
          options={RELATED_PROJECT_OPTIONS}
          value={values.relatedProject}
          onChange={(event) =>
            onChange({ ...values, relatedProject: event.target.value })
          }
          labelClassName="text-[12.5px] font-semibold text-slate-800"
          className="h-[38px] border-slate-300 text-[13px]"
        />

        <Select
          name="status"
          label="All Status"
          placeholder="ALL"
          options={COMPLETED_STATUS_OPTIONS}
          value={values.status}
          onChange={(event) =>
            onChange({ ...values, status: event.target.value })
          }
          labelClassName="text-[12.5px] font-semibold text-slate-800"
          className="h-[38px] border-slate-300 text-[13px]"
        />

        <Button
          type="submit"
          className="h-[38px] rounded-[6px] bg-[#003EFF] px-6 text-[13px] font-medium hover:bg-[#0033D6]"
        >
          Filter
        </Button>
      </div>
    </form>
  );
}
