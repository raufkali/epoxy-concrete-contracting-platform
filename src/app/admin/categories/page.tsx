"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Save } from "lucide-react";
import { useAdminAuth } from "@/components/admin/useAdminAuth";
import { DEFAULT_CATEGORIES } from "@/lib/data/defaults";
import type { ProjectCategory } from "@/lib/data/types";

export default function AdminCategoriesPage() {
  const { authFetch } = useAdminAuth();
  const [categories, setCategories] = useState<ProjectCategory[]>(DEFAULT_CATEGORIES);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await authFetch("/api/admin/content?collection=projectCategories");
        const data = await res.json();
        if (data.items?.length) {
          setCategories([...data.items].sort((a, b) => a.order - b.order));
        }
      } catch {
        // fallback
      }
    })();
  }, [authFetch]);

  const handleSave = async (cat: ProjectCategory) => {
    await authFetch("/api/admin/content", {
      method: "POST",
      body: JSON.stringify({
        collection: "projectCategories",
        id: cat.id,
        data: cat,
      }),
    });
    setMsg(`Saved category "${cat.name.en}"`);
  };

  const handleDelete = async (id: string) => {
    await authFetch(
      `/api/admin/content?collection=projectCategories&id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Project Categories
          </h1>
          <p className="text-sm text-slate-500">
            Organize portfolio commissions in English and Arabic.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setCategories((prev) => [
              ...prev,
              {
                id: `cat-${Date.now()}`,
                slug: `category-${prev.length + 1}`,
                name: { en: "New Category", ar: "تصنيف جديد" },
                order: prev.length + 1,
              },
            ])
          }
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 text-white px-4 py-2 text-xs font-medium"
        >
          <Plus className="h-4 w-4" />
          <span>Add Category</span>
        </button>
      </div>

      {msg && (
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs text-emerald-800">
          {msg}
        </div>
      )}

      <div className="space-y-3">
        {categories.map((cat, idx) => (
          <div
            key={cat.id}
            className="rounded-xl border border-slate-200 bg-white p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
          >
            <input
              type="text"
              value={cat.slug}
              onChange={(e) => {
                const next = [...categories];
                next[idx] = { ...cat, slug: e.target.value };
                setCategories(next);
              }}
              placeholder="Slug"
              className="sm:col-span-3 rounded-lg border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={cat.name.en}
              onChange={(e) => {
                const next = [...categories];
                next[idx] = { ...cat, name: { ...cat.name, en: e.target.value } };
                setCategories(next);
              }}
              placeholder="Name (EN)"
              className="sm:col-span-3 rounded-lg border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              type="text"
              dir="rtl"
              value={cat.name.ar}
              onChange={(e) => {
                const next = [...categories];
                next[idx] = { ...cat, name: { ...cat.name, ar: e.target.value } };
                setCategories(next);
              }}
              placeholder="الاسم (AR)"
              className="sm:col-span-4 rounded-lg border border-slate-200 px-3 py-2 text-xs"
            />
            <div className="sm:col-span-2 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => handleSave(cat)}
                className="p-2 rounded-lg bg-amber-500 text-slate-950"
                title="Save"
              >
                <Save className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(cat.id)}
                className="p-2 rounded-lg border border-rose-200 text-rose-600"
                title="Delete"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
