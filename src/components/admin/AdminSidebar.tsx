"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Home,
  Building2,
  Layers,
  FolderKanban,
  Tags,
  Image as ImageIcon,
  BarChart3,
  HelpCircle,
  Inbox,
  Navigation,
  Settings,
  ShieldCheck,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/homepage", label: "Homepage", icon: Home },
  { href: "/admin/about", label: "About Page", icon: Building2 },
  { href: "/admin/services", label: "Services", icon: Layers },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/media", label: "Media Library (R2)", icon: ImageIcon },
  { href: "/admin/stats-testimonials", label: "Stats & Testimonials", icon: BarChart3 },
  { href: "/admin/faqs", label: "FAQs", icon: HelpCircle },
  { href: "/admin/inquiries", label: "Inquiries", icon: Inbox },
  { href: "/admin/navigation-footer", label: "Nav & Footer", icon: Navigation },
  { href: "/admin/branding-seo", label: "Branding & SEO", icon: Settings },
  { href: "/admin/administrators", label: "Admins & Logs", icon: ShieldCheck },
];

export function AdminSidebar({
  userEmail,
  onLogout,
}: {
  userEmail?: string | null;
  onLogout: () => void;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-slate-950 text-slate-200">
      <div className="p-5 border-b border-slate-800 flex items-center justify-between">
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400 font-semibold block">
            CMS Studio
          </span>
          <span className="text-sm font-semibold text-white">
            Bilal Floors Finishing
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Link
            href="/ar"
            target="_blank"
            title="View Live Site"
            className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
            className="lg:hidden p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors",
                active
                  ? "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                  : "text-slate-400 hover:bg-slate-900 hover:text-slate-100"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800 space-y-3">
        {userEmail && (
          <p className="text-[11px] text-slate-400 truncate" title={userEmail}>
            {userEmail}
          </p>
        )}
        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs text-slate-300 transition-colors"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Header Bar */}
      <div className="lg:hidden sticky top-0 z-30 bg-slate-950 text-white border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open admin menu"
            className="p-2 -ms-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 hover:text-amber-400"
          >
            <Menu className="h-4 w-4" />
          </button>
          <div>
            <span className="text-[9px] uppercase tracking-[0.2em] text-amber-400 font-semibold block leading-none">
              CMS Studio
            </span>
            <span className="text-sm font-semibold text-white">
              Bilal Floors Finishing
            </span>
          </div>
        </div>
        <Link
          href="/ar"
          target="_blank"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-[11px] text-slate-300 hover:text-white"
        >
          <span>Site</span>
          <ExternalLink className="h-3 w-3" />
        </Link>
      </div>

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-800 min-h-screen sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full border-r border-slate-800 shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
