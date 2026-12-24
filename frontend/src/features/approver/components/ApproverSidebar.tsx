"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";
import type { ApproverSidebarCategory } from "../data/dashboardData";
import {
  isApproverCategoryKey,
  isApproverStageKey,
} from "../pending-approval/pendingApprovalData";

export interface ApproverSidebarProps {
  categories: ApproverSidebarCategory[];
  isDesktopOpen: boolean;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  onExpandDesktop?: () => void;
  activeRoute?: string;
}

function CategoryGlyph({ icon }: { icon: ApproverSidebarCategory["icon"] }) {
  switch (icon) {
    case "sop":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 shrink-0"
        >
          <rect x="8" y="2" width="8" height="4" rx="1" />
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
          <path d="m9 14 2 2 4-4" />
        </svg>
      );
    case "guideline":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 shrink-0"
        >
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      );
    case "brd":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 shrink-0"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M9 17v-3" />
          <path d="M12 17v-5" />
          <path d="M15 17v-2" />
        </svg>
      );
    case "srs":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 shrink-0"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="m10 13-2 2 2 2" />
          <path d="m14 13 2 2-2 2" />
        </svg>
      );
    default:
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 shrink-0"
        >
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
        </svg>
      );
  }
}

function SubmenuGlyph({ itemId }: { itemId: string }) {
  switch (itemId) {
    case "completed":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-3.5 w-3.5 shrink-0"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "rejected":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-3.5 w-3.5 shrink-0"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="m15 9-6 6" />
          <path d="m9 9 6 6" />
        </svg>
      );
    default:
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-3.5 w-3.5 shrink-0"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
  }
}

function resolveApproverActiveKey(
  pathname: string | null,
  fallbackRoute: string
): string {
  if (!pathname) {
    return fallbackRoute;
  }

  if (pathname === "/approver") {
    return "dashboard";
  }

  if (pathname === "/approver/other-documents/pending") {
    return "other-documents:pending";
  }

  if (pathname === "/approver/other-documents/completed") {
    return "other-documents:completed";
  }

  if (pathname === "/approver/other-documents/rejected") {
    return "other-documents:rejected";
  }

  const stageMatch = pathname.match(/^\/approver\/([^/]+)\/([^/]+)/);
  if (
    stageMatch?.[1] &&
    stageMatch?.[2] &&
    isApproverCategoryKey(stageMatch[1]) &&
    isApproverStageKey(stageMatch[2])
  ) {
    return `${stageMatch[1]}:${stageMatch[2]}`;
  }

  return fallbackRoute;
}

export function ApproverSidebar({
  categories,
  isDesktopOpen,
  isMobileOpen,
  onCloseMobile,
  onExpandDesktop,
  activeRoute = "dashboard",
}: ApproverSidebarProps) {
  const pathname = usePathname();
  const [expandedIds, setExpandedIds] = React.useState<Record<string, boolean>>(
    () =>
      Object.fromEntries(categories.map((category) => [category.id, true]))
  );
  const [placeholderSelection, setPlaceholderSelection] = React.useState<{
    path: string | null;
    key: string;
  } | null>(null);

  const routeActiveKey = resolveApproverActiveKey(pathname, activeRoute);
  const activeItemKey =
    placeholderSelection && placeholderSelection.path === pathname
      ? placeholderSelection.key
      : routeActiveKey;

  const toggleCategory = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleCollapsedCategoryClick = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: true,
    }));
    onExpandDesktop?.();
  };

  const renderSidebarContent = (isCollapsed: boolean) => (
    <div
      className={`flex h-full flex-col border-r border-slate-200/90 bg-white py-4 text-[#505358] ${
        isCollapsed ? "w-[68px] items-center px-2" : "w-[240px] pr-3 pl-[14px]"
      }`}
    >
      <div className={isCollapsed ? "mb-3 w-full" : "mb-3"}>
        <Link
          href="/approver"
          title="Dashboard"
          aria-label="Dashboard"
          onClick={() => {
            setPlaceholderSelection(null);
            onCloseMobile();
          }}
          className={`flex items-center rounded-lg text-[13px] font-medium transition-colors ${
            isCollapsed
              ? "mx-auto h-10 w-10 justify-center"
              : "w-full gap-2.5 px-3 py-2.5 text-left"
          } ${
            activeItemKey === "dashboard"
              ? "bg-[#003EFF] text-white"
              : "text-[#505358] hover:bg-slate-100 hover:text-[#505358]"
          }`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 shrink-0"
          >
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
          </svg>
          {!isCollapsed ? <span>Dashboard</span> : null}
        </Link>
      </div>

      {!isCollapsed ? (
        <p className="mb-1.5 px-3 text-[10px] font-semibold tracking-wider text-[#505358]/70 uppercase">
          Document Queue
        </p>
      ) : null}

      <nav
        aria-label="Approver document categories"
        className={`flex-1 overflow-y-auto ${
          isCollapsed ? "w-full space-y-2" : "space-y-1 pr-0.5"
        }`}
      >
        {categories.map((category) => {
          const isExpanded = Boolean(expandedIds[category.id]);
          const isCategoryActive = activeItemKey.startsWith(
            `${category.id}:`
          );

          if (isCollapsed) {
            return (
              <div key={category.id} className="flex justify-center">
                <button
                  type="button"
                  title={category.label}
                  aria-label={category.label}
                  onClick={() => handleCollapsedCategoryClick(category.id)}
                  className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg transition-colors ${
                    isCategoryActive
                      ? "bg-[#F1F5F9] text-[#003EFF]"
                      : "text-[#505358] hover:bg-slate-100 hover:text-[#505358]"
                  }`}
                >
                  <CategoryGlyph icon={category.icon} />
                </button>
              </div>
            );
          }

          return (
            <div key={category.id} className="rounded-lg">
              <button
                type="button"
                onClick={() => toggleCategory(category.id)}
                aria-expanded={isExpanded}
                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-[#505358] transition-colors ${
                  isCategoryActive ? "bg-[#F1F5F9]" : "hover:bg-slate-100"
                }`}
              >
                <span className="flex items-start gap-2.5">
                  <span
                    className={`mt-0.5 ${
                      isCategoryActive ? "text-[#003EFF]" : "text-[#505358]"
                    }`}
                  >
                    <CategoryGlyph icon={category.icon} />
                  </span>
                  <span className="text-[12.5px] font-medium leading-snug">
                    {category.label}
                  </span>
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`h-3.5 w-3.5 shrink-0 text-[#505358] transition-transform duration-150 ${
                    isExpanded ? "" : "-rotate-90"
                  }`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {isExpanded ? (
                <ul className="mt-1 mb-1.5 ml-5 space-y-0.5 border-l border-slate-200 pl-3">
                  {category.items.map((item) => {
                    const itemKey = `${category.id}:${item.id}`;
                    const isSelected = activeItemKey === itemKey;
                    const itemClassName = `flex w-full cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-[12px] transition-colors ${
                      isSelected
                        ? "bg-[#003EFF] font-semibold text-white"
                        : "font-normal text-[#505358] hover:bg-slate-100 hover:text-[#505358]"
                    }`;

                    if (
                      isApproverCategoryKey(category.id) &&
                      isApproverStageKey(item.id)
                    ) {
                      return (
                        <li key={item.id}>
                          <Link
                            href={`/approver/${category.id}/${item.id}`}
                            onClick={() => {
                              setPlaceholderSelection(null);
                              onCloseMobile();
                            }}
                            className={itemClassName}
                          >
                            <span
                              className={
                                isSelected ? "text-white" : "text-[#505358]/70"
                              }
                            >
                              <SubmenuGlyph itemId={item.id} />
                            </span>
                            <span className="leading-snug">{item.label}</span>
                          </Link>
                        </li>
                      );
                    }

                    if (
                      category.id === "other-documents" &&
                      (item.id === "pending" ||
                        item.id === "completed" ||
                        item.id === "rejected")
                    ) {
                      return (
                        <li key={item.id}>
                          <Link
                            href={`/approver/other-documents/${item.id}`}
                            onClick={() => {
                              setPlaceholderSelection(null);
                              onCloseMobile();
                            }}
                            className={itemClassName}
                          >
                            <span
                              className={
                                isSelected ? "text-white" : "text-[#505358]/70"
                              }
                            >
                              <SubmenuGlyph itemId={item.id} />
                            </span>
                            <span className="leading-snug">{item.label}</span>
                          </Link>
                        </li>
                      );
                    }

                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setPlaceholderSelection({
                              path: pathname,
                              key: itemKey,
                            });
                            onCloseMobile();
                          }}
                          className={itemClassName}
                        >
                          <span
                            className={
                              isSelected ? "text-white" : "text-[#505358]/70"
                            }
                          >
                            <SubmenuGlyph itemId={item.id} />
                          </span>
                          <span className="leading-snug">{item.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      <aside
        aria-label="Approver sidebar"
        className={`hidden shrink-0 transition-all duration-200 lg:block ${
          isDesktopOpen ? "w-[240px]" : "w-[68px]"
        }`}
      >
        {renderSidebarContent(!isDesktopOpen)}
      </aside>

      {isMobileOpen ? (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            aria-hidden="true"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px] transition-opacity"
          />
          <aside
            aria-label="Mobile approver sidebar"
            className="relative z-50 h-full overflow-y-auto shadow-2xl"
          >
            {renderSidebarContent(false)}
          </aside>
        </div>
      ) : null}
    </>
  );
}
