"use client";

import * as React from "react";
import { RequestorNavbar } from "@/features/requestor/components/RequestorNavbar";
import { RequestorSubNavbar } from "@/features/requestor/components/RequestorSubNavbar";

export interface HeaderProps {
  userName: string;
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
}

export function Header({
  userName,
  onToggleSidebar,
  isSidebarOpen,
}: HeaderProps) {
  return (
    <>
      <RequestorNavbar userName={userName} />
      <RequestorSubNavbar
        onToggleSidebar={onToggleSidebar}
        isSidebarOpen={isSidebarOpen}
      />
    </>
  );
}
