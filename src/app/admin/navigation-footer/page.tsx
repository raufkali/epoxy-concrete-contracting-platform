"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { useAdminAuth } from "@/components/admin/useAdminAuth";
import { BilingualField } from "@/components/admin/BilingualField";
import { DEFAULT_FOOTER, DEFAULT_NAVIGATION } from "@/lib/data/defaults";
import type { FooterConfig, NavigationItem } from "@/lib/data/types";

export default function AdminNavigationFooterPage() {
  const { authFetch } = useAdminAuth();
  const [navItems, setNavItems] = useState<NavigationItem[]>(DEFAULT_NAVIGATION);
  const [footer, setFooter] = useState<FooterConfig>(DEFAULT_FOOTER);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [navRes, secRes] = await Promise.all([
          authFetch("/api/admin/content?collection=navigation"),
          authFetch("/api/admin/content?collection=sections"),
        ]);
        const navData = await navRes.json();
        const secData = await secRes.json();
        if (navData.items?.length) {
          setNavItems([...navData.items].sort((a, b) => a.order - b.order));
        }
        const fDoc = secData.items?.find((d: { id: string }) => d.id === "footer");
        if (fDoc) setFooter({ ...DEFAULT_FOOTER, ...fDoc });
      } catch {
        // fallback
      }
    })();
  }, [authFetch]);

  const handleSaveAll = async () => {
    await Promise.all([
      ...navItems.map((item) =>
        authFetch("/api/admin/content", {
          method: "POST",
          body: JSON.stringify({
            collection: "navigation",
            id: item.id,
            data: item,
          }),
        })
      ),
      authFetch("/api/admin/content", {
        method: "POST",
        body: JSON.stringify({
          collection: "sections",
          id: "footer",
          data: footer,
        }),
      }),
    ]);
    setMsg("Navigation & Footer updated.");
  };

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Navigation & Footer Management
          </h1>
          <p className="text-sm text-slate-500">
            Manage top bar navigation items and architectural footer content.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSaveAll}
          className="inline-flex items-center gap-2 rounded-lg bg-amber-500 text-slate-950 font-semibold px-5 py-2.5 text-xs uppercase tracking-wider"
        >
          <Save className="h-4 w-4" />
          <span>Save All</span>
        </button>
      </div>

      {msg && (
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs text-emerald-800">
          {msg}
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="text-sm font-semibold text-slate-900">
          Navigation Links
        </h2>
        {navItems.map((item, idx) => (
          <div
            key={item.id}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center border-b border-slate-100 pb-3"
          >
            <input
              type="text"
              value={item.label.en}
              onChange={(e) => {
                const next = [...navItems];
                next[idx] = {
                  ...item,
                  label: { ...item.label, en: e.target.value },
                };
                setNavItems(next);
              }}
              className="sm:col-span-3 rounded-lg border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              type="text"
              dir="rtl"
              value={item.label.ar}
              onChange={(e) => {
                const next = [...navItems];
                next[idx] = {
                  ...item,
                  label: { ...item.label, ar: e.target.value },
                };
                setNavItems(next);
              }}
              className="sm:col-span-3 rounded-lg border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={item.href}
              onChange={(e) => {
                const next = [...navItems];
                next[idx] = { ...item, href: e.target.value };
                setNavItems(next);
              }}
              className="sm:col-span-4 rounded-lg border border-slate-200 px-3 py-2 text-xs"
            />
            <label className="sm:col-span-2 flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={item.visible}
                onChange={(e) => {
                  const next = [...navItems];
                  next[idx] = { ...item, visible: e.target.checked };
                  setNavItems(next);
                }}
              />
              <span>Visible</span>
            </label>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <h2 className="text-sm font-semibold text-slate-900">Footer Content</h2>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Oversized Wordmark
          </label>
          <input
            type="text"
            value={footer.wordmark}
            onChange={(e) => setFooter({ ...footer, wordmark: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <BilingualField
          label="Closing Statement"
          value={footer.closingStatement}
          onChange={(closingStatement) =>
            setFooter({ ...footer, closingStatement })
          }
          multiline
          rows={2}
        />
        <BilingualField
          label="Copyright Text"
          value={footer.copyrightText}
          onChange={(copyrightText) => setFooter({ ...footer, copyrightText })}
        />
      </div>
    </div>
  );
}
