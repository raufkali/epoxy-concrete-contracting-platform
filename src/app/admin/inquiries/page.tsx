"use client";

import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { useAdminAuth } from "@/components/admin/useAdminAuth";
import type { ContactInquiry } from "@/lib/data/types";

export default function AdminInquiriesPage() {
  const { authFetch } = useAdminAuth();
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await authFetch("/api/admin/content?collection=contactInquiries");
        const data = await res.json();
        const sorted = [...(data.items || [])].sort(
          (a: ContactInquiry, b: ContactInquiry) =>
            (b.createdAt || "").localeCompare(a.createdAt || "")
        );
        setInquiries(sorted);
      } finally {
        setLoading(false);
      }
    })();
  }, [authFetch]);

  const updateStatus = async (
    inq: ContactInquiry,
    status: ContactInquiry["status"]
  ) => {
    await authFetch("/api/admin/content", {
      method: "POST",
      body: JSON.stringify({
        collection: "contactInquiries",
        id: inq.id,
        data: { status },
      }),
    });
    setInquiries((prev) =>
      prev.map((item) => (item.id === inq.id ? { ...item, status } : item))
    );
  };

  const handleDelete = async (id: string) => {
    await authFetch(
      `/api/admin/content?collection=contactInquiries&id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    setInquiries((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">
          Contact Inquiries
        </h1>
        <p className="text-sm text-slate-500">
          Review project briefs submitted from the public website.
        </p>
      </div>

      {loading ? (
        <div className="p-8 text-sm text-slate-500">Loading inquiries...</div>
      ) : inquiries.length === 0 ? (
        <div className="p-12 text-center text-sm text-slate-500 bg-white rounded-xl border border-slate-200">
          No inquiries received yet.
        </div>
      ) : (
        <div className="space-y-4">
          {inquiries.map((inq) => (
            <div
              key={inq.id}
              className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    {inq.fullName}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {inq.email} · {inq.phone} · {inq.location}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <select
                    value={inq.status}
                    onChange={(e) =>
                      updateStatus(
                        inq,
                        e.target.value as ContactInquiry["status"]
                      )
                    }
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium"
                  >
                    <option value="new">New</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="quoted">Quoted</option>
                    <option value="archived">Archived</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => handleDelete(inq.id)}
                    className="p-2 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs bg-slate-50 p-3 rounded-lg">
                <div>
                  <span className="text-slate-400 block">Required System</span>
                  <span className="font-medium text-slate-800">{inq.service}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Estimated Size</span>
                  <span className="font-medium text-slate-800">
                    {inq.estimatedSize}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Submitted</span>
                  <span className="font-medium text-slate-800">
                    {new Date(inq.createdAt).toLocaleString()}
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">
                {inq.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
