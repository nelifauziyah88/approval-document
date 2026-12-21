import type { Metadata } from "next";
import { ApproverDigitalSignatureView } from "@/features/approver/components/ApproverDigitalSignatureView";

export const metadata: Metadata = {
  title: "Digital Signature",
  description: "Manage your digital signature for approving documents.",
};

export default function ApproverDigitalSignaturePage() {
  return <ApproverDigitalSignatureView />;
}
