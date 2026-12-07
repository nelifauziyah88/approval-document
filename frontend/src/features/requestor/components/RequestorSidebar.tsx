"use client";

import Link from "next/link";
import * as React from "react";
import type { SidebarCategory } from "../data/dashboardData";

export interface RequestorSidebarProps {
  categories: SidebarCategory[];
  isDesktopOpen: boolean;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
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
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M8 13h8" />
          <path d="M8 17h5" />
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
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M9 12h6" />
          <path d="M9 16h6" />
          <path d="M9 8h1" />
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
          <rect x="8" y="2" width="8" height="4" rx="1" />
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
          <path d="M9 12h6" />
          <path d="M9 16h4" />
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
          <path d="M10.5 16.5 14 13l1.5 1.5L12 18l-2 .5.5-2Z" />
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
          <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
          <path d="M14 2v4a2 2 0 0 0 2 2h4" />
          <path d="M8 13h8" />
          <path d="M8 17h8" />
        </svg>
      );
  }
}

export function RequestorSidebar({
  categories,
  isDesktopOpen,
  isMobileOpen,
  onCloseMobile,
  activeRoute = "dashboard",
}: RequestorSidebarProps) {
  const [expandedIds, setExpandedIds] = React.useState<Record<string, boolean>>(
    () =>
      Object.fromEntries(categories.map((category) => [category.id, true]))
  );
  const [activeItemKey, setActiveItemKey] = React.useState<string>(activeRoute);

  const toggleCategory = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const sidebarContent = (
    <div className="flex h-full w-[240px] flex-col bg-[#0F1F4D] px-3 py-4 text-white">
      <div className="mb-3">
        <Link
          href="/requestor"
          onClick={() => {
            setActiveItemKey("dashboard");
            onCloseMobile();
          }}
          className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-[13px] font-medium transition-all ${
            activeItemKey === "dashboard"
              ? "bg-[#1660F6] text-white shadow-sm shadow-blue-950/30"
              : "text-slate-200 hover:bg-white/10"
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
          <span>Dashboard</span>
        </Link>
      </div>

      <p className="mb-1.5 px-3 text-[10px] font-semibold tracking-wider text-blue-200/60 uppercase">
        Document Types
      </p>

      <nav
        aria-label="Document categories"
        className="flex-1 space-y-1 overflow-y-auto pr-0.5"
      >
        {categories.map((category) => {
          const isExpanded = Boolean(expandedIds[category.id]);

          return (
            <div key={category.id} className="rounded-lg">
              <button
                type="button"
                onClick={() => toggleCategory(category.id)}
                aria-expanded={isExpanded}
                className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-slate-100 transition-colors hover:bg-white/10"
              >
                <span className="flex items-start gap-2.5">
                  <span className="mt-0.5 text-blue-300">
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
                  className={`h-3.5 w-3.5 shrink-0 text-blue-200/70 transition-transform duration-150 ${
                    isExpanded ? "" : "-rotate-90"
                  }`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {isExpanded ? (
                <ul className="mt-1 mb-1.5 ml-5 space-y-0.5 border-l border-white/15 pl-3">
                  {category.items.map((item) => {
                    const itemKey = `${category.id}:${item.id}`;
                    const isSelected = activeItemKey === itemKey;
                    const itemClassName = `flex w-full cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-[12px] transition-colors ${
                      isSelected
                        ? "bg-[#1660F6] font-semibold text-white shadow-2xs"
                        : "font-normal text-blue-100/80 hover:bg-white/8 hover:text-white"
                    }`;

                    if (
                      item.id === "upload" ||
                      item.id === "my-submission"
                    ) {
                      const targetHref =
                        item.id === "upload"
                          ? `/requestor/upload-document/${category.id}`
                          : `/requestor/${category.id}/my-submission`;

                      return (
                        <li key={item.id}>
                          <Link
                            href={targetHref}
                            onClick={() => {
                              setActiveItemKey(itemKey);
                              onCloseMobile();
                            }}
                            className={itemClassName}
                          >
                            <span
                              aria-hidden="true"
                              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                                isSelected ? "bg-white" : "bg-blue-200/45"
                              }`}
                            />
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
                            setActiveItemKey(itemKey);
                            onCloseMobile();
                          }}
                          className={itemClassName}
                        >
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                              isSelected ? "bg-white" : "bg-blue-200/45"
                            }`}
                          />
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
          isDesktopOpen ? "w-[240px]" : "w-0 overflow-hidden"
        }`}
      >
        {sidebarContent}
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
            {sidebarContent}
          </aside>
        </div>
      ) : null}
    </>
  );
}
