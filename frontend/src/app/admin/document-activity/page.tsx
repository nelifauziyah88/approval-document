import type { Metadata } from "next";
import { DocumentActivityView } from "@/features/admin/document-activity/DocumentActivityView";

export const metadata: Metadata = {
  title: "Document Activity",
  description:
    "Monitor the status and activity history of documents within the system.",
};

export default function AdminDocumentActivityPage() {
  return <DocumentActivityView />;
}
