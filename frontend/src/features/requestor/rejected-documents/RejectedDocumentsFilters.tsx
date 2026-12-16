"use client";

import { DocumentListFilters } from "../components/DocumentListFilters";
import {
  REJECTED_STATUS_OPTIONS,
  type RejectedFilterValues,
} from "./rejectedDocumentsData";

export interface RejectedDocumentsFiltersProps {
  values: RejectedFilterValues;
  canReset?: boolean;
  onChange: (nextValues: RejectedFilterValues) => void;
  onFilter: () => void;
  onReset: () => void;
}

export function RejectedDocumentsFilters({
  values,
  canReset,
  onChange,
  onFilter,
  onReset,
}: RejectedDocumentsFiltersProps) {
  return (
    <DocumentListFilters
      values={values}
      statusOptions={REJECTED_STATUS_OPTIONS}
      canReset={canReset}
      onChange={onChange}
      onFilter={onFilter}
      onReset={onReset}
    />
  );
}
