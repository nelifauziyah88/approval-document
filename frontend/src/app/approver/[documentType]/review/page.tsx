import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ApproverDocumentReviewView } from "@/features/approver/document-review/ApproverDocumentReviewView";
import { OtherDocumentApprovalDetailView } from "@/features/approver/other-documents/OtherDocumentApprovalDetailView";
import {
  DOCUMENT_TYPE_CONFIGS,
  type DocumentTypeKey,
  isDocumentTypeKey,
} from "@/features/requestor/upload-document/constants";

export function generateStaticParams(): Array<{ documentType: DocumentTypeKey }> {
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
      title: "Document Review Detail - Approver",
    };
  }

  if (documentType === "other-documents") {
    return {
      title: "Document Detail - Other Documents",
      description:
        "View document details, place digital signature, and submit or reject other documents.",
    };
  }

  return {
    title: `Document Review - ${DOCUMENT_TYPE_CONFIGS[documentType].label}`,
    description: `Review and approve ${DOCUMENT_TYPE_CONFIGS[documentType].label} document details.`,
  };
}

async function ApproverDocumentReviewRouteContent({
  params,
}: {
  params: Promise<{ documentType: string }>;
}) {
  const { documentType } = await params;

  if (!isDocumentTypeKey(documentType)) {
    notFound();
  }

  if (documentType === "other-documents") {
    return <OtherDocumentApprovalDetailView />;
  }

  return <ApproverDocumentReviewView documentType={documentType} />;
}

export default function ApproverDocumentReviewPage({
  params,
}: {
  params: Promise<{ documentType: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen w-full bg-[#F7F7F7]" />}>
      <ApproverDocumentReviewRouteContent params={params} />
    </Suspense>
  );
}
