import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  APPROVER_CATEGORY_KEYS,
  APPROVER_STAGE_CONFIGS,
  APPROVER_STAGE_KEYS,
  type ApproverCategoryKey,
  type ApproverStageKey,
  isApproverCategoryKey,
  isApproverStageKey,
} from "@/features/approver/pending-approval/pendingApprovalData";
import { PendingApprovalView } from "@/features/approver/pending-approval/PendingApprovalView";
import { DOCUMENT_TYPE_CONFIGS } from "@/features/requestor/upload-document/constants";

export function generateStaticParams(): Array<{
  documentType: ApproverCategoryKey;
  stage: ApproverStageKey;
}> {
  return APPROVER_CATEGORY_KEYS.flatMap((documentType) =>
    APPROVER_STAGE_KEYS.map((stage) => ({
      documentType,
      stage,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ documentType: string; stage: string }>;
}): Promise<Metadata> {
  const { documentType, stage } = await params;

  if (!isApproverCategoryKey(documentType) || !isApproverStageKey(stage)) {
    return {
      title: "Pending Approval | Approver - Approval Document",
    };
  }

  return {
    title: `${APPROVER_STAGE_CONFIGS[stage].label} - ${DOCUMENT_TYPE_CONFIGS[documentType].label} | Approval Document`,
    description: APPROVER_STAGE_CONFIGS[stage].description,
  };
}

async function PendingApprovalRouteContent({
  params,
}: {
  params: Promise<{ documentType: string; stage: string }>;
}) {
  const { documentType, stage } = await params;

  if (!isApproverCategoryKey(documentType) || !isApproverStageKey(stage)) {
    notFound();
  }

  return <PendingApprovalView documentType={documentType} stage={stage} />;
}

export default function ApproverPendingStagePage({
  params,
}: {
  params: Promise<{ documentType: string; stage: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen w-full bg-[#F7F7F7]" />}>
      <PendingApprovalRouteContent params={params} />
    </Suspense>
  );
}
