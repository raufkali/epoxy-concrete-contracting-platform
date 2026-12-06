"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Save, Image as ImageIcon, Star } from "lucide-react";
import { useAdminAuth } from "@/components/admin/useAdminAuth";
import { BilingualField } from "@/components/admin/BilingualField";
import { MediaPickerModal } from "@/components/admin/MediaPickerModal";
import { DEFAULT_PROJECTS } from "@/lib/data/defaults";
import type { ProjectItem } from "@/lib/data/types";

export default function AdminProjectsPage() {
  const { authFetch } = useAdminAuth();
  const [projects, setProjects] = useState<ProjectItem[]>(DEFAULT_PROJECTS);
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [pickerTarget, setPickerTarget] = useState<
    "heroImage" | "beforeImage" | "afterImage" | "galleryAdd" | null
  >(null);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await authFetch("/api/admin/content?collection=projects");
        const data = await res.json();
        if (data.items?.length) {
          const sorted = [...data.items].sort((a, b) => a.order - b.order);
          setProjects(sorted);
          setSelected(sorted[0]);
        } else {
          setSelected(DEFAULT_PROJECTS[0]);
        }
      } catch {
        setSelected(DEFAULT_PROJECTS[0]);
      }
    })();
  }, [authFetch]);

  const handleSave = async () => {
    if (!selected) return;
    setMsg(null);
    await authFetch("/api/admin/content", {
      method: "POST",
      body: JSON.stringify({
        collection: "projects",
        id: selected.id,
        data: selected,
      }),
    });
    setProjects((prev) =>
      prev.map((p) => (p.id === selected.id ? selected : p))
    );
    setMsg(`Saved "${selected.title.en}"`);
  };

  const handleAdd = () => {
    const id = `proj-${Date.now()}`;
    const newProj: ProjectItem = {
      ...DEFAULT_PROJECTS[0],
      id,
      slug: `project-${Date.now()}`,
      order: projects.length + 1,
      published: false,
      featured: false,
      title: { en: "New Architectural Project", ar: "مشروع معماري جديد" },
    };
    setProjects((prev) => [...prev, newProj]);
    setSelected(newProj);
  };

  const handleDelete = async (id: string) => {
    await authFetch(`/api/admin/content?collection=projects&id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const remaining = projects.filter((p) => p.id !== id);
    setProjects(remaining);
    setSelected(remaining[0] || null);
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Projects Management
          </h1>
          <p className="text-sm text-slate-500">
            Manage portfolio commissions, galleries, and before/after comparisons.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 text-white px-4 py-2 text-xs font-medium"
        >
          <Plus className="h-4 w-4" />
          <span>Add Project</span>
        </button>
      </div>

      {msg && (
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs text-emerald-800">
          {msg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-white divide-y divide-slate-100 self-start">
          {projects.map((proj) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => setSelected(proj)}
              className={`w-full px-4 py-3 text-left flex items-center justify-between ${
                selected?.id === proj.id ? "bg-amber-50" : "hover:bg-slate-50"
              }`}
            >
              <div>
                <p className="text-sm font-medium text-slate-900">
                  {proj.title.en}
                </p>
                <p className="text-[11px] text-slate-400">
                  {proj.categoryName.en} · {proj.published ? "Published" : "Draft"}
                </p>
              </div>
              {proj.featured && (
                <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
              )}
            </button>
          ))}
        </div>

        {selected && (
          <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-white p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selected.published}
                    onChange={(e) =>
                      setSelected({ ...selected, published: e.target.checked })
                    }
                  />
                  <span>Published</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selected.featured}
                    onChange={(e) =>
                      setSelected({ ...selected, featured: e.target.checked })
                    }
                  />
                  <span>Featured on Homepage</span>
                </label>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleDelete(selected.id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-200 text-rose-700 px-3 py-1.5 text-xs"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 text-slate-950 font-semibold px-4 py-1.5 text-xs"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Save Project</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Slug
                </label>
                <input
                  type="text"
                  value={selected.slug}
                  onChange={(e) =>
                    setSelected({ ...selected, slug: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Category Slug
                </label>
                <input
                  type="text"
                  value={selected.categorySlug}
                  onChange={(e) =>
                    setSelected({ ...selected, categorySlug: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Completion Year
                </label>
                <input
                  type="text"
                  value={selected.completionDate}
                  onChange={(e) =>
                    setSelected({ ...selected, completionDate: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                />
              </div>
            </div>

            <BilingualField
              label="Project Title"
              value={selected.title}
              onChange={(title) => setSelected({ ...selected, title })}
            />
            <BilingualField
              label="Location"
              value={selected.location}
              onChange={(location) => setSelected({ ...selected, location })}
            />
            <BilingualField
              label="Area Covered"
              value={selected.areaCovered}
              onChange={(areaCovered) => setSelected({ ...selected, areaCovered })}
            />
            <BilingualField
              label="Short Description"
              value={selected.shortDescription}
              onChange={(shortDescription) =>
                setSelected({ ...selected, shortDescription })
              }
              multiline
              rows={2}
            />
            <BilingualField
              label="Challenge"
              value={selected.challenge}
              onChange={(challenge) => setSelected({ ...selected, challenge })}
              multiline
              rows={2}
            />
            <BilingualField
              label="Solution"
              value={selected.solution}
              onChange={(solution) => setSelected({ ...selected, solution })}
              multiline
              rows={2}
            />
            <BilingualField
              label="Results"
              value={selected.results}
              onChange={(results) => setSelected({ ...selected, results })}
              multiline
              rows={2}
            />

            {/* Images & Before/After */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {(["heroImage", "beforeImage", "afterImage"] as const).map((field) => (
                <div key={field}>
                  <label className="block text-xs font-semibold text-slate-600 mb-1 capitalize">
                    {field}
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={selected[field] || ""}
                      onChange={(e) =>
                        setSelected({ ...selected, [field]: e.target.value })
                      }
                      className="flex-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => setPickerTarget(field)}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50"
                    >
                      <ImageIcon className="h-3.5 w-3.5 text-amber-600" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <MediaPickerModal
        open={pickerTarget !== null}
        onClose={() => setPickerTarget(null)}
        authFetch={authFetch}
        defaultCategory="projects"
        onSelect={(url) => {
          if (!selected || !pickerTarget) return;
          if (pickerTarget === "galleryAdd") {
            setSelected({
              ...selected,
              gallery: [
                ...selected.gallery,
                { url, alt: { en: selected.title.en, ar: selected.title.ar } },
              ],
            });
          } else {
            setSelected({ ...selected, [pickerTarget]: url });
          }
        }}
      />
    </div>
  );
}
