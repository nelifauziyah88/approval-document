"use client";

import { APPROVER_USER_NAME } from "../data/dashboardData";
import { ApproverShell } from "./ApproverShell";
import { DigitalSignatureForm } from "./DigitalSignatureForm";

export function ApproverDigitalSignatureView() {
  return (
    <ApproverShell activeRoute="digital-signature" hideSidebar>
      <div className="mb-5">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[14px] font-medium text-[#505358]">
            {APPROVER_USER_NAME}
          </p>
          <span className="inline-flex items-center rounded-full bg-[#003EFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#003EFF] ring-1 ring-[#003EFF]/25 ring-inset">
            E-Signature
          </span>
        </div>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
          Digital Signature
        </h1>
        <p className="mt-1 text-[13px] text-[#505358]">
          Draw or upload your digital signature to use when approving documents.
        </p>
      </div>

      <DigitalSignatureForm dashboardHref="/approver" />
    </ApproverShell>
  );
}
