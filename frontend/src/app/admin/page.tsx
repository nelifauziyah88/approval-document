import type { Metadata } from "next";
import { AdminDashboard } from "@/features/admin/components/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description:
    "Admin dashboard overview for document approval trends, status distribution, newest documents, and recent activity.",
};

export default function AdminPage() {
  return <AdminDashboard />;
}
