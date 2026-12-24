import {
  ADMIN_LAST_UPDATED_DATE,
  ADMIN_LAST_UPDATED_TIME,
} from "../data/dashboardData";

export interface AdminDashboardHeaderProps {
  userName: string;
}

export function AdminDashboardHeader({ userName }: AdminDashboardHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[14px] font-medium text-[#505358]">
            Welcome, {userName}
          </p>
          <span className="inline-flex items-center rounded-full bg-[#003EFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#003EFF] ring-1 ring-[#003EFF]/25 ring-inset">
            Administrator
          </span>
        </div>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
          Dashboard
        </h1>
        <p className="mt-0.5 text-[13px] text-[#505358]">
          Here is a summary of document approval system activity.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
        <div className="text-left sm:text-right">
          <p className="text-[12px] font-semibold text-slate-700">
            {ADMIN_LAST_UPDATED_DATE}
          </p>
          <p className="text-[11.5px] font-medium text-[#505358]/80 tabular-nums">
            {ADMIN_LAST_UPDATED_TIME}
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-gradient-to-br from-[#F4F8FF] to-[#E6F0FF] px-4 py-2.5 shadow-2xs">
          <svg
            aria-hidden="true"
            viewBox="0 0 116 64"
            className="h-11 w-auto shrink-0"
          >
            <path
              d="M4 58 L38 14 C41 10 47 8 53 9 L95 16 L84 58 Z"
              fill="#DBEAFE"
            />
            <rect
              x="40"
              y="8"
              width="38"
              height="46"
              rx="4"
              transform="rotate(-8 40 8)"
              fill="#BFDBFE"
            />
            <rect
              x="48"
              y="6"
              width="38"
              height="46"
              rx="4"
              fill="#FFFFFF"
              stroke="#93C5FD"
              strokeWidth="1"
            />
            <rect x="55" y="16" width="22" height="3" rx="1.5" fill="#003EFF" />
            <rect x="55" y="23" width="20" height="3" rx="1.5" fill="#60A5FA" />
            <rect x="55" y="30" width="14" height="3" rx="1.5" fill="#93C5FD" />
            <circle cx="88" cy="46" r="12" fill="#003EFF" />
            <path
              d="m83 46 3.5 3.5L93 43"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <p className="text-[12.5px] font-semibold leading-snug text-[#003EFF]">
            Monitor. Manage.
            <br />
            Control.
          </p>
        </div>
      </div>
    </div>
  );
}
