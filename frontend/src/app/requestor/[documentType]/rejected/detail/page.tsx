import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RejectedDocumentDetailView } from "@/features/requestor/rejected-documents/RejectedDocumentDetailView";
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
      title: "Rejected Document Detail | Requestor - Approval Document",
    };
  }

  return {
    title: `Rejected Document Detail - ${DOCUMENT_TYPE_CONFIGS[documentType].label} | Approval Document`,
    description: `Review rejected ${DOCUMENT_TYPE_CONFIGS[documentType].label} document information and rejection reason.`,
  };
}

async function RejectedDocumentDetailRouteContent({
  params,
}: {
  params: Promise<{ documentType: string }>;
}) {
  const { documentType } = await params;

  if (!isDocumentTypeKey(documentType)) {
    notFound();
  }

  return <RejectedDocumentDetailView documentType={documentType} />;
}

export default function RequestorRejectedDocumentDetailPage({
  params,
}: {
  params: Promise<{ documentType: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen w-full bg-[#F7F7F7]" />}>
      <RejectedDocumentDetailRouteContent params={params} />
    </Suspense>
  );
}
