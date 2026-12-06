"use client";

import { useEffect, useState } from "react";
import { Save, Image as ImageIcon, Loader2, ArrowUp, ArrowDown } from "lucide-react";
import { useAdminAuth } from "@/components/admin/useAdminAuth";
import { BilingualField } from "@/components/admin/BilingualField";
import { MediaPickerModal } from "@/components/admin/MediaPickerModal";
import {
  DEFAULT_HERO,
  DEFAULT_HOMEPAGE_ORDER,
  DEFAULT_WHO_WE_ARE,
} from "@/lib/data/defaults";
import type {
  HeroSectionConfig,
  HomepageSectionOrder,
  WhoWeAreConfig,
} from "@/lib/data/types";

export default function AdminHomepagePage() {
  const { authFetch } = useAdminAuth();
  const [hero, setHero] = useState<HeroSectionConfig>(DEFAULT_HERO);
  const [whoWeAre, setWhoWeAre] = useState<WhoWeAreConfig>(DEFAULT_WHO_WE_ARE);
  const [order, setOrder] = useState<HomepageSectionOrder[]>(DEFAULT_HOMEPAGE_ORDER);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [pickerTarget, setPickerTarget] = useState<"hero" | "whoWeAre" | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [secRes, pageRes] = await Promise.all([
          authFetch("/api/admin/content?collection=sections"),
          authFetch("/api/admin/content?collection=pages"),
        ]);
        const secData = await secRes.json();
        const pageData = await pageRes.json();
        const heroDoc = secData.items?.find((d: { id: string }) => d.id === "hero");
        const whoDoc = secData.items?.find((d: { id: string }) => d.id === "whoWeAre");
        const homeDoc = pageData.items?.find((d: { id: string }) => d.id === "homepage");

        if (heroDoc) setHero({ ...DEFAULT_HERO, ...heroDoc });
        if (whoDoc) setWhoWeAre({ ...DEFAULT_WHO_WE_ARE, ...whoDoc });
        if (homeDoc?.items) setOrder(homeDoc.items);
      } catch {
        // Fallback to defaults
      }
    })();
  }, [authFetch]);

  const moveSection = (index: number, dir: -1 | 1) => {
    const next = [...order];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setOrder(next.map((item, idx) => ({ ...item, order: idx + 1 })));
  };

  const handleSave = async () => {
    setSaving(true);
    setSavedMsg(null);
    try {
      await Promise.all([
        authFetch("/api/admin/content", {
          method: "POST",
          body: JSON.stringify({ collection: "sections", id: "hero", data: hero }),
        }),
        authFetch("/api/admin/content", {
          method: "POST",
          body: JSON.stringify({
            collection: "sections",
            id: "whoWeAre",
            data: whoWeAre,
          }),
        }),
        authFetch("/api/admin/content", {
          method: "POST",
          body: JSON.stringify({
            collection: "pages",
            id: "homepage",
            data: { items: order },
          }),
        }),
      ]);
      setSavedMsg("Homepage configuration published.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Homepage Management
          </h1>
          <p className="text-sm text-slate-500">
            Edit Hero, Who We Are, and section ordering & visibility.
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

      {savedMsg && (
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs text-emerald-800">
          {savedMsg}
        </div>
      )}

      {/* Section Ordering & Toggles */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="text-sm font-semibold text-slate-900">
          Section Order & Visibility
        </h2>
        <div className="divide-y divide-slate-100">
          {order.map((sec, idx) => (
            <div key={sec.id} className="py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={sec.enabled}
                  onChange={(e) => {
                    const next = [...order];
                    next[idx] = { ...sec, enabled: e.target.checked };
                    setOrder(next);
                  }}
                />
                <span className="text-sm font-medium capitalize text-slate-800">
                  {sec.id}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveSection(idx, -1)}
                  className="p-1.5 rounded hover:bg-slate-100 text-slate-500"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => moveSection(idx, 1)}
                  className="p-1.5 rounded hover:bg-slate-100 text-slate-500"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hero Section Editor */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-base font-semibold text-slate-900">
            01 — Cinematic Hero
          </h2>
          <button
            type="button"
            onClick={() => setPickerTarget("hero")}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium hover:bg-slate-50"
          >
            <ImageIcon className="h-4 w-4 text-amber-600" />
            <span>Change Hero Image</span>
          </button>
        </div>

        <BilingualField
          label="Introductory Label"
          value={hero.label}
          onChange={(label) => setHero({ ...hero, label })}
        />
        <BilingualField
          label="Heading Line 1"
          value={hero.headingLine1}
          onChange={(headingLine1) => setHero({ ...hero, headingLine1 })}
        />
        <BilingualField
          label="Heading Line 2 (Gold Accent)"
          value={hero.headingLine2}
          onChange={(headingLine2) => setHero({ ...hero, headingLine2 })}
        />
        <BilingualField
          label="Supporting Description"
          value={hero.description}
          onChange={(description) => setHero({ ...hero, description })}
          multiline
        />
        <BilingualField
          label="CTA Button Text"
          value={hero.ctaText}
          onChange={(ctaText) => setHero({ ...hero, ctaText })}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Image URL
            </label>
            <input
              type="text"
              value={hero.imageUrl}
              onChange={(e) => setHero({ ...hero, imageUrl: e.target.value })}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Overlay Opacity ({hero.overlayOpacity})
            </label>
            <input
              type="range"
              min={0.1}
              max={0.85}
              step={0.05}
              value={hero.overlayOpacity}
              onChange={(e) =>
                setHero({ ...hero, overlayOpacity: Number(e.target.value) })
              }
              className="w-full mt-2"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Text Alignment
            </label>
            <select
              value={hero.alignment}
              onChange={(e) =>
                setHero({
                  ...hero,
                  alignment: e.target.value as HeroSectionConfig["alignment"],
                })
              }
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            >
              <option value="left">Left / Start</option>
              <option value="center">Center</option>
              <option value="right">Right / End</option>
            </select>
          </div>
        </div>
      </div>

      {/* Who We Are Editor */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-base font-semibold text-slate-900">
            02 — Who We Are
          </h2>
          <button
            type="button"
            onClick={() => setPickerTarget("whoWeAre")}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium hover:bg-slate-50"
          >
            <ImageIcon className="h-4 w-4 text-amber-600" />
            <span>Change Section Image</span>
          </button>
        </div>

        <BilingualField
          label="Heading"
          value={whoWeAre.heading}
          onChange={(heading) => setWhoWeAre({ ...whoWeAre, heading })}
        />
        <BilingualField
          label="Introduction"
          value={whoWeAre.introduction}
          onChange={(introduction) => setWhoWeAre({ ...whoWeAre, introduction })}
          multiline
        />
        <BilingualField
          label="Philosophy"
          value={whoWeAre.philosophy}
          onChange={(philosophy) => setWhoWeAre({ ...whoWeAre, philosophy })}
          multiline
        />
        <BilingualField
          label="Craftsmanship Note"
          value={whoWeAre.craftsmanshipNote}
          onChange={(craftsmanshipNote) =>
            setWhoWeAre({ ...whoWeAre, craftsmanshipNote })
          }
        />
      </div>

      <MediaPickerModal
        open={pickerTarget !== null}
        onClose={() => setPickerTarget(null)}
        authFetch={authFetch}
        defaultCategory={pickerTarget === "hero" ? "hero" : "about"}
        onSelect={(url) => {
          if (pickerTarget === "hero") setHero({ ...hero, imageUrl: url });
          if (pickerTarget === "whoWeAre")
            setWhoWeAre({ ...whoWeAre, imageUrl: url });
        }}
      />
    </div>
  );
}
