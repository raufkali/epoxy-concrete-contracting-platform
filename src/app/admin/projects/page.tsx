"use client";

import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import {
  Plus,
  Pencil,
  Trash2,
  Upload,
  Loader2,
  Star,
  CheckCircle2,
  Eye,
  EyeOff,
} from "lucide-react";
import { useAdminAuth } from "@/components/admin/useAdminAuth";
import { AdminModal } from "@/components/admin/AdminModal";
import { DEFAULT_PROJECTS } from "@/lib/data/defaults";
import type { ProjectItem } from "@/lib/data/types";

const PROJECT_CATEGORIES = [
  { value: "polished-concrete", labelEn: "Polished Concrete", labelAr: "خرسانة مصقولة" },
  { value: "epoxy-flooring", labelEn: "Epoxy Flooring", labelAr: "أرضيات إيبوكسي" },
  { value: "industrial-slabs", labelEn: "Industrial Slabs", labelAr: "بلاطات صناعية" },
  { value: "commercial-showrooms", labelEn: "Commercial Showrooms", labelAr: "صالات عرض تجارية" },
  { value: "residential-villas", labelEn: "Residential Villas", labelAr: "فلل سكنية" },
];

interface ProjectFormState {
  id?: string;
  titleEn: string;
  titleAr: string;
  category: string;
  locationEn: string;
  locationAr: string;
  year: string;
  areaSqm: string;
  summaryEn: string;
  summaryAr: string;
  heroImage: string;
  published: boolean;
  featured: boolean;
}

const EMPTY_FORM: ProjectFormState = {
  titleEn: "",
  titleAr: "",
  category: "polished-concrete",
  locationEn: "Riyadh, Saudi Arabia",
  locationAr: "الرياض، المملكة العربية السعودية",
  year: String(new Date().getFullYear()),
  areaSqm: "1,500 m²",
  summaryEn: "",
  summaryAr: "",
  heroImage: "/images/project-villa.jpg",
  published: true,
  featured: false,
};

function toSlug(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || `project-${Date.now()}`
  );
}

export default function AdminProjectsPage() {
  const { authFetch } = useAdminAuth();
  const searchParams = useSearchParams();
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const loadProjects = useCallback(async () => {
    try {
      const res = await authFetch("/api/admin/content?collection=projects");
      const data = await res.json();
      const items: ProjectItem[] = data.items?.length ? data.items : DEFAULT_PROJECTS;
      setProjects([...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)));
    } catch {
      setProjects(DEFAULT_PROJECTS);
    } finally {
      setLoading(false);
    }
  }, [authFetch]);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  useEffect(() => {
    if (searchParams.get("new") === "1") {
      setForm(EMPTY_FORM);
      setModalOpen(true);
    }
  }, [searchParams]);

  const openAddModal = () => {
    setFeedback(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEditModal = (proj: ProjectItem) => {
    setFeedback(null);
    setForm({
      id: proj.id,
      titleEn: proj.title?.en || "",
      titleAr: proj.title?.ar || "",
      category: proj.categorySlug || "polished-concrete",
      locationEn: proj.location?.en || "",
      locationAr: proj.location?.ar || "",
      year: proj.completionDate || String(new Date().getFullYear()),
      areaSqm: proj.areaCovered?.en || "",
      summaryEn: proj.shortDescription?.en || "",
      summaryAr: proj.shortDescription?.ar || "",
      heroImage: proj.heroImage || "/images/project-villa.jpg",
      published: Boolean(proj.published),
      featured: Boolean(proj.featured),
    });
    setModalOpen(true);
  };

  const handleImageUpload = async (file: File) => {
    setUploadingImage(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "projects");
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        credentials: "include",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Upload failed");
      }
      setForm((prev) => ({ ...prev, heroImage: data.url }));
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to upload image.",
      });
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.titleEn.trim()) return;

    setSaving(true);
    setFeedback(null);

    try {
      const existing = form.id
        ? projects.find((p) => p.id === form.id)
        : undefined;
      const id = form.id || `proj-${Date.now()}`;
      const titleEn = form.titleEn.trim();
      const titleAr = form.titleAr.trim() || titleEn;
      const locationEn = form.locationEn.trim() || "Saudi Arabia";
      const locationAr = form.locationAr.trim() || locationEn;
      const summaryEn = form.summaryEn.trim() || `${titleEn} architectural flooring project.`;
      const summaryAr = form.summaryAr.trim() || summaryEn;

      const catObj =
        PROJECT_CATEGORIES.find((c) => c.value === form.category) ||
        PROJECT_CATEGORIES[0];
      const areaVal = form.areaSqm.trim() || "1,000 m²";
      const coverUrl = form.heroImage.trim() || "/images/project-villa.jpg";

      const payload: ProjectItem = {
        id,
        slug: existing?.slug || `${toSlug(titleEn)}-${Date.now().toString().slice(-4)}`,
        title: { en: titleEn, ar: titleAr },
        categorySlug: catObj.value,
        categoryName: { en: catObj.labelEn, ar: catObj.labelAr },
        location: { en: locationEn, ar: locationAr },
        completionDate: form.year.trim() || String(new Date().getFullYear()),
        areaCovered: { en: areaVal, ar: areaVal },
        shortDescription: { en: summaryEn, ar: summaryAr },
        overview: existing?.overview || { en: summaryEn, ar: summaryAr },
        challenge: existing?.challenge || { en: summaryEn, ar: summaryAr },
        solution: existing?.solution || { en: summaryEn, ar: summaryAr },
        results: existing?.results || { en: summaryEn, ar: summaryAr },
        servicesProvided: existing?.servicesProvided || [catObj.value],
        heroImage: coverUrl,
        gallery: existing?.gallery?.length
          ? existing.gallery
          : [{ url: coverUrl, alt: { en: titleEn, ar: titleAr } }],
        beforeImage: existing?.beforeImage,
        afterImage: existing?.afterImage,
        featured: form.featured,
        published: form.published,
        order: existing?.order ?? projects.length + 1,
      };

      const res = await authFetch("/api/admin/content", {
        method: "POST",
        body: JSON.stringify({
          collection: "projects",
          id,
          data: payload,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to save project.");
      }

      setProjects((prev) => {
        const exists = prev.some((p) => p.id === id);
        if (exists) {
          return prev.map((p) => (p.id === id ? payload : p));
        }
        return [payload, ...prev];
      });

      setModalOpen(false);
      setFeedback({
        type: "success",
        text: form.id
          ? `Updated "${titleEn}" successfully.`
          : `Added "${titleEn}" successfully.`,
      });
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to save project.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (proj: ProjectItem) => {
    const nextPublished = !proj.published;
    const res = await authFetch("/api/admin/content", {
      method: "POST",
      body: JSON.stringify({
        collection: "projects",
        id: proj.id,
        data: { ...proj, published: nextPublished },
      }),
    });
    if (res.ok) {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === proj.id ? { ...p, published: nextPublished } : p
        )
      );
    }
  };

  const handleDelete = async (proj: ProjectItem) => {
    if (!confirm(`Delete project "${proj.title.en}"?`)) return;
    const res = await authFetch(
      `/api/admin/content?collection=projects&id=${encodeURIComponent(proj.id)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p.id !== proj.id));
      setFeedback({ type: "success", text: `Deleted "${proj.title.en}".` });
    }
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Projects</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Add, edit, or publish portfolio projects using simple modals.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 text-xs font-medium transition-colors"
        >
          <Plus className="h-4 w-4 text-amber-400" />
          <span>Add Project</span>
        </button>
      </div>

      {feedback && (
        <div
          className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-xs ${
            feedback.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-rose-50 border-rose-200 text-rose-800"
          }`}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback.text}</span>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-16 text-slate-500 text-sm gap-2">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Loading projects...</span>
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center space-y-3">
          <p className="text-sm font-medium text-slate-700">No projects yet</p>
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2 text-xs font-semibold"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Your First Project</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col shadow-xs"
            >
              <div className="relative h-44 bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={proj.heroImage || "/images/project-villa.jpg"}
                  alt={proj.title?.en || "Project"}
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      proj.published
                        ? "bg-emerald-500 text-white"
                        : "bg-slate-800/80 text-slate-200"
                    }`}
                  >
                    {proj.published ? "Published" : "Draft"}
                  </span>
                  {proj.featured && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500 text-slate-950">
                      <Star className="h-2.5 w-2.5 fill-slate-950" />
                      Featured
                    </span>
                  )}
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-[11px] font-medium text-amber-600 uppercase tracking-wider">
                    {proj.categoryName?.en || proj.categorySlug.replace(/-/g, " ")} · {proj.completionDate}
                  </p>
                  <h3 className="text-sm font-semibold text-slate-900 mt-1 line-clamp-1">
                    {proj.title?.en}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                    {proj.location?.en} · {proj.areaCovered?.en}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => handleTogglePublished(proj)}
                    className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 font-medium"
                  >
                    {proj.published ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        <span>Unpublish</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        <span>Publish</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditModal(proj)}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 hover:bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700"
                    >
                      <Pencil className="h-3 w-3" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(proj)}
                      aria-label="Delete project"
                      className="p-1.5 rounded-md border border-rose-200 text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Project Modal */}
      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={form.id ? "Edit Project" : "Add New Project"}
        subtitle="Fill in the project details and upload a cover image."
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Project Title (English) *
              </label>
              <input
                type="text"
                required
                value={form.titleEn}
                onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                placeholder="e.g. Al-Narjis Luxury Villa"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Project Title (Arabic)
              </label>
              <input
                type="text"
                dir="rtl"
                value={form.titleAr}
                onChange={(e) => setForm({ ...form, titleAr: e.target.value })}
                placeholder="اختياري (يُملأ تلقائياً إذا ترك فارغاً)"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:border-amber-500 focus:outline-none"
              >
                {PROJECT_CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.labelEn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Year
              </label>
              <input
                type="text"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                placeholder="2026"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Area
              </label>
              <input
                type="text"
                value={form.areaSqm}
                onChange={(e) => setForm({ ...form, areaSqm: e.target.value })}
                placeholder="1,500 m²"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Location (English)
              </label>
              <input
                type="text"
                value={form.locationEn}
                onChange={(e) =>
                  setForm({ ...form, locationEn: e.target.value })
                }
                placeholder="Riyadh, Saudi Arabia"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Location (Arabic)
              </label>
              <input
                type="text"
                dir="rtl"
                value={form.locationAr}
                onChange={(e) =>
                  setForm({ ...form, locationAr: e.target.value })
                }
                placeholder="الرياض، المملكة العربية السعودية"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Image Upload & Preview */}
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Project Cover Image
            </label>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-3 rounded-xl border border-slate-200 bg-slate-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={form.heroImage || "/images/project-villa.jpg"}
                alt="Preview"
                className="h-20 w-28 rounded-lg object-cover border border-slate-200 bg-white shrink-0"
              />
              <div className="flex-1 w-full space-y-2">
                <label className="inline-flex items-center gap-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 cursor-pointer">
                  {uploadingImage ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Upload className="h-3.5 w-3.5 text-amber-600" />
                  )}
                  <span>
                    {uploadingImage ? "Uploading..." : "Upload Image from Device"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    disabled={uploadingImage}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleImageUpload(file);
                    }}
                  />
                </label>
                <input
                  type="text"
                  value={form.heroImage}
                  onChange={(e) =>
                    setForm({ ...form, heroImage: e.target.value })
                  }
                  placeholder="/images/project-villa.jpg"
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-600 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Summary (English)
              </label>
              <textarea
                rows={3}
                value={form.summaryEn}
                onChange={(e) =>
                  setForm({ ...form, summaryEn: e.target.value })
                }
                placeholder="Brief overview of the work completed..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Summary (Arabic)
              </label>
              <textarea
                rows={3}
                dir="rtl"
                value={form.summaryAr}
                onChange={(e) =>
                  setForm({ ...form, summaryAr: e.target.value })
                }
                placeholder="ملخص مختصر عن المشروع..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-1">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) =>
                  setForm({ ...form, published: e.target.checked })
                }
                className="rounded border-slate-300 text-amber-500 focus:ring-amber-500"
              />
              <span>Publish on Website</span>
            </label>

            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) =>
                  setForm({ ...form, featured: e.target.checked })
                }
                className="rounded border-slate-300 text-amber-500 focus:ring-amber-500"
              />
              <span>Feature on Homepage</span>
            </label>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || uploadingImage}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 text-xs font-semibold disabled:opacity-60"
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>{form.id ? "Save Changes" : "Add Project"}</span>
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
