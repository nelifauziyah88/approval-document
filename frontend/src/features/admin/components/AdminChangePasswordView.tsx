"use client";

import { ChangePasswordForm } from "@/features/requestor/components/ChangePasswordForm";
import { ADMIN_USER_NAME } from "../data/dashboardData";
import { AdminShell } from "./AdminShell";

export function AdminChangePasswordView() {
  return (
    <AdminShell activeRoute="change-password" hideSidebar>
      <div className="mx-auto max-w-[540px]">
        <div className="mb-5">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[14px] font-medium text-[#505358]">
              {ADMIN_USER_NAME}
            </p>
            <span className="inline-flex items-center rounded-full bg-[#003EFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#003EFF] ring-1 ring-[#003EFF]/25 ring-inset">
              Account Security
            </span>
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Change Password
          </h1>
          <p className="mt-1 text-[13px] text-[#505358]">
            Enter your current password and choose a new password below.
          </p>
        </div>

        <ChangePasswordForm dashboardHref="/admin" />
      </div>
    </AdminShell>
  );
}
