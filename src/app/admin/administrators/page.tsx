"use client";

import { useEffect, useState } from "react";
import { useAdminAuth } from "@/components/admin/useAdminAuth";
import type { AdminUser, AuditLog } from "@/lib/data/types";

export default function AdminAdministratorsPage() {
  const { authFetch } = useAdminAuth();
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [logs, setLogs] = useState<AuditLog[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const [adRes, logRes] = await Promise.all([
          authFetch("/api/admin/content?collection=administrators"),
          authFetch("/api/admin/content?collection=auditLogs"),
        ]);
        const adData = await adRes.json();
        const logData = await logRes.json();
        setAdmins(adData.items || []);
        const sortedLogs = [...(logData.items || [])].sort(
          (a: AuditLog, b: AuditLog) =>
            (b.timestamp || "").localeCompare(a.timestamp || "")
        );
        setLogs(sortedLogs.slice(0, 25));
      } catch {
        // fallback
      }
    })();
  }, [authFetch]);

  const toggleActive = async (admin: AdminUser) => {
    await authFetch("/api/admin/content", {
      method: "POST",
      body: JSON.stringify({
        collection: "administrators",
        id: admin.uid,
        data: { active: !admin.active },
      }),
    });
    setAdmins((prev) =>
      prev.map((a) =>
        a.uid === admin.uid ? { ...a, active: !admin.active } : a
      )
    );
  };

  return (
    <div className="space-y-8 max-w-5xl">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">
          Administrators & Audit Logs
        </h1>
        <p className="text-sm text-slate-500">
          Manage authorized Firebase administrators and review CMS activity.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="text-sm font-semibold text-slate-900">
            Authorized Administrators
          </h2>
        </div>
        <div className="divide-y divide-slate-100">
          {admins.length === 0 ? (
            <div className="p-6 text-xs text-slate-500">
              No administrator records found in Firestore yet.
            </div>
          ) : (
            admins.map((a) => (
              <div
                key={a.uid}
                className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {a.displayName} ({a.email})
                  </p>
                  <p className="text-xs text-slate-500">
                    Role: {a.role} · UID: {a.uid}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleActive(a)}
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    a.active
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {a.active ? "Active" : "Disabled"}
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="text-sm font-semibold text-slate-900">
            Recent Audit Logs
          </h2>
        </div>
        <div className="divide-y divide-slate-100">
          {logs.length === 0 ? (
            <div className="p-6 text-xs text-slate-500">No audit events recorded yet.</div>
          ) : (
            logs.map((log) => (
              <div
                key={log.id}
                className="px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div>
                  <span className="font-semibold text-slate-800">
                    {log.actorEmail}
                  </span>{" "}
                  performed{" "}
                  <span className="text-amber-700 font-medium">{log.action}</span>{" "}
                  on <span className="font-mono">{log.collection}</span>
                  {log.documentId ? `/${log.documentId}` : ""}
                </div>
                <span className="text-slate-400">
                  {new Date(log.timestamp).toLocaleString()}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
