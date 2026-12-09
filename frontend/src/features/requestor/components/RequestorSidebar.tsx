"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";
import type { SidebarCategory } from "../data/dashboardData";

export interface RequestorSidebarProps {
  categories: SidebarCategory[];
  isDesktopOpen: boolean;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  onExpandDesktop?: () => void;
  activeRoute?: string;
}

function CategoryGlyph({ icon }: { icon: SidebarCategory["icon"] }) {
  switch (icon) {
    case "sop":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 shrink-0"
        >
          <rect x="8" y="2" width="8" height="4" rx="1" />
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
          <path d="m9 11 1.5 1.5L13 10" />
          <path d="M9 16h6" />
        </svg>
      );
    case "guideline":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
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
          strokeWidth={1.7}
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
          strokeWidth={1.7}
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
    case "other":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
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
    case "upload":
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
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
      );
    case "my-submission":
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
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M8 13h8" />
          <path d="M8 17h6" />
        </svg>
      );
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
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-current"
        />
      );
  }
}

function resolveActiveKeyFromPathname(
  pathname: string | null,
  fallbackRoute: string
): string {
  if (!pathname) {
    return fallbackRoute;
  }

  if (pathname === "/requestor") {
    return "dashboard";
  }

  const uploadMatch = pathname.match(/^\/requestor\/upload-document\/([^/]+)/);
  if (uploadMatch?.[1]) {
    return `${uploadMatch[1]}:upload`;
  }

  const categorySubMatch = pathname.match(
    /^\/requestor\/([^/]+)\/(my-submission|update|detail|completed|rejected)/
  );
  if (categorySubMatch?.[1]) {
    if (categorySubMatch[2] === "completed") {
      return `${categorySubMatch[1]}:completed`;
    }
    if (categorySubMatch[2] === "rejected") {
      return `${categorySubMatch[1]}:rejected`;
    }
    return `${categorySubMatch[1]}:my-submission`;
  }

  return fallbackRoute;
}

export function RequestorSidebar({
  categories,
  isDesktopOpen,
  isMobileOpen,
  onCloseMobile,
  onExpandDesktop,
  activeRoute = "dashboard",
}: RequestorSidebarProps) {
  const pathname = usePathname();
  const [expandedIds, setExpandedIds] = React.useState<Record<string, boolean>>(
    () =>
      Object.fromEntries(categories.map((category) => [category.id, true]))
  );
  const [placeholderSelection, setPlaceholderSelection] = React.useState<{
    path: string | null;
    key: string;
  } | null>(null);

  const routeActiveKey = resolveActiveKeyFromPathname(pathname, activeRoute);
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
      className={`flex h-full flex-col border-r border-slate-200/90 bg-white py-4 text-slate-700 ${
        isCollapsed ? "w-[68px] items-center px-2" : "w-[240px] pr-3 pl-[14px]"
      }`}
    >
      <div className={isCollapsed ? "mb-3 w-full" : "mb-3"}>
        <Link
          href="/requestor"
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
              : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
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
        <p className="mb-1.5 px-3 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
          Document Types
        </p>
      ) : null}

      <nav
        aria-label="Document categories"
        className={`flex-1 overflow-y-auto ${
          isCollapsed ? "w-full space-y-2" : "space-y-1 pr-0.5"
        }`}
      >
        {categories.map((category) => {
          const isExpanded = Boolean(expandedIds[category.id]);
          const isCategoryActive = activeItemKey.startsWith(`${category.id}:`);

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
                      ? "bg-[#003EFF]/10 text-[#003EFF]"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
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
                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-left transition-colors ${
                  isCategoryActive
                    ? "bg-[#003EFF]/10 text-[#003EFF]"
                    : "text-slate-800 hover:bg-slate-100"
                }`}
              >
                <span className="flex items-start gap-2.5">
                  <span
                    className={`mt-0.5 ${
                      isCategoryActive ? "text-[#003EFF]" : "text-slate-500"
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
                  className={`h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-150 ${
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
                        : "font-normal text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`;

                    if (
                      item.id === "upload" ||
                      item.id === "my-submission" ||
                      item.id === "completed" ||
                      item.id === "rejected"
                    ) {
                      const targetHref =
                        item.id === "upload"
                          ? `/requestor/upload-document/${category.id}`
                          : item.id === "completed"
                            ? `/requestor/${category.id}/completed`
                            : item.id === "rejected"
                              ? `/requestor/${category.id}/rejected`
                              : `/requestor/${category.id}/my-submission`;

                      return (
                        <li key={item.id}>
                          <Link
                            href={targetHref}
                            onClick={() => {
                              setPlaceholderSelection(null);
                              onCloseMobile();
                            }}
                            className={itemClassName}
                          >
                            <span
                              className={
                                isSelected ? "text-white" : "text-slate-400"
                              }
                            >
                              <SubmenuGlyph itemId={item.id} />
                            </span>
                            <span>{item.label}</span>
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
                              isSelected ? "text-white" : "text-slate-400"
                            }
                          >
                            <SubmenuGlyph itemId={item.id} />
                          </span>
                          <span>{item.label}</span>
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
        aria-label="Sidebar"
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
            aria-label="Mobile sidebar"
            className="relative z-50 h-full overflow-y-auto shadow-2xl"
          >
            {renderSidebarContent(false)}
          </aside>
        </div>
      ) : null}
    </>
  );
}
