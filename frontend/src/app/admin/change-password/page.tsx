import type { Metadata } from "next";
import { AdminChangePasswordView } from "@/features/admin/components/AdminChangePasswordView";

export const metadata: Metadata = {
  title: "Change Password",
  description: "Change your Admin portal password.",
};

export default function AdminChangePasswordPage() {
  return <AdminChangePasswordView />;
}
