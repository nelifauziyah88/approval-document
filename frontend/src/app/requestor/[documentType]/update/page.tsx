import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { UpdateDocumentView } from "@/features/requestor/update-document/UpdateDocumentView";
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
      title: "Update Document",
    };
  }

  return {
    title: `Update ${DOCUMENT_TYPE_CONFIGS[documentType].label}`,
    description: `Update draft ${DOCUMENT_TYPE_CONFIGS[documentType].label} document details and files.`,
  };
}

async function UpdateDocumentRouteContent({
  params,
}: {
  params: Promise<{ documentType: string }>;
}) {
  const { documentType } = await params;

  if (!isDocumentTypeKey(documentType)) {
    notFound();
  }

  return <UpdateDocumentView documentType={documentType} />;
}

export default function RequestorUpdateDocumentPage({
  params,
}: {
  params: Promise<{ documentType: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen w-full bg-[#F6F8FC]" />}>
      <UpdateDocumentRouteContent params={params} />
    </Suspense>
  );
}
