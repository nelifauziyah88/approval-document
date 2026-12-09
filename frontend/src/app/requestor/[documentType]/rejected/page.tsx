import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RejectedDocumentsView } from "@/features/requestor/rejected-documents/RejectedDocumentsView";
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
      title: "Rejected Document | Requestor - Approval Document",
    };
  }

  return {
    title: `Rejected Document - ${DOCUMENT_TYPE_CONFIGS[documentType].label} | Approval Document`,
    description: `View rejected ${DOCUMENT_TYPE_CONFIGS[documentType].label} documents and rejection details.`,
  };
}

async function RejectedDocumentsRouteContent({
  params,
}: {
  params: Promise<{ documentType: string }>;
}) {
  const { documentType } = await params;

  if (!isDocumentTypeKey(documentType)) {
    notFound();
  }

  return <RejectedDocumentsView documentType={documentType} />;
}

export default function RequestorRejectedDocumentsPage({
  params,
}: {
  params: Promise<{ documentType: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen w-full bg-[#F7F7F7]" />}>
      <RejectedDocumentsRouteContent params={params} />
    </Suspense>
  );
}
