"use client";

import { DocumentListFilters } from "../components/DocumentListFilters";
import {
  COMPLETED_STATUS_OPTIONS,
  type CompletedFilterValues,
} from "./completedDocumentsData";

export interface CompletedDocumentsFiltersProps {
  values: CompletedFilterValues;
  canReset?: boolean;
  onChange: (nextValues: CompletedFilterValues) => void;
  onFilter: () => void;
  onReset: () => void;
}

export function CompletedDocumentsFilters({
  values,
  canReset,
  onChange,
  onFilter,
  onReset,
}: CompletedDocumentsFiltersProps) {
  return (
    <DocumentListFilters
      values={values}
      statusOptions={COMPLETED_STATUS_OPTIONS}
      canReset={canReset}
      onChange={onChange}
      onFilter={onFilter}
      onReset={onReset}
    />
  );
}
