"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Database, Loader2, CheckCircle2, ArrowRight } from "lucide-react";
import { useAdminAuth } from "@/components/admin/useAdminAuth";
import type { ContactInquiry } from "@/lib/data/types";

export default function AdminDashboardPage() {
  const { authFetch } = useAdminAuth();
  const [counts, setCounts] = useState({
    services: 0,
    projects: 0,
    faqs: 0,
    inquiries: 0,
    media: 0,
  });
  const [recentInquiries, setRecentInquiries] = useState<ContactInquiry[]>([]);
  const [seeding, setSeeding] = useState(false);
  const [seedMessage, setSeedMessage] = useState<string | null>(null);

  const loadOverview = async () => {
    try {
      const [svcRes, projRes, faqRes, inqRes, medRes] = await Promise.all([
        authFetch("/api/admin/content?collection=services"),
        authFetch("/api/admin/content?collection=projects"),
        authFetch("/api/admin/content?collection=faqs"),
        authFetch("/api/admin/content?collection=contactInquiries"),
        authFetch("/api/admin/media"),
      ]);
      const [svc, proj, faq, inq, med] = await Promise.all([
        svcRes.json(),
        projRes.json(),
        faqRes.json(),
        inqRes.json(),
        medRes.json(),
      ]);

      setCounts({
        services: (svc.items || []).length,
        projects: (proj.items || []).length,
        faqs: (faq.items || []).length,
        inquiries: (inq.items || []).length,
        media: (med.items || []).length,
      });

      const sortedInq = [...(inq.items || [])].sort(
        (a: ContactInquiry, b: ContactInquiry) =>
          (b.createdAt || "").localeCompare(a.createdAt || "")
      );
      setRecentInquiries(sortedInq.slice(0, 5));
    } catch {
      // Handled gracefully
    }
  };

  useEffect(() => {
    loadOverview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSeed = async () => {
    setSeeding(true);
    setSeedMessage(null);
    try {
      const res = await authFetch("/api/admin/seed", { method: "POST" });
      const data = await res.json();
      setSeedMessage(data.message || "Seeded successfully.");
      await loadOverview();
    } catch {
      setSeedMessage("Failed to seed Firestore.");
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Dashboard Overview
          </h1>
          <p className="text-sm text-slate-500">
            Manage bilingual content, Cloudflare R2 media, and client inquiries.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSeed}
          disabled={seeding}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 text-xs font-medium transition-colors"
        >
          {seeding ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Database className="h-4 w-4 text-amber-400" />
          )}
          <span>Seed Initial Bilingual Content</span>
        </button>
      </div>

      {seedMessage && (
        <div className="flex items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs text-emerald-800">
          <CheckCircle2 className="h-4 w-4" />
          <span>{seedMessage}</span>
        </div>
      )}

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: "Services", value: counts.services, href: "/admin/services" },
          { label: "Projects", value: counts.projects, href: "/admin/projects" },
          { label: "Media Assets (R2)", value: counts.media, href: "/admin/media" },
          { label: "FAQs", value: counts.faqs, href: "/admin/faqs" },
          { label: "Inquiries", value: counts.inquiries, href: "/admin/inquiries" },
        ].map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-xl border border-slate-200 bg-white p-5 hover:border-amber-500 transition-colors"
          >
            <span className="text-xs font-medium text-slate-500 block">
              {card.label}
            </span>
            <span className="mt-2 block text-3xl font-semibold text-slate-900">
              {card.value}
            </span>
          </Link>
        ))}
      </div>

      {/* Recent Inquiries */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900">
            Recent Project Inquiries
          </h2>
          <Link
            href="/admin/inquiries"
            className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 hover:underline"
          >
            <span>View All</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recentInquiries.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No inquiries submitted yet.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentInquiries.map((inq) => (
              <div
                key={inq.id}
                className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {inq.fullName} — <span className="text-slate-500">{inq.location}</span>
                  </p>
                  <p className="text-xs text-slate-500">
                    {inq.service} · {inq.estimatedSize} · {inq.email}
                  </p>
                </div>
                <span className="self-start sm:self-center rounded-full bg-amber-100 text-amber-800 px-2.5 py-0.5 text-[11px] font-medium uppercase">
                  {inq.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
