"use client";

import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import {
  Plus,
  Trash2,
  Star,
  Upload,
  Loader2,
  CheckCircle2,
  Image as ImageIcon,
} from "lucide-react";
import { useAdminAuth } from "@/components/admin/useAdminAuth";
import { AdminModal } from "@/components/admin/AdminModal";
import type { GalleryCategory, GalleryPhoto } from "@/lib/data/gallery";

const CATEGORIES: Array<{ value: GalleryCategory; label: string }> = [
  { value: "concrete", label: "Concrete" },
  { value: "epoxy", label: "Epoxy" },
  { value: "industrial", label: "Industrial" },
];

export default function AdminGalleryPage() {
  const { authFetch } = useAdminAuth();
  const searchParams = useSearchParams();
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | GalleryCategory>("all");

  // Upload modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [titleEn, setTitleEn] = useState("");
  const [titleAr, setTitleAr] = useState("");
  const [category, setCategory] = useState<GalleryCategory>("concrete");
  const [featuredInCarousel, setFeaturedInCarousel] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const loadGallery = useCallback(async () => {
    try {
      const res = await authFetch("/api/admin/gallery");
      const data = await res.json();
      setPhotos(data.items || []);
    } finally {
      setLoading(false);
    }
  }, [authFetch]);

  useEffect(() => {
    loadGallery();
  }, [loadGallery]);

  useEffect(() => {
    if (searchParams.get("new") === "1") {
      setModalOpen(true);
    }
  }, [searchParams]);

  const resetModal = () => {
    setFile(null);
    setPreviewUrl("");
    setTitleEn("");
    setTitleAr("");
    setCategory("concrete");
    setFeaturedInCarousel(true);
  };

  const openUploadModal = () => {
    setFeedback(null);
    resetModal();
    setModalOpen(true);
  };

  const handleFileChange = (selectedFile: File | null) => {
    setFile(selectedFile);
    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = () => setPreviewUrl(String(reader.result || ""));
      reader.readAsDataURL(selectedFile);
      if (!titleEn) {
        const cleanName = selectedFile.name
          .replace(/\.[^.]+$/, "")
          .replace(/[-_]+/g, " ")
          .replace(/\b\w/g, (c) => c.toUpperCase());
        setTitleEn(cleanName);
      }
    } else {
      setPreviewUrl("");
    }
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !titleEn.trim()) return;

    setSubmitting(true);
    setFeedback(null);

    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "gallery");

      const uploadRes = await fetch("/api/admin/upload", {
        method: "POST",
        credentials: "include",
        body: fd,
      });
      const uploadData = await uploadRes.json();
      if (!uploadRes.ok) {
        throw new Error(uploadData.error || "Image upload failed.");
      }

      const saveRes = await authFetch("/api/admin/gallery", {
        method: "POST",
        body: JSON.stringify({
          src: uploadData.url,
          titleEn: titleEn.trim(),
          titleAr: titleAr.trim() || titleEn.trim(),
          category,
          featuredInCarousel,
        }),
      });
      const saveData = await saveRes.json();
      if (!saveRes.ok) {
        throw new Error(saveData.error || "Failed to save gallery photo.");
      }

      setPhotos((prev) => [saveData.item, ...prev]);
      setModalOpen(false);
      resetModal();
      setFeedback({
        type: "success",
        text: `Uploaded "${saveData.item.title.en}" to gallery.`,
      });
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Upload failed.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const toggleFeatured = async (photo: GalleryPhoto) => {
    const next = !photo.featuredInCarousel;
    const res = await authFetch("/api/admin/gallery", {
      method: "PATCH",
      body: JSON.stringify({ id: photo.id, featuredInCarousel: next }),
    });
    if (res.ok) {
      setPhotos((prev) =>
        prev.map((p) =>
          p.id === photo.id ? { ...p, featuredInCarousel: next } : p
        )
      );
    }
  };

  const handleDelete = async (photo: GalleryPhoto) => {
    if (!confirm(`Delete "${photo.title.en}" from gallery?`)) return;
    const res = await authFetch(
      `/api/admin/gallery?id=${encodeURIComponent(photo.id)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      setPhotos((prev) => prev.filter((p) => p.id !== photo.id));
      setFeedback({
        type: "success",
        text: `Removed "${photo.title.en}" from gallery.`,
      });
    }
  };

  const visiblePhotos =
    filter === "all" ? photos : photos.filter((p) => p.category === filter);

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Gallery</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Upload new site photographs and manage homepage carousel highlights.
          </p>
        </div>

        <button
          type="button"
          onClick={openUploadModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2.5 text-xs font-semibold transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Upload New Gallery Photo</span>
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

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {(["all", "concrete", "epoxy", "industrial"] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium capitalize transition-colors ${
              filter === cat
                ? "bg-slate-900 text-white"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {cat} (
            {cat === "all"
              ? photos.length
              : photos.filter((p) => p.category === cat).length}
            )
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16 text-slate-500 text-sm gap-2">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Loading gallery...</span>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {visiblePhotos.map((photo) => (
            <div
              key={photo.id}
              className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col shadow-xs"
            >
              <div className="relative aspect-[4/3] bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={photo.title?.en || "Gallery"}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-slate-950/75 text-white text-[10px] font-medium capitalize">
                  {photo.category}
                </span>
              </div>

              <div className="p-3 flex-1 flex flex-col justify-between gap-2">
                <p className="text-xs font-medium text-slate-900 line-clamp-1">
                  {photo.title?.en}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => toggleFeatured(photo)}
                    title="Toggle homepage carousel highlight"
                    className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                      photo.featuredInCarousel
                        ? "text-amber-600"
                        : "text-slate-400 hover:text-slate-700"
                    }`}
                  >
                    <Star
                      className={`h-3.5 w-3.5 ${
                        photo.featuredInCarousel ? "fill-amber-500" : ""
                      }`}
                    />
                    <span>{photo.featuredInCarousel ? "Featured" : "Standard"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(photo)}
                    aria-label="Delete photo"
                    className="p-1 rounded-md text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Gallery Modal */}
      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Upload New Gallery Photo"
        subtitle="Select an image from your device to add directly to the live website gallery."
      >
        <form onSubmit={handleUploadSubmit} className="space-y-4">
          <label className="block border-2 border-dashed border-slate-300 hover:border-amber-500 rounded-xl p-5 text-center cursor-pointer bg-slate-50 transition-colors">
            {previewUrl ? (
              <div className="space-y-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="mx-auto max-h-44 rounded-lg object-contain"
                />
                <p className="text-xs text-slate-600 font-medium">
                  {file?.name} (Click to change)
                </p>
              </div>
            ) : (
              <div className="space-y-2 py-4">
                <div className="mx-auto h-10 w-10 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
                  <ImageIcon className="h-5 w-5" />
                </div>
                <p className="text-xs font-medium text-slate-700">
                  Click to choose an image (JPG, PNG, WebP)
                </p>
                <p className="text-[11px] text-slate-400">Maximum size 10MB</p>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              required={!file}
              className="hidden"
              onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Photo Title (English) *
              </label>
              <input
                type="text"
                required
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder="e.g. Polished Warehouse Slab"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Photo Title (Arabic)
              </label>
              <input
                type="text"
                dir="rtl"
                value={titleAr}
                onChange={(e) => setTitleAr(e.target.value)}
                placeholder="اختياري"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as GalleryCategory)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:border-amber-500 focus:outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={featuredInCarousel}
              onChange={(e) => setFeaturedInCarousel(e.target.checked)}
              className="rounded border-slate-300 text-amber-500 focus:ring-amber-500"
            />
            <span>Feature in Homepage Gallery Carousel</span>
          </label>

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
              disabled={submitting || !file}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 text-xs font-semibold disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Upload className="h-3.5 w-3.5 text-amber-400" />
              )}
              <span>{submitting ? "Uploading..." : "Upload Photo"}</span>
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
