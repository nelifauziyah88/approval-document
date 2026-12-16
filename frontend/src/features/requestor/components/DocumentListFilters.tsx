"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";
import { Select, type SelectOption } from "@/components/ui/Select";
import {
  DEPARTMENT_OPTIONS,
  RELATED_PROJECT_OPTIONS,
} from "../upload-document/constants";

export interface DocumentFilterValues {
  department: string;
  relatedProject: string;
  status: string;
}

export interface DocumentListFiltersProps<T extends DocumentFilterValues> {
  values: T;
  statusOptions: SelectOption[];
  canReset?: boolean;
  onChange: (nextValues: T) => void;
  onFilter: () => void;
  onReset: () => void;
}

export function DocumentListFilters<T extends DocumentFilterValues>({
  values,
  statusOptions,
  canReset = true,
  onChange,
  onFilter,
  onReset,
}: DocumentListFiltersProps<T>) {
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
          options={statusOptions}
          value={values.status}
          onChange={(event) =>
            onChange({ ...values, status: event.target.value })
          }
          labelClassName="text-[12.5px] font-semibold text-slate-800"
          className="h-[38px] border-slate-300 text-[13px]"
        />

        <div className="flex items-center gap-2">
          <Button
            type="submit"
            className="h-[38px] rounded-[6px] bg-[#003EFF] px-6 text-[13px] font-medium hover:bg-[#0033D6]"
          >
            Filter
          </Button>
          <Button
            type="button"
            variant="secondary"
            disabled={!canReset}
            onClick={onReset}
            className="h-[38px] rounded-[6px] border-slate-300 px-4 text-[13px] font-medium text-[#505358] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Reset
          </Button>
        </div>
      </div>
    </form>
  );
}
