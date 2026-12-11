"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FolderKanban,
  Image as ImageIcon,
  Users,
  Inbox,
  Plus,
  ArrowRight,
  Star,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { useAdminAuth } from "@/components/admin/useAdminAuth";

interface StatsResponse {
  projects: {
    total: number;
    published: number;
    drafts: number;
    featured: number;
    byCategory: Record<string, number>;
    recent: Array<{
      id: string;
      title: string;
      category: string;
      year: string;
      published: boolean;
      heroImage: string;
    }>;
  };
  gallery: {
    total: number;
    featured: number;
    byCategory: {
      concrete: number;
      epoxy: number;
      industrial: number;
    };
    recent: Array<{
      id: string;
      title: string;
      category: string;
      src: string;
      featuredInCarousel: boolean;
    }>;
  };
  admins: {
    total: number;
    active: number;
    disabled: number;
  };
  inquiries: {
    total: number;
    newCount: number;
  };
}

export default function AdminStatisticsDashboard() {
  const { authFetch, user } = useAdminAuth();
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await authFetch("/api/admin/stats");
        if (res.ok && active) {
          setStats(await res.json());
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [authFetch]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-slate-500 text-sm gap-2">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span>Loading statistics...</span>
      </div>
    );
  }

  const galleryTotal = stats?.gallery.total || 0;
  const projectsTotal = stats?.projects.total || 0;

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Statistics Dashboard
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Welcome back, {user?.displayName || user?.email}. Here is your live site overview.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/admin/projects?new=1"
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-2 text-xs font-medium transition-colors"
          >
            <Plus className="h-3.5 w-3.5 text-amber-400" />
            <span>Add Project</span>
          </Link>
          <Link
            href="/admin/gallery?new=1"
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 px-3.5 py-2 text-xs font-semibold transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Upload Gallery</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          href="/admin/projects"
          className="rounded-xl border border-slate-200 bg-white p-5 hover:border-amber-400 transition-colors group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Total Projects</span>
            <FolderKanban className="h-4 w-4 text-amber-500" />
          </div>
          <p className="text-3xl font-semibold text-slate-900 mt-2">
            {projectsTotal}
          </p>
          <p className="text-xs text-slate-500 mt-2 flex items-center gap-2">
            <span className="text-emerald-600 font-medium">
              {stats?.projects.published || 0} published
            </span>
            <span>·</span>
            <span>{stats?.projects.drafts || 0} drafts</span>
          </p>
        </Link>

        <Link
          href="/admin/gallery"
          className="rounded-xl border border-slate-200 bg-white p-5 hover:border-amber-400 transition-colors group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Gallery Photos</span>
            <ImageIcon className="h-4 w-4 text-amber-500" />
          </div>
          <p className="text-3xl font-semibold text-slate-900 mt-2">
            {galleryTotal}
          </p>
          <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
            <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
            <span>{stats?.gallery.featured || 0} featured in carousel</span>
          </p>
        </Link>

        <Link
          href="/admin/accounts"
          className="rounded-xl border border-slate-200 bg-white p-5 hover:border-amber-400 transition-colors group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Admin Accounts</span>
            <Users className="h-4 w-4 text-amber-500" />
          </div>
          <p className="text-3xl font-semibold text-slate-900 mt-2">
            {stats?.admins.total || 0}
          </p>
          <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
            <CheckCircle2 className="h-3 w-3 text-emerald-600" />
            <span>{stats?.admins.active || 0} active accounts</span>
          </p>
        </Link>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Site Inquiries</span>
            <Inbox className="h-4 w-4 text-slate-400" />
          </div>
          <p className="text-3xl font-semibold text-slate-900 mt-2">
            {stats?.inquiries.total || 0}
          </p>
          <p className="text-xs text-slate-500 mt-2">
            {stats?.inquiries.newCount || 0} awaiting review
          </p>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">
              Gallery Distribution
            </h2>
            <Link
              href="/admin/gallery"
              className="text-xs text-amber-600 hover:text-amber-700 font-medium inline-flex items-center gap-1"
            >
              <span>Manage Gallery</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {[
              {
                label: "Concrete Finishing",
                count: stats?.gallery.byCategory.concrete || 0,
                color: "bg-slate-800",
              },
              {
                label: "Epoxy Flooring",
                count: stats?.gallery.byCategory.epoxy || 0,
                color: "bg-amber-500",
              },
              {
                label: "Industrial Slabs",
                count: stats?.gallery.byCategory.industrial || 0,
                color: "bg-emerald-600",
              },
            ].map((row) => {
              const pct = galleryTotal > 0 ? Math.round((row.count / galleryTotal) * 100) : 0;
              return (
                <div key={row.label} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-700 font-medium">{row.label}</span>
                    <span className="text-slate-500">
                      {row.count} photos ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${row.color}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">
              Projects by Category
            </h2>
            <Link
              href="/admin/projects"
              className="text-xs text-amber-600 hover:text-amber-700 font-medium inline-flex items-center gap-1"
            >
              <span>Manage Projects</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          {Object.keys(stats?.projects.byCategory || {}).length === 0 ? (
            <p className="text-xs text-slate-500">No projects added yet.</p>
          ) : (
            <div className="space-y-3">
              {Object.entries(stats?.projects.byCategory || {}).map(
                ([category, count]) => {
                  const pct =
                    projectsTotal > 0
                      ? Math.round((count / projectsTotal) * 100)
                      : 0;
                  return (
                    <div key={category} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-700 font-medium capitalize">
                          {category.replace(/-/g, " ")}
                        </span>
                        <span className="text-slate-500">
                          {count} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-amber-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          )}
        </div>
      </div>

      {/* Recent Projects & Gallery */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">
              Recent Projects
            </h2>
            <Link
              href="/admin/projects"
              className="text-xs text-slate-500 hover:text-slate-900"
            >
              View all
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {(stats?.projects.recent || []).map((p) => (
              <div
                key={p.id}
                className="px-6 py-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.heroImage || "/images/project-villa.jpg"}
                    alt={p.title}
                    className="h-10 w-14 rounded-md object-cover bg-slate-100 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-900 truncate">
                      {p.title}
                    </p>
                    <p className="text-[11px] text-slate-500 capitalize">
                      {p.category.replace(/-/g, " ")} · {p.year}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-medium shrink-0 ${
                    p.published
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {p.published ? "Published" : "Draft"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">
              Latest Gallery Photos
            </h2>
            <Link
              href="/admin/gallery"
              className="text-xs text-slate-500 hover:text-slate-900"
            >
              View all
            </Link>
          </div>
          <div className="p-4 grid grid-cols-3 gap-3">
            {(stats?.gallery.recent || []).map((g) => (
              <div
                key={g.id}
                className="relative aspect-square rounded-lg overflow-hidden bg-slate-100 border border-slate-200"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={g.src}
                  alt={g.title}
                  className="h-full w-full object-cover"
                />
                {g.featuredInCarousel && (
                  <span className="absolute top-1.5 right-1.5 rounded-full bg-slate-950/75 p-1">
                    <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
