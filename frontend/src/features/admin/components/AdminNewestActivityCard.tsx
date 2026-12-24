import type {
  AdminActivityItem,
  AdminActivityTone,
} from "../data/dashboardData";

export interface AdminNewestActivityCardProps {
  activities: AdminActivityItem[];
}

const DOT_STYLE_MAP: Record<AdminActivityTone, string> = {
  approved: "bg-[#22C585] ring-[#22C585]/20",
  pending: "bg-[#F7CC46] ring-[#F7CC46]/25",
  rejected: "bg-[#F16262] ring-[#F16262]/20",
  user: "bg-[#003EFF] ring-[#003EFF]/20",
  process: "bg-[#7C3AED] ring-[#7C3AED]/20",
};

export function AdminNewestActivityCard({
  activities,
}: AdminNewestActivityCardProps) {
  return (
    <section
      aria-label="Newest system activity"
      className="flex h-full flex-col rounded-xl border border-slate-200/85 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <h2 className="text-[16px] font-bold text-slate-900">
            Newest Activity
          </h2>
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-100 px-1.5 text-[11px] font-semibold text-[#505358]">
            {activities.length}
          </span>
        </div>
      </div>

      <ol className="relative mt-4 flex-1 space-y-2.5 before:absolute before:top-4 before:bottom-4 before:left-[15px] before:w-[1.5px] before:bg-slate-200">
        {activities.map((activity) => (
          <li
            key={activity.id}
            className="relative flex items-start justify-between gap-3 rounded-xl border border-slate-200/75 bg-slate-50/45 py-2.5 pr-3 pl-9 transition-all hover:border-blue-200 hover:bg-blue-50/30"
          >
            <span
              aria-hidden="true"
              className={`absolute top-4 left-[11px] h-2.5 w-2.5 rounded-full ring-4 ${DOT_STYLE_MAP[activity.tone]}`}
            />

            <div className="min-w-0">
              <p className="text-[13px] font-semibold leading-snug text-slate-900">
                {activity.title}
              </p>
              <p className="mt-1 truncate text-[11.5px] text-[#505358]">
                {activity.description}
              </p>
            </div>

            <span className="shrink-0 text-[11px] font-medium whitespace-nowrap text-[#505358] tabular-nums">
              {activity.time}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
