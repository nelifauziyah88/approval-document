import type { Metadata } from "next";
import { RequestorDashboard } from "@/features/requestor/components/RequestorDashboard";

export const metadata: Metadata = {
  title: "Dashboard | Requestor - Approval Document",
  description:
    "Requestor dashboard overview for submitted documents and approval statuses.",
};

export default function RequestorPage() {
  return <RequestorDashboard />;
}
