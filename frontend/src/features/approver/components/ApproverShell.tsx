"use client";

import * as React from "react";
import { Footer } from "@/components/layout/Footer";
import { RequestorNavbar } from "@/features/requestor/components/RequestorNavbar";
import {
  APPROVER_SIDEBAR_CATEGORIES,
  APPROVER_USER_NAME,
} from "../data/dashboardData";
import { ApproverSidebar } from "./ApproverSidebar";

export interface ApproverShellProps {
  children: React.ReactNode;
  activeRoute?: string;
}

export function ApproverShell({
  children,
  activeRoute = "dashboard",
}: ApproverShellProps) {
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
        userName={APPROVER_USER_NAME}
        onToggleSidebar={handleToggleSidebar}
        isSidebarOpen={isDesktopSidebarOpen || isMobileSidebarOpen}
        homeHref="/approver"
        changePasswordHref="/approver"
        digitalSignatureHref="/approver"
      />

      <div className="flex flex-1">
        <ApproverSidebar
          categories={APPROVER_SIDEBAR_CATEGORIES}
          isDesktopOpen={isDesktopSidebarOpen}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
          onExpandDesktop={() => setIsDesktopSidebarOpen(true)}
          activeRoute={activeRoute}
        />

        <main className="min-w-0 flex-1 bg-[#F7F7F7] px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1440px]">{children}</div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
