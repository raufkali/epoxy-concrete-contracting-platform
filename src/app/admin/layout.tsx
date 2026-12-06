"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { useAdminAuth } from "@/components/admin/useAdminAuth";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { user, loading, logout } = useAdminAuth();

  if (pathname === "/admin/login") {
    return (
      <html lang="en">
        <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
          {children}
        </body>
      </html>
    );
  }

  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {loading ? (
          <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-300 text-sm">
            Verifying administrator session...
          </div>
        ) : !user ? null : (
          <div className="flex min-h-screen">
            <AdminSidebar userEmail={user.email} onLogout={logout} />
            <main className="flex-1 p-6 sm:p-8 lg:p-10 overflow-x-hidden">
              {children}
            </main>
          </div>
        )}
      </body>
    </html>
  );
}
