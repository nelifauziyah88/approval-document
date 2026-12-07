import type { Metadata } from "next";
import { UploadDocumentView } from "@/features/requestor/upload-document/UploadDocumentView";

export const metadata: Metadata = {
  title: "Upload Document | Requestor - Approval Document",
  description: "Submit a new document for approval.",
};

export default function RequestorUploadDocumentPage() {
  return <UploadDocumentView documentType="guideline" lockDocumentType={false} />;
}
