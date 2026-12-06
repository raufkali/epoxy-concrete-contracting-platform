"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Save, Image as ImageIcon, Eye, EyeOff } from "lucide-react";
import { useAdminAuth } from "@/components/admin/useAdminAuth";
import { BilingualField } from "@/components/admin/BilingualField";
import { MediaPickerModal } from "@/components/admin/MediaPickerModal";
import { DEFAULT_SERVICES } from "@/lib/data/defaults";
import type { ServiceItem } from "@/lib/data/types";

export default function AdminServicesPage() {
  const { authFetch } = useAdminAuth();
  const [services, setServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const [selected, setSelected] = useState<ServiceItem | null>(null);
  const [pickerField, setPickerField] = useState<"heroImage" | "previewImage" | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const load = async () => {
    try {
      const res = await authFetch("/api/admin/content?collection=services");
      const data = await res.json();
      if (data.items?.length) {
        const sorted = [...data.items].sort((a, b) => a.order - b.order);
        setServices(sorted);
        setSelected(sorted[0]);
      } else {
        setSelected(DEFAULT_SERVICES[0]);
      }
    } catch {
      setSelected(DEFAULT_SERVICES[0]);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSave = async () => {
    if (!selected) return;
    setMsg(null);
    await authFetch("/api/admin/content", {
      method: "POST",
      body: JSON.stringify({
        collection: "services",
        id: selected.id,
        data: selected,
      }),
    });
    setServices((prev) =>
      prev.map((s) => (s.id === selected.id ? selected : s))
    );
    setMsg(`Saved "${selected.title.en}"`);
  };

  const handleAdd = () => {
    const id = `svc-${Date.now()}`;
    const newItem: ServiceItem = {
      ...DEFAULT_SERVICES[0],
      id,
      slug: `new-service-${Date.now()}`,
      order: services.length + 1,
      published: false,
      title: { en: "New Service System", ar: "نظام خدمة جديد" },
    };
    setServices((prev) => [...prev, newItem]);
    setSelected(newItem);
  };

  const handleDelete = async (id: string) => {
    await authFetch(`/api/admin/content?collection=services&id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const remaining = services.filter((s) => s.id !== id);
    setServices(remaining);
    setSelected(remaining[0] || null);
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Services Management
          </h1>
          <p className="text-sm text-slate-500">
            Create, edit, reorder, and publish architectural surface systems.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 text-white px-4 py-2 text-xs font-medium"
        >
          <Plus className="h-4 w-4" />
          <span>Add Service</span>
        </button>
      </div>

      {msg && (
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs text-emerald-800">
          {msg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-white divide-y divide-slate-100 self-start">
          {services.map((svc) => (
            <button
              key={svc.id}
              type="button"
              onClick={() => setSelected(svc)}
              className={`w-full px-4 py-3 text-left flex items-center justify-between ${
                selected?.id === svc.id ? "bg-amber-50" : "hover:bg-slate-50"
              }`}
            >
              <div>
                <p className="text-sm font-medium text-slate-900">
                  {svc.title.en}
                </p>
                <p className="text-[11px] text-slate-400">
                  Order #{svc.order} · {svc.published ? "Published" : "Draft"}
                </p>
              </div>
              {svc.published ? (
                <Eye className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <EyeOff className="h-3.5 w-3.5 text-slate-400" />
              )}
            </button>
          ))}
        </div>

        {selected && (
          <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-white p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={selected.published}
                    onChange={(e) =>
                      setSelected({ ...selected, published: e.target.checked })
                    }
                  />
                  <span>Published</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-medium">
                  <span>Order:</span>
                  <input
                    type="number"
                    value={selected.order}
                    onChange={(e) =>
                      setSelected({ ...selected, order: Number(e.target.value) })
                    }
                    className="w-16 rounded border border-slate-200 px-2 py-1 text-xs"
                  />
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
                  <span>Save Service</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                URL Slug
              </label>
              <input
                type="text"
                value={selected.slug}
                onChange={(e) => setSelected({ ...selected, slug: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </div>

            <BilingualField
              label="Service Title"
              value={selected.title}
              onChange={(title) => setSelected({ ...selected, title })}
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
              label="Overview"
              value={selected.overview}
              onChange={(overview) => setSelected({ ...selected, overview })}
              multiline
            />
            <BilingualField
              label="Materials & Techniques"
              value={selected.materialsAndTechniques}
              onChange={(materialsAndTechniques) =>
                setSelected({ ...selected, materialsAndTechniques })
              }
              multiline
            />
            <BilingualField
              label="Maintenance Info"
              value={selected.maintenanceInfo}
              onChange={(maintenanceInfo) =>
                setSelected({ ...selected, maintenanceInfo })
              }
              multiline
              rows={2}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Hero Image URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={selected.heroImage}
                    onChange={(e) =>
                      setSelected({ ...selected, heroImage: e.target.value })
                    }
                    className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setPickerField("heroImage")}
                    className="px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50"
                  >
                    <ImageIcon className="h-4 w-4 text-amber-600" />
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Preview Image URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={selected.previewImage}
                    onChange={(e) =>
                      setSelected({ ...selected, previewImage: e.target.value })
                    }
                    className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setPickerField("previewImage")}
                    className="px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50"
                  >
                    <ImageIcon className="h-4 w-4 text-amber-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <MediaPickerModal
        open={pickerField !== null}
        onClose={() => setPickerField(null)}
        authFetch={authFetch}
        defaultCategory="services"
        onSelect={(url) => {
          if (selected && pickerField) {
            setSelected({ ...selected, [pickerField]: url });
          }
        }}
      />
    </div>
  );
}
