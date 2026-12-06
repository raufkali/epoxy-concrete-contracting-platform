"use client";

import { useEffect, useState, useCallback } from "react";
import { Upload, Trash2, Search, Loader2, AlertCircle } from "lucide-react";
import { useAdminAuth } from "@/components/admin/useAdminAuth";
import type { MediaAsset } from "@/lib/data/types";

const CATEGORIES: Array<MediaAsset["category"] | "all"> = [
  "all",
  "hero",
  "services",
  "projects",
  "about",
  "branding",
  "general",
];

export default function AdminMediaPage() {
  const { authFetch } = useAdminAuth();
  const [items, setItems] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [uploadCat, setUploadCat] = useState<MediaAsset["category"]>("projects");
  const [error, setError] = useState<string | null>(null);

  const loadMedia = useCallback(async () => {
    setLoading(true);
    try {
      const res = await authFetch("/api/admin/media");
      const data = await res.json();
      setItems(data.items || []);
    } catch {
      setError("Failed to load media library.");
    } finally {
      setLoading(false);
    }
  }, [authFetch]);

  useEffect(() => {
    loadMedia();
  }, [loadMedia]);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError(null);

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        setUploadProgress(`Uploading ${i + 1} of ${files.length}: ${file.name}`);

        const urlRes = await authFetch("/api/admin/media/upload-url", {
          method: "POST",
          body: JSON.stringify({
            filename: file.name,
            contentType: file.type || "application/octet-stream",
            size: file.size,
            category: uploadCat,
          }),
        });
        if (!urlRes.ok) throw new Error("Failed to authorize R2 upload");
        const { uploadUrl, publicUrl, key } = await urlRes.json();

        const putRes = await fetch(uploadUrl, {
          method: "PUT",
          headers: { "Content-Type": file.type || "application/octet-stream" },
          body: file,
        });
        if (!putRes.ok) throw new Error(`R2 upload failed for ${file.name}`);

        await authFetch("/api/admin/media", {
          method: "POST",
          body: JSON.stringify({
            key,
            url: publicUrl,
            filename: file.name,
            mimeType: file.type || "image/jpeg",
            size: file.size,
            category: uploadCat,
            alt: { en: file.name, ar: file.name },
          }),
        });
      }
      await loadMedia();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      setUploadProgress(null);
    }
  };

  const handleDelete = async (id: string) => {
    setError(null);
    const res = await authFetch(`/api/admin/media?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Unable to delete media");
      return;
    }
    setItems((prev) => prev.filter((m) => m.id !== id));
  };

  const filtered = items.filter((item) => {
    const matchCat = category === "all" || item.category === category;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      item.filename.toLowerCase().includes(q) ||
      item.alt?.en?.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">
          Cloudflare R2 Media Library
        </h1>
        <p className="text-sm text-slate-500">
          Centralized asset storage with R2 presigned uploads and usage-protected deletion.
        </p>
      </div>

      {/* Drag & Drop Upload Zone */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFiles(e.dataTransfer.files);
        }}
        className="rounded-xl border-2 border-dashed border-slate-300 bg-white p-8 text-center space-y-4"
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <select
            value={uploadCat}
            onChange={(e) =>
              setUploadCat(e.target.value as MediaAsset["category"])
            }
            className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
          >
            {CATEGORIES.filter((c) => c !== "all").map((c) => (
              <option key={c} value={c}>
                Category: {c}
              </option>
            ))}
          </select>

          <label className="inline-flex items-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 text-xs font-medium cursor-pointer">
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Upload className="h-4 w-4" />
            )}
            <span>Select or Drop Multiple Files</span>
            <input
              type="file"
              multiple
              accept="image/*,video/*,.pdf"
              className="hidden"
              disabled={uploading}
              onChange={(e) => handleFiles(e.target.files)}
            />
          </label>
        </div>

        {uploadProgress && (
          <p className="text-xs font-medium text-amber-700">{uploadProgress}</p>
        )}
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-lg bg-rose-50 border border-rose-200 px-4 py-3 text-xs text-rose-800">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-xs w-full">
          <Search className="h-4 w-4 text-slate-400 absolute top-1/2 -translate-y-1/2 left-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search filename or alt text..."
            className="w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-lg text-xs capitalize ${
                category === c
                  ? "bg-slate-900 text-white"
                  : "bg-white border border-slate-200 text-slate-600"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Media Grid */}
      {loading ? (
        <div className="py-16 text-center text-sm text-slate-500">
          Loading R2 media library...
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-16 text-center text-sm text-slate-500 bg-white rounded-xl border border-slate-200">
          No media assets match your filter.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col"
            >
              <div className="aspect-square bg-slate-100 relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.url}
                  alt={item.alt?.en || item.filename}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-800 truncate">
                    {item.filename}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">
                    {item.category} · {(item.size / 1024).toFixed(0)} KB
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => navigator.clipboard.writeText(item.url)}
                    className="text-[11px] text-amber-700 hover:underline"
                  >
                    Copy CDN URL
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="p-1 text-slate-400 hover:text-rose-600"
                    title="Delete"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
