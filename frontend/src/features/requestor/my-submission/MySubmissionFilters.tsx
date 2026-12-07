"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import {
  DEPARTMENT_OPTIONS,
  RELATED_PROJECT_OPTIONS,
} from "../upload-document/constants";
import {
  SUBMISSION_STATUS_OPTIONS,
  type SubmissionFilterValues,
} from "./mySubmissionData";

export interface MySubmissionFiltersProps {
  values: SubmissionFilterValues;
  onChange: (nextValues: SubmissionFilterValues) => void;
  onSearch: () => void;
}

export function MySubmissionFilters({
  values,
  onChange,
  onSearch,
}: MySubmissionFiltersProps) {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-slate-300/80 bg-white px-4 py-3.5"
    >
      <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr_auto]">
        <Input
          name="search"
          label="Search"
          placeholder="Search document name"
          value={values.search}
          onChange={(event) =>
            onChange({ ...values, search: event.target.value })
          }
          labelClassName="text-[12.5px] font-semibold text-slate-800"
          className="h-[38px] border-slate-300 text-[13px] placeholder:text-[12.5px]"
        />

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
          options={SUBMISSION_STATUS_OPTIONS}
          value={values.status}
          onChange={(event) =>
            onChange({ ...values, status: event.target.value })
          }
          labelClassName="text-[12.5px] font-semibold text-slate-800"
          className="h-[38px] border-slate-300 text-[13px]"
        />

        <Button
          type="submit"
          className="h-[38px] rounded-[6px] bg-[#004DE8] px-5 text-[13px] font-medium hover:bg-[#003EC2]"
        >
          Search
        </Button>
      </div>
    </form>
  );
}
