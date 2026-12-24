import type { Metadata } from "next";
import { ApprovalFlowView } from "@/features/admin/approval-flow/ApprovalFlowView";

export const metadata: Metadata = {
  title: "Manage Approval Flow",
  description:
    "Configure the workflow and sequence of approvers for each document type.",
};

export default function AdminApprovalFlowPage() {
  return <ApprovalFlowView />;
}
