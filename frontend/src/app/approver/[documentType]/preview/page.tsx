import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ApproverDocumentEditorView } from "@/features/approver/document-review/ApproverDocumentEditorView";
import { OtherDocumentReviewPageView } from "@/features/approver/other-documents/OtherDocumentReviewPageView";
import { isApproverCategoryKey } from "@/features/approver/pending-approval/pendingApprovalData";
import {
  DOCUMENT_TYPE_CONFIGS,
  type DocumentTypeKey,
  isDocumentTypeKey,
} from "@/features/requestor/upload-document/constants";

export function generateStaticParams(): Array<{
  documentType: DocumentTypeKey;
}> {
  return (Object.keys(DOCUMENT_TYPE_CONFIGS) as DocumentTypeKey[]).map(
    (documentType) => ({
      documentType,
    })
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ documentType: string }>;
}): Promise<Metadata> {
  const { documentType } = await params;

  if (!isDocumentTypeKey(documentType)) {
    return {
      title: "Review Document - Approver",
    };
  }

  if (documentType === "other-documents") {
    return {
      title: "Review Document - Other Documents",
      description:
        "Review other document content and add inline review comments.",
    };
  }

  return {
    title: `Review Document - ${DOCUMENT_TYPE_CONFIGS[documentType].label}`,
    description: `Preview and review Word and PDF versions for ${DOCUMENT_TYPE_CONFIGS[documentType].label}.`,
  };
}

async function ApproverDocumentPreviewRouteContent({
  params,
}: {
  params: Promise<{ documentType: string }>;
}) {
  const { documentType } = await params;

  if (!isDocumentTypeKey(documentType)) {
    notFound();
  }

  if (documentType === "other-documents") {
    return <OtherDocumentReviewPageView />;
  }

  if (!isApproverCategoryKey(documentType)) {
    notFound();
  }

  return <ApproverDocumentEditorView documentType={documentType} />;
}

export default function ApproverDocumentPreviewPage({
  params,
}: {
  params: Promise<{ documentType: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen w-full bg-[#F7F7F7]" />}>
      <ApproverDocumentPreviewRouteContent params={params} />
    </Suspense>
  );
}
