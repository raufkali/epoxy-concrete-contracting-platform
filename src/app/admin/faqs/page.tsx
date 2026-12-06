"use client";

import { useEffect, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import { useAdminAuth } from "@/components/admin/useAdminAuth";
import { BilingualField } from "@/components/admin/BilingualField";
import { DEFAULT_FAQS } from "@/lib/data/defaults";
import type { FaqItem } from "@/lib/data/types";

export default function AdminFaqsPage() {
  const { authFetch } = useAdminAuth();
  const [faqs, setFaqs] = useState<FaqItem[]>(DEFAULT_FAQS);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await authFetch("/api/admin/content?collection=faqs");
        const data = await res.json();
        if (data.items?.length) {
          setFaqs([...data.items].sort((a, b) => a.order - b.order));
        }
      } catch {
        // fallback
      }
    })();
  }, [authFetch]);

  const handleSave = async (faq: FaqItem) => {
    await authFetch("/api/admin/content", {
      method: "POST",
      body: JSON.stringify({ collection: "faqs", id: faq.id, data: faq }),
    });
    setMsg(`Saved FAQ #${faq.order}`);
  };

  const handleDelete = async (id: string) => {
    await authFetch(
      `/api/admin/content?collection=faqs&id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    setFaqs((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            FAQ Management
          </h1>
          <p className="text-sm text-slate-500">
            Edit, reorder, categorize, and translate frequently asked questions.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setFaqs((prev) => [
              ...prev,
              {
                id: `faq-${Date.now()}`,
                order: prev.length + 1,
                published: true,
                category: "general",
                question: { en: "New Question", ar: "سؤال جديد" },
                answer: { en: "", ar: "" },
              },
            ])
          }
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 text-white px-4 py-2 text-xs font-medium"
        >
          <Plus className="h-4 w-4" />
          <span>Add FAQ</span>
        </button>
      </div>

      {msg && (
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs text-emerald-800">
          {msg}
        </div>
      )}

      <div className="space-y-5">
        {faqs.map((faq, idx) => (
          <div
            key={faq.id}
            className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-xs">
                <select
                  value={faq.category}
                  onChange={(e) => {
                    const next = [...faqs];
                    next[idx] = {
                      ...faq,
                      category: e.target.value as FaqItem["category"],
                    };
                    setFaqs(next);
                  }}
                  className="rounded border border-slate-200 px-2.5 py-1.5"
                >
                  <option value="durability">Durability</option>
                  <option value="installation">Installation</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="pricing">Pricing</option>
                  <option value="general">General</option>
                </select>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={faq.published}
                    onChange={(e) => {
                      const next = [...faqs];
                      next[idx] = { ...faq, published: e.target.checked };
                      setFaqs(next);
                    }}
                  />
                  <span>Published</span>
                </label>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleDelete(faq.id)}
                  className="p-2 rounded-lg border border-rose-200 text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSave(faq)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 text-slate-950 font-semibold px-4 py-1.5 text-xs"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Save</span>
                </button>
              </div>
            </div>

            <BilingualField
              label="Question"
              value={faq.question}
              onChange={(question) => {
                const next = [...faqs];
                next[idx] = { ...faq, question };
                setFaqs(next);
              }}
            />
            <BilingualField
              label="Answer"
              value={faq.answer}
              onChange={(answer) => {
                const next = [...faqs];
                next[idx] = { ...faq, answer };
                setFaqs(next);
              }}
              multiline
              rows={2}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
