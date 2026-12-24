import type { Metadata } from "next";
import { OtherCompletedView } from "@/features/approver/other-documents/OtherCompletedView";

export const metadata: Metadata = {
  title: "Completed Document - Other Documents",
  description:
    "View completed non-standard documents that have been fully signed and approved.",
};

export default function ApproverOtherDocumentsCompletedPage() {
  return <OtherCompletedView />;
}
