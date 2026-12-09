"use client";

import * as React from "react";
import { REQUESTOR_USER_NAME } from "../data/dashboardData";
import { ChangePasswordForm } from "./ChangePasswordForm";
import { RequestorShell } from "./RequestorShell";

export function ChangePasswordView() {
  return (
    <RequestorShell activeRoute="change-password">
      <div className="mx-auto max-w-[540px]">
        <div className="mb-5">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[14px] font-medium text-slate-500">
              {REQUESTOR_USER_NAME}
            </p>
            <span className="inline-flex items-center rounded-full bg-[#003EFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#003EFF] ring-1 ring-[#003EFF]/25 ring-inset">
              Account Security
            </span>
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Change Password
          </h1>
          <p className="mt-1 text-[13px] text-slate-500">
            Update your portal password in three quick steps.
          </p>
        </div>

        <ChangePasswordForm />
      </div>
    </RequestorShell>
  );
}
