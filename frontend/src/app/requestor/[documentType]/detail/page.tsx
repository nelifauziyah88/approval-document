import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DocumentDetailView } from "@/features/requestor/document-detail/DocumentDetailView";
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
      title: "Document Detail",
    };
  }

  return {
    title: `Document Detail - ${DOCUMENT_TYPE_CONFIGS[documentType].label}`,
    description: `View ${DOCUMENT_TYPE_CONFIGS[documentType].label} document preview, metadata, and approval progress.`,
  };
}

async function DocumentDetailRouteContent({
  params,
}: {
  params: Promise<{ documentType: string }>;
}) {
  const { documentType } = await params;

  if (!isDocumentTypeKey(documentType)) {
    notFound();
  }

  return <DocumentDetailView documentType={documentType} />;
}

export default function RequestorDocumentDetailPage({
  params,
}: {
  params: Promise<{ documentType: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen w-full bg-[#F7F7F7]" />}>
      <DocumentDetailRouteContent params={params} />
    </Suspense>
  );
}
