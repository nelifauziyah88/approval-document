"use client";

import { DocumentListFilters } from "../components/DocumentListFilters";
import {
  SUBMISSION_STATUS_OPTIONS,
  type SubmissionFilterValues,
} from "./mySubmissionData";

export interface MySubmissionFiltersProps {
  values: SubmissionFilterValues;
  canReset?: boolean;
  onChange: (nextValues: SubmissionFilterValues) => void;
  onFilter: () => void;
  onReset: () => void;
}

export function MySubmissionFilters({
  values,
  canReset,
  onChange,
  onFilter,
  onReset,
}: MySubmissionFiltersProps) {
  return (
    <DocumentListFilters
      values={values}
      statusOptions={SUBMISSION_STATUS_OPTIONS}
      canReset={canReset}
      onChange={onChange}
      onFilter={onFilter}
      onReset={onReset}
    />
  );
}
