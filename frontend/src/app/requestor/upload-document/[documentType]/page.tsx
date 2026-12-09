import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  DOCUMENT_TYPE_CONFIGS,
  type DocumentTypeKey,
  isDocumentTypeKey,
} from "@/features/requestor/upload-document/constants";
import { UploadDocumentView } from "@/features/requestor/upload-document/UploadDocumentView";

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
      title: "Upload Document",
    };
  }

  return {
    title: `Upload ${DOCUMENT_TYPE_CONFIGS[documentType].label}`,
    description: `Submit a new ${DOCUMENT_TYPE_CONFIGS[documentType].label} document for approval.`,
  };
}

async function UploadDocumentRouteContent({
  params,
}: {
  params: Promise<{ documentType: string }>;
}) {
  const { documentType } = await params;

  if (!isDocumentTypeKey(documentType)) {
    notFound();
  }

  return <UploadDocumentView documentType={documentType} />;
}

export default function RequestorUploadDocumentByTypePage({
  params,
}: {
  params: Promise<{ documentType: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen w-full bg-[#F7F7F7]" />}>
      <UploadDocumentRouteContent params={params} />
    </Suspense>
  );
}
