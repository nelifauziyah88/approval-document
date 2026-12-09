import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { MySubmissionView } from "@/features/requestor/my-submission/MySubmissionView";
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
      title: "My Submission",
    };
  }

  return {
    title: `My Submission - ${DOCUMENT_TYPE_CONFIGS[documentType].label}`,
    description: `View and track submitted ${DOCUMENT_TYPE_CONFIGS[documentType].label} documents.`,
  };
}

async function MySubmissionRouteContent({
  params,
}: {
  params: Promise<{ documentType: string }>;
}) {
  const { documentType } = await params;

  if (!isDocumentTypeKey(documentType)) {
    notFound();
  }

  return <MySubmissionView documentType={documentType} />;
}

export default function RequestorMySubmissionPage({
  params,
}: {
  params: Promise<{ documentType: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen w-full bg-[#F7F7F7]" />}>
      <MySubmissionRouteContent params={params} />
    </Suspense>
  );
}
