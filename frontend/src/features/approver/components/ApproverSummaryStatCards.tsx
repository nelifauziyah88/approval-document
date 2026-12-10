import type { ApproverSummaryStatItem } from "../data/dashboardData";
import { ApproverStatusBadge } from "./ApproverStatusBadge";

export interface ApproverSummaryStatCardsProps {
  stats: ApproverSummaryStatItem[];
}

export function ApproverSummaryStatCards({
  stats,
}: ApproverSummaryStatCardsProps) {
  return (
    <section
      aria-label="Approver summary statistics"
      className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5"
    >
      {stats.map((item) => (
        <article
          key={item.id}
          className="rounded-xl border border-slate-200/85 bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-[12.5px] font-medium text-[#505358]">
                {item.label}
              </p>
              <p className="mt-2 text-[28px] font-bold tracking-tight leading-none text-slate-900 tabular-nums">
                {item.count}
              </p>
              <p className="mt-2 text-[11px] font-medium text-[#505358]/80">
                {item.caption}
              </p>
            </div>
            <ApproverStatusBadge status={item.status} size="md" />
          </div>
        </article>
      ))}
    </section>
  );
}
