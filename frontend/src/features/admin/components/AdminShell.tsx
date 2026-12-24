"use client";

import * as React from "react";
import { Footer } from "@/components/layout/Footer";
import { RequestorNavbar } from "@/features/requestor/components/RequestorNavbar";
import {
  ADMIN_SIDEBAR_NAV_ITEMS,
  ADMIN_USER_NAME,
} from "../data/dashboardData";
import { AdminSidebar } from "./AdminSidebar";

export interface AdminShellProps {
  children: React.ReactNode;
  activeRoute?: string;
  hideSidebar?: boolean;
}

export function AdminShell({
  children,
  activeRoute = "dashboard",
  hideSidebar = false,
}: AdminShellProps) {
  const [isDesktopSidebarOpen, setIsDesktopSidebarOpen] = React.useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = React.useState(false);

  const handleToggleSidebar = () => {
    if (typeof window !== "undefined" && window.innerWidth >= 1024) {
      setIsDesktopSidebarOpen((prev) => !prev);
      return;
    }

    setIsMobileSidebarOpen((prev) => !prev);
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F7F7F7] text-[#505358]">
      <RequestorNavbar
        userName={ADMIN_USER_NAME}
        onToggleSidebar={hideSidebar ? undefined : handleToggleSidebar}
        isSidebarOpen={
          hideSidebar ? false : isDesktopSidebarOpen || isMobileSidebarOpen
        }
        homeHref="/admin"
        changePasswordHref="/admin/change-password"
      />

      <div className="flex flex-1">
        {!hideSidebar ? (
          <AdminSidebar
            items={ADMIN_SIDEBAR_NAV_ITEMS}
            isDesktopOpen={isDesktopSidebarOpen}
            isMobileOpen={isMobileSidebarOpen}
            onCloseMobile={() => setIsMobileSidebarOpen(false)}
            onExpandDesktop={() => setIsDesktopSidebarOpen(true)}
            activeRoute={activeRoute}
          />
        ) : null}

        <main className="min-w-0 flex-1 bg-[#F7F7F7] px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1440px]">{children}</div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
