import type { Metadata } from "next";
import { OtherRejectedView } from "@/features/approver/other-documents/OtherRejectedView";

export const metadata: Metadata = {
  title: "Rejected Document - Other Documents",
  description:
    "View rejected non-standard documents along with their rejection reasons.",
};

export default function ApproverOtherDocumentsRejectedPage() {
  return <OtherRejectedView />;
}
