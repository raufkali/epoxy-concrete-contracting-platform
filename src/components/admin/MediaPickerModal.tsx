"use client";

import { useEffect, useState, useCallback } from "react";
import { X, Upload, Check, Loader2 } from "lucide-react";
import type { MediaAsset } from "@/lib/data/types";

interface MediaPickerModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
  authFetch: (url: string, options?: RequestInit) => Promise<Response>;
  defaultCategory?: MediaAsset["category"];
}

export function MediaPickerModal({
  open,
  onClose,
  onSelect,
  authFetch,
  defaultCategory = "general",
}: MediaPickerModalProps) {
  const [items, setItems] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadMedia = useCallback(async () => {
    setLoading(true);
    try {
      const res = await authFetch("/api/admin/media");
      const data = await res.json();
      setItems(data.items || []);
    } catch {
      setError("Failed to load media library");
    } finally {
      setLoading(false);
    }
  }, [authFetch]);

  useEffect(() => {
    if (open) {
      loadMedia();
    }
  }, [open, loadMedia]);

  const handleUpload = async (file: File) => {
    setUploading(true);
    setError(null);
    try {
      const urlRes = await authFetch("/api/admin/media/upload-url", {
        method: "POST",
        body: JSON.stringify({
          filename: file.name,
          contentType: file.type || "application/octet-stream",
          size: file.size,
          category: defaultCategory,
        }),
      });
      if (!urlRes.ok) throw new Error("Failed to get presigned URL");
      const { uploadUrl, publicUrl, key } = await urlRes.json();

      const putRes = await fetch(uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": file.type || "application/octet-stream" },
        body: file,
      });
      if (!putRes.ok) throw new Error("Failed to upload to Cloudflare R2");

      await authFetch("/api/admin/media", {
        method: "POST",
        body: JSON.stringify({
          key,
          url: publicUrl,
          filename: file.name,
          mimeType: file.type || "image/jpeg",
          size: file.size,
          category: defaultCategory,
          alt: { en: file.name, ar: file.name },
        }),
      });

      await loadMedia();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Select or Upload Media (Cloudflare R2)
            </h3>
            <p className="text-xs text-slate-500">
              Choose an existing asset or upload directly to Cloudflare R2.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 border-b border-slate-200 flex items-center justify-between gap-4 bg-slate-50">
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium cursor-pointer hover:bg-slate-800">
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Upload className="h-4 w-4" />
            )}
            <span>{uploading ? "Uploading to R2..." : "Upload New Image"}</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={uploading}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleUpload(file);
              }}
            />
          </label>
          {error && <p className="text-xs text-rose-600">{error}</p>}
        </div>

        <div className="p-5 overflow-y-auto flex-1">
          {loading ? (
            <div className="py-12 text-center text-sm text-slate-500">
              Loading media assets...
            </div>
          ) : items.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500">
              No media uploaded to R2 yet. Upload an image above to get started.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelect(item.url);
                    onClose();
                  }}
                  className="group relative aspect-square rounded-lg overflow-hidden border border-slate-200 hover:border-amber-500 bg-slate-100 text-left"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.url}
                    alt={item.alt?.en || item.filename}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 bg-amber-500 text-slate-950 p-1.5 rounded-full">
                      <Check className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="absolute bottom-0 inset-x-0 bg-black/60 px-2 py-1 text-[10px] text-white truncate">
                    {item.filename}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
