import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CompletedDocumentsView } from "@/features/requestor/completed-documents/CompletedDocumentsView";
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
      title: "Completed Document | Requestor - Approval Document",
    };
  }

  return {
    title: `Completed Document - ${DOCUMENT_TYPE_CONFIGS[documentType].label} | Approval Document`,
    description: `View and download completed ${DOCUMENT_TYPE_CONFIGS[documentType].label} documents.`,
  };
}

async function CompletedDocumentsRouteContent({
  params,
}: {
  params: Promise<{ documentType: string }>;
}) {
  const { documentType } = await params;

  if (!isDocumentTypeKey(documentType)) {
    notFound();
  }

  return <CompletedDocumentsView documentType={documentType} />;
}

export default function RequestorCompletedDocumentsPage({
  params,
}: {
  params: Promise<{ documentType: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen w-full bg-[#F7F7F7]" />}>
      <CompletedDocumentsRouteContent params={params} />
    </Suspense>
  );
}
