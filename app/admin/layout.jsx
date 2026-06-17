"use client";

import { useState } from "react";

import Sidebar from "@/components/admin/Sidebar";
import MobileSidebar from "@/components/admin/MobileSidebar";
import Topbar from "@/components/admin/Topbar";

export default function AdminLayout({
  children,
}) {
  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  return (
    <div className="min-h-screen bg-black">

      {/* Desktop */}
      <Sidebar />

      {/* Mobile */}
      {sidebarOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/70 lg:hidden"
            onClick={() =>
              setSidebarOpen(false)
            }
          />

          <div className="fixed left-0 top-0 z-50 lg:hidden">
            <MobileSidebar
              setSidebarOpen={
                setSidebarOpen
              }
            />
          </div>
        </>
      )}

      {/* Main */}
      <div className="min-h-screen lg:ml-72">
        <Topbar
          setSidebarOpen={setSidebarOpen}
        />

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}