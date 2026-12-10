import type { Metadata } from "next";
import { ApproverDashboard } from "@/features/approver/components/ApproverDashboard";

export const metadata: Metadata = {
  title: "Approver Dashboard",
  description:
    "Approver dashboard overview for assigned documents, pending reviews, and approval status distribution.",
};

export default function ApproverPage() {
  return <ApproverDashboard />;
}
