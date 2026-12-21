import type { Metadata } from "next";
import { ApproverChangePasswordView } from "@/features/approver/components/ApproverChangePasswordView";

export const metadata: Metadata = {
  title: "Change Password",
  description: "Change your Approver portal password.",
};

export default function ApproverChangePasswordPage() {
  return <ApproverChangePasswordView />;
}
