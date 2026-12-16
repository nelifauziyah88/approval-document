"use client";

import { DocumentListFilters } from "@/features/requestor/components/DocumentListFilters";
import {
  type ApproverStageKey,
  getStatusOptionsForStage,
  type PendingApprovalFilterValues,
} from "./pendingApprovalData";

export interface PendingApprovalFiltersProps {
  stage: ApproverStageKey;
  values: PendingApprovalFilterValues;
  canReset?: boolean;
  onChange: (nextValues: PendingApprovalFilterValues) => void;
  onFilter: () => void;
  onReset: () => void;
}

export function PendingApprovalFilters({
  stage,
  values,
  canReset,
  onChange,
  onFilter,
  onReset,
}: PendingApprovalFiltersProps) {
  return (
    <DocumentListFilters
      values={values}
      statusOptions={getStatusOptionsForStage(stage)}
      canReset={canReset}
      onChange={onChange}
      onFilter={onFilter}
      onReset={onReset}
    />
  );
}
