"use client";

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

  return (
    <aside className="w-64 shrink-0 bg-slate-950 text-slate-200 border-r border-slate-800 flex flex-col min-h-screen">
      <div className="p-5 border-b border-slate-800">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400 font-semibold block">
              CMS Studio
            </span>
            <span className="text-sm font-semibold text-white">
              Monolith Surfaces
            </span>
          </div>
          <Link
            href="/en"
            target="_blank"
            title="View Live Site"
            className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
          </Link>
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
                "flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors",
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
    </aside>
  );
}
