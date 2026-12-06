"use client";

import { useEffect, useState } from "react";
import { Save, Loader2, Image as ImageIcon } from "lucide-react";
import { useAdminAuth } from "@/components/admin/useAdminAuth";
import { BilingualField } from "@/components/admin/BilingualField";
import { MediaPickerModal } from "@/components/admin/MediaPickerModal";
import { DEFAULT_ABOUT } from "@/lib/data/defaults";
import type { AboutPageContent } from "@/lib/data/types";

export default function AdminAboutPage() {
  const { authFetch } = useAdminAuth();
  const [about, setAbout] = useState<AboutPageContent>(DEFAULT_ABOUT);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [pickerTarget, setPickerTarget] = useState<"hero" | "craft" | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await authFetch("/api/admin/content?collection=pages");
        const data = await res.json();
        const doc = data.items?.find((d: { id: string }) => d.id === "about");
        if (doc) setAbout({ ...DEFAULT_ABOUT, ...doc });
      } catch {
        // Fallback to default
      }
    })();
  }, [authFetch]);

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    try {
      await authFetch("/api/admin/content", {
        method: "POST",
        body: JSON.stringify({ collection: "pages", id: "about", data: about }),
      });
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            About Page Management
          </h1>
          <p className="text-sm text-slate-500">
            Manage history, mission, vision, philosophy, and studio imagery.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-5 py-2.5 text-xs uppercase tracking-wider"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          <span>Save & Publish</span>
        </button>
      </div>

      {saved && (
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs text-emerald-800">
          About page content saved.
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-sm font-semibold text-slate-900">Hero & Imagery</h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPickerTarget("hero")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
            >
              <ImageIcon className="h-3.5 w-3.5 text-amber-600" />
              <span>Hero Image</span>
            </button>
            <button
              type="button"
              onClick={() => setPickerTarget("craft")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
            >
              <ImageIcon className="h-3.5 w-3.5 text-amber-600" />
              <span>Craftsmanship Image</span>
            </button>
          </div>
        </div>

        <BilingualField
          label="Hero Title"
          value={about.heroTitle}
          onChange={(heroTitle) => setAbout({ ...about, heroTitle })}
        />
        <BilingualField
          label="Hero Subtitle"
          value={about.heroSubtitle}
          onChange={(heroSubtitle) => setAbout({ ...about, heroSubtitle })}
          multiline
        />
        <BilingualField
          label="History Title"
          value={about.historyTitle}
          onChange={(historyTitle) => setAbout({ ...about, historyTitle })}
        />
        <BilingualField
          label="History Body"
          value={about.historyBody}
          onChange={(historyBody) => setAbout({ ...about, historyBody })}
          multiline
        />
        <BilingualField
          label="Mission"
          value={about.missionBody}
          onChange={(missionBody) => setAbout({ ...about, missionBody })}
          multiline
        />
        <BilingualField
          label="Vision"
          value={about.visionBody}
          onChange={(visionBody) => setAbout({ ...about, visionBody })}
          multiline
        />
        <BilingualField
          label="Philosophy"
          value={about.philosophyBody}
          onChange={(philosophyBody) => setAbout({ ...about, philosophyBody })}
          multiline
        />
      </div>

      <MediaPickerModal
        open={pickerTarget !== null}
        onClose={() => setPickerTarget(null)}
        authFetch={authFetch}
        defaultCategory="about"
        onSelect={(url) => {
          if (pickerTarget === "hero") setAbout({ ...about, heroImage: url });
          if (pickerTarget === "craft")
            setAbout({ ...about, craftsmanshipImage: url });
        }}
      />
    </div>
  );
}
