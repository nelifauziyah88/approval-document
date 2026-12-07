import type { Metadata } from "next";
import { ChangePasswordView } from "@/features/requestor/components/ChangePasswordView";

export const metadata: Metadata = {
  title: "Change Password",
  description: "Change your Approval Document portal password.",
};

export default function RequestorChangePasswordPage() {
  return <ChangePasswordView />;
}
