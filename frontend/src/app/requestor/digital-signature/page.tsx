import type { Metadata } from "next";
import { DigitalSignatureView } from "@/features/requestor/components/DigitalSignatureView";

export const metadata: Metadata = {
  title: "Digital Signature",
  description: "Manage your digital signature for Approval Document requests.",
};

export default function RequestorDigitalSignaturePage() {
  return <DigitalSignatureView />;
}
