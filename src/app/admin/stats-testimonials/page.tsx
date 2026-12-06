"use client";

import { useEffect, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import { useAdminAuth } from "@/components/admin/useAdminAuth";
import { DEFAULT_STATS } from "@/lib/data/defaults";
import type { CompanyStat, TestimonialItem } from "@/lib/data/types";

export default function AdminStatsTestimonialsPage() {
  const { authFetch } = useAdminAuth();
  const [stats, setStats] = useState<CompanyStat[]>(DEFAULT_STATS);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [stRes, tRes] = await Promise.all([
          authFetch("/api/admin/content?collection=statistics"),
          authFetch("/api/admin/content?collection=testimonials"),
        ]);
        const stData = await stRes.json();
        const tData = await tRes.json();
        if (stData.items?.length) {
          setStats(
            stData.items.map((s: Partial<CompanyStat>) => ({
              id: s.id || `stat-${Date.now()}`,
              value: s.value ?? "",
              unit: s.unit ?? { en: "", ar: "" },
              label: s.label ?? { en: "", ar: "" },
              order: s.order ?? 1,
              published: s.published ?? true,
            }))
          );
        }
        if (tData.items?.length) {
          setTestimonials(
            tData.items.map((t: Partial<TestimonialItem>) => ({
              id: t.id || `test-${Date.now()}`,
              order: t.order ?? 1,
              published: t.published ?? false,
              clientName: t.clientName ?? { en: "", ar: "" },
              clientRole: t.clientRole ?? { en: "", ar: "" },
              projectTitle: t.projectTitle ?? { en: "", ar: "" },
              quote: t.quote ?? { en: "", ar: "" },
            }))
          );
        }
      } catch {
        // fallback
      }
    })();
  }, [authFetch]);

  const saveStat = async (stat: CompanyStat) => {
    await authFetch("/api/admin/content", {
      method: "POST",
      body: JSON.stringify({ collection: "statistics", id: stat.id, data: stat }),
    });
    setMsg(`Saved statistic "${stat.value}"`);
  };

  const deleteStat = async (id: string) => {
    await authFetch(
      `/api/admin/content?collection=statistics&id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    setStats((prev) => prev.filter((s) => s.id !== id));
  };

  const saveTestimonial = async (t: TestimonialItem) => {
    await authFetch("/api/admin/content", {
      method: "POST",
      body: JSON.stringify({ collection: "testimonials", id: t.id, data: t }),
    });
    setMsg("Saved testimonial.");
  };

  return (
    <div className="space-y-10 max-w-5xl">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">
          Company Statistics & Testimonials
        </h1>
        <p className="text-sm text-slate-500">
          Edit verified company figures and client testimonials.
        </p>
      </div>

      {msg && (
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs text-emerald-800">
          {msg}
        </div>
      )}

      {/* Statistics */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900">Statistics</h2>
          <button
            type="button"
            onClick={() =>
              setStats((prev) => [
                ...prev,
                {
                  id: `stat-${Date.now()}`,
                  value: "0",
                  unit: { en: "", ar: "" },
                  label: { en: "New Metric", ar: "مؤشر جديد" },
                  order: prev.length + 1,
                  published: true,
                },
              ])
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 text-white px-3 py-1.5 text-xs"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Stat</span>
          </button>
        </div>

        <div className="space-y-3">
          {stats.map((stat, idx) => (
            <div
              key={stat.id}
              className="rounded-xl border border-slate-200 bg-white p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
            >
              <input
                type="text"
                value={stat.value}
                onChange={(e) => {
                  const next = [...stats];
                  next[idx] = { ...stat, value: e.target.value };
                  setStats(next);
                }}
                placeholder="Value (e.g. 12+)"
                className="sm:col-span-2 rounded-lg border border-slate-200 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={stat.label?.en ?? ""}
                onChange={(e) => {
                  const next = [...stats];
                  next[idx] = {
                    ...stat,
                    label: { ...(stat.label ?? { en: "", ar: "" }), en: e.target.value },
                  };
                  setStats(next);
                }}
                placeholder="Label (EN)"
                className="sm:col-span-4 rounded-lg border border-slate-200 px-3 py-2 text-xs"
              />
              <input
                type="text"
                dir="rtl"
                value={stat.label?.ar ?? ""}
                onChange={(e) => {
                  const next = [...stats];
                  next[idx] = {
                    ...stat,
                    label: { ...(stat.label ?? { en: "", ar: "" }), ar: e.target.value },
                  };
                  setStats(next);
                }}
                placeholder="التسمية (AR)"
                className="sm:col-span-4 rounded-lg border border-slate-200 px-3 py-2 text-xs"
              />
              <div className="sm:col-span-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => saveStat(stat)}
                  className="p-2 rounded-lg bg-amber-500 text-slate-950"
                >
                  <Save className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteStat(stat.id)}
                  className="p-2 rounded-lg border border-rose-200 text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900">
            Testimonials
          </h2>
          <button
            type="button"
            onClick={() =>
              setTestimonials((prev) => [
                ...prev,
                {
                  id: `test-${Date.now()}`,
                  order: prev.length + 1,
                  published: false,
                  clientName: { en: "Client Name", ar: "اسم العميل" },
                  clientRole: { en: "Architect", ar: "مهندس معماري" },
                  projectTitle: { en: "Project Name", ar: "اسم المشروع" },
                  quote: { en: "", ar: "" },
                },
              ])
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 text-white px-3 py-1.5 text-xs"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Testimonial</span>
          </button>
        </div>

        {testimonials.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-xs text-slate-500">
            No testimonials added. Only add real, verified client testimonials here.
          </div>
        ) : (
          <div className="space-y-4">
            {testimonials.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={item.clientName?.en ?? ""}
                    onChange={(e) => {
                      const next = [...testimonials];
                      next[idx] = {
                        ...item,
                        clientName: {
                          ...(item.clientName ?? { en: "", ar: "" }),
                          en: e.target.value,
                        },
                      };
                      setTestimonials(next);
                    }}
                    placeholder="Client Name (EN)"
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    dir="rtl"
                    value={item.clientName?.ar ?? ""}
                    onChange={(e) => {
                      const next = [...testimonials];
                      next[idx] = {
                        ...item,
                        clientName: {
                          ...(item.clientName ?? { en: "", ar: "" }),
                          ar: e.target.value,
                        },
                      };
                      setTestimonials(next);
                    }}
                    placeholder="اسم العميل (AR)"
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs"
                  />
                </div>
                <textarea
                  rows={2}
                  value={item.quote?.en ?? ""}
                  onChange={(e) => {
                    const next = [...testimonials];
                    next[idx] = {
                      ...item,
                      quote: {
                        ...(item.quote ?? { en: "", ar: "" }),
                        en: e.target.value,
                      },
                    };
                    setTestimonials(next);
                  }}
                  placeholder="Quote (EN)"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                />
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => saveTestimonial(item)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 text-slate-950 font-semibold px-4 py-1.5 text-xs"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>Save</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
