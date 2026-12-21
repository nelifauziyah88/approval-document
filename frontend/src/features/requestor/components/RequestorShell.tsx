"use client";

import * as React from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import {
  REQUESTOR_USER_NAME,
  SIDEBAR_CATEGORIES,
} from "../data/dashboardData";

export interface RequestorShellProps {
  children: React.ReactNode;
  activeRoute?: string;
  hideSidebar?: boolean;
}

export function RequestorShell({
  children,
  activeRoute = "dashboard",
  hideSidebar = false,
}: RequestorShellProps) {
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
      <Header
        userName={REQUESTOR_USER_NAME}
        onToggleSidebar={hideSidebar ? undefined : handleToggleSidebar}
        isSidebarOpen={
          hideSidebar ? false : isDesktopSidebarOpen || isMobileSidebarOpen
        }
      />

      <div className="flex flex-1">
        {!hideSidebar ? (
          <Sidebar
            categories={SIDEBAR_CATEGORIES}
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
