"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";
import type { AdminSidebarNavItem } from "../data/dashboardData";

export interface AdminSidebarProps {
  items: AdminSidebarNavItem[];
  isDesktopOpen: boolean;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  onExpandDesktop?: () => void;
  activeRoute?: string;
}

function AdminNavGlyph({ icon }: { icon: AdminSidebarNavItem["icon"] }) {
  switch (icon) {
    case "document-type":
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
          <path d="M16 13H8" />
          <path d="M16 17H8" />
        </svg>
      );
    case "approval-flow":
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
          <rect x="9" y="3" width="6" height="5" rx="1" />
          <rect x="3" y="16" width="6" height="5" rx="1" />
          <rect x="15" y="16" width="6" height="5" rx="1" />
          <path d="M12 8v4" />
          <path d="M6 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" />
        </svg>
      );
    case "document-activity":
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
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
  }
}

function resolveAdminActiveKey(
  pathname: string | null,
  fallbackRoute: string
): string {
  if (!pathname) {
    return fallbackRoute;
  }

  if (pathname === "/admin") {
    return "dashboard";
  }

  if (pathname.startsWith("/admin/document-type")) {
    return "document-type";
  }

  if (pathname.startsWith("/admin/approval-flow")) {
    return "approval-flow";
  }

  if (pathname.startsWith("/admin/document-activity")) {
    return "document-activity";
  }

  return fallbackRoute;
}

export function AdminSidebar({
  items,
  isDesktopOpen,
  isMobileOpen,
  onCloseMobile,
  onExpandDesktop,
  activeRoute = "dashboard",
}: AdminSidebarProps) {
  const pathname = usePathname();
  const [placeholderSelection, setPlaceholderSelection] = React.useState<{
    path: string | null;
    key: string;
  } | null>(null);

  const routeActiveKey = resolveAdminActiveKey(pathname, activeRoute);
  const activeItemKey =
    placeholderSelection && placeholderSelection.path === pathname
      ? placeholderSelection.key
      : routeActiveKey;

  const renderSidebarContent = (isCollapsed: boolean) => (
    <div
      className={`flex h-full flex-col border-r border-slate-200/90 bg-white py-4 text-[#505358] ${
        isCollapsed ? "w-[68px] items-center px-2" : "w-[240px] pr-3 pl-[14px]"
      }`}
    >
      <div className={isCollapsed ? "mb-3 w-full" : "mb-3"}>
        <Link
          href="/admin"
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
          Approval Document
        </p>
      ) : null}

      <nav
        aria-label="Admin navigation"
        className={`flex-1 overflow-y-auto ${
          isCollapsed ? "w-full space-y-2" : "space-y-1 pr-0.5"
        }`}
      >
        {items.map((item) => {
          const isSelected = activeItemKey === item.id;

          if (isCollapsed) {
            const collapsedClassName = `flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg transition-colors ${
              isSelected
                ? "bg-[#003EFF] text-white"
                : "text-[#505358] hover:bg-slate-100 hover:text-[#505358]"
            }`;

            return (
              <div key={item.id} className="flex justify-center">
                {item.href ? (
                  <Link
                    href={item.href}
                    title={item.label}
                    aria-label={item.label}
                    onClick={() => {
                      setPlaceholderSelection(null);
                      onCloseMobile();
                    }}
                    className={collapsedClassName}
                  >
                    <AdminNavGlyph icon={item.icon} />
                  </Link>
                ) : (
                  <button
                    type="button"
                    title={item.label}
                    aria-label={item.label}
                    onClick={() => {
                      setPlaceholderSelection({ path: pathname, key: item.id });
                      onExpandDesktop?.();
                    }}
                    className={collapsedClassName}
                  >
                    <AdminNavGlyph icon={item.icon} />
                  </button>
                )}
              </div>
            );
          }

          const itemClassName = `flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-[13px] font-medium transition-colors ${
            isSelected
              ? "bg-[#003EFF] text-white"
              : "text-[#505358] hover:bg-slate-100 hover:text-[#505358]"
          }`;

          if (item.href) {
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => {
                  setPlaceholderSelection(null);
                  onCloseMobile();
                }}
                className={itemClassName}
              >
                <AdminNavGlyph icon={item.icon} />
                <span>{item.label}</span>
              </Link>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setPlaceholderSelection({ path: pathname, key: item.id });
                onCloseMobile();
              }}
              className={itemClassName}
            >
              <AdminNavGlyph icon={item.icon} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      <aside
        aria-label="Admin sidebar"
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
            aria-label="Mobile admin sidebar"
            className="relative z-50 h-full overflow-y-auto shadow-2xl"
          >
            {renderSidebarContent(false)}
          </aside>
        </div>
      ) : null}
    </>
  );
}
