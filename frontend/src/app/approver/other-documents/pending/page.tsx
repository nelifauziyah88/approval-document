import type { Metadata } from "next";
import { OtherPendingView } from "@/features/approver/other-documents/OtherPendingView";

export const metadata: Metadata = {
  title: "Pending Document - Other Documents",
  description:
    "Review pending non-standard documents awaiting direct approver sign-off.",
};

export default function ApproverOtherDocumentsPendingPage() {
  return <OtherPendingView />;
}
