import type { Metadata } from "next";
import { DocumentTypeView } from "@/features/admin/document-type/DocumentTypeView";

export const metadata: Metadata = {
  title: "Document Types",
  description: "Manage the document types used in the approval process.",
};

export default function AdminDocumentTypePage() {
  return <DocumentTypeView />;
}
