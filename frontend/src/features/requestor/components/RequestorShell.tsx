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
}

export function RequestorShell({
  children,
  activeRoute = "dashboard",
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
    <div className="flex min-h-screen w-full flex-col bg-[#F6F8FC] text-slate-900">
      <Header
        userName={REQUESTOR_USER_NAME}
        onToggleSidebar={handleToggleSidebar}
        isSidebarOpen={isDesktopSidebarOpen || isMobileSidebarOpen}
      />

      <div className="flex flex-1">
        <Sidebar
          categories={SIDEBAR_CATEGORIES}
          isDesktopOpen={isDesktopSidebarOpen}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
          activeRoute={activeRoute}
        />

        <main className="min-w-0 flex-1 bg-[#F6F8FC] px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1440px]">{children}</div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
