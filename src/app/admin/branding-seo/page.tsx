"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { useAdminAuth } from "@/components/admin/useAdminAuth";
import { BilingualField } from "@/components/admin/BilingualField";
import { DEFAULT_SITE_SETTINGS } from "@/lib/data/defaults";
import type { SiteSettings } from "@/lib/data/types";

export default function AdminBrandingSeoPage() {
  const { authFetch } = useAdminAuth();
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await authFetch("/api/admin/content?collection=siteSettings");
        const data = await res.json();
        const doc = data.items?.find((d: { id: string }) => d.id === "global");
        if (doc) setSettings({ ...DEFAULT_SITE_SETTINGS, ...doc });
      } catch {
        // fallback
      }
    })();
  }, [authFetch]);

  const handleSave = async () => {
    setSaved(false);
    await authFetch("/api/admin/content", {
      method: "POST",
      body: JSON.stringify({
        collection: "siteSettings",
        id: "global",
        data: settings,
      }),
    });
    setSaved(true);
  };

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Branding, Appearance & Site Settings
          </h1>
          <p className="text-sm text-slate-500">
            Configure company identity, contact details, social links, and default theme.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center gap-2 rounded-lg bg-amber-500 text-slate-950 font-semibold px-5 py-2.5 text-xs uppercase tracking-wider"
        >
          <Save className="h-4 w-4" />
          <span>Save Settings</span>
        </button>
      </div>

      {saved && (
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs text-emerald-800">
          Site settings published.
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
        <BilingualField
          label="Company Name"
          value={settings.companyName}
          onChange={(companyName) => setSettings({ ...settings, companyName })}
        />
        <BilingualField
          label="Tagline"
          value={settings.tagline}
          onChange={(tagline) => setSettings({ ...settings, tagline })}
        />
        <BilingualField
          label="Office Address"
          value={settings.address}
          onChange={(address) => setSettings({ ...settings, address })}
        />
        <BilingualField
          label="Business Hours"
          value={settings.businessHours}
          onChange={(businessHours) =>
            setSettings({ ...settings, businessHours })
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Phone
            </label>
            <input
              type="text"
              value={settings.phone}
              onChange={(e) =>
                setSettings({ ...settings, phone: e.target.value })
              }
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              WhatsApp Number
            </label>
            <input
              type="text"
              value={settings.whatsapp}
              onChange={(e) =>
                setSettings({ ...settings, whatsapp: e.target.value })
              }
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Studio Email
            </label>
            <input
              type="email"
              value={settings.email}
              onChange={(e) =>
                setSettings({ ...settings, email: e.target.value })
              }
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Default Theme
            </label>
            <select
              value={settings.defaultTheme}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  defaultTheme: e.target.value as SiteSettings["defaultTheme"],
                })
              }
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            >
              <option value="light">Light Mode</option>
              <option value="dark">Dark Mode</option>
              <option value="system">System Preference</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Instagram URL
            </label>
            <input
              type="text"
              value={settings.socials.instagram || ""}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  socials: { ...settings.socials, instagram: e.target.value },
                })
              }
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
