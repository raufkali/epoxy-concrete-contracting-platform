"use client";

import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import {
  Plus,
  KeyRound,
  Trash2,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useAdminAuth } from "@/components/admin/useAdminAuth";
import { AdminModal } from "@/components/admin/AdminModal";

interface AccountItem {
  uid: string;
  email: string;
  displayName: string;
  role: "super_admin" | "editor";
  active: boolean;
  createdAt?: string;
}

export default function AdminAccountsPage() {
  const { authFetch, user } = useAdminAuth();
  const searchParams = useSearchParams();
  const [accounts, setAccounts] = useState<AccountItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Create Admin Modal
  const [createOpen, setCreateOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newRole, setNewRole] = useState<"super_admin" | "editor">("super_admin");
  const [creating, setCreating] = useState(false);

  // Reset Password Modal
  const [resetTarget, setResetTarget] = useState<AccountItem | null>(null);
  const [resetPassword, setResetPassword] = useState("");
  const [resetting, setResetting] = useState(false);

  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const loadAccounts = useCallback(async () => {
    try {
      const res = await authFetch("/api/admin/accounts");
      if (res.ok) {
        const data = await res.json();
        setAccounts(data.accounts || []);
      }
    } finally {
      setLoading(false);
    }
  }, [authFetch]);

  useEffect(() => {
    loadAccounts();
  }, [loadAccounts]);

  useEffect(() => {
    if (searchParams.get("new") === "1") {
      setCreateOpen(true);
    }
  }, [searchParams]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setFeedback(null);

    try {
      const res = await authFetch("/api/admin/accounts", {
        method: "POST",
        body: JSON.stringify({
          displayName: newName,
          email: newEmail,
          password: newPassword,
          role: newRole,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to create account.");
      }

      setAccounts((prev) => [...prev, data.account]);
      setCreateOpen(false);
      setNewName("");
      setNewEmail("");
      setNewPassword("");
      setNewRole("super_admin");
      setFeedback({
        type: "success",
        text: `Created administrator account for ${data.account.email}.`,
      });
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to create account.",
      });
    } finally {
      setCreating(false);
    }
  };

  const handleToggleActive = async (acc: AccountItem) => {
    setFeedback(null);
    const res = await authFetch("/api/admin/accounts", {
      method: "PATCH",
      body: JSON.stringify({ uid: acc.uid, active: !acc.active }),
    });
    const data = await res.json();
    if (!res.ok) {
      setFeedback({
        type: "error",
        text: data.error || "Unable to update account status.",
      });
      return;
    }

    setAccounts((prev) =>
      prev.map((a) => (a.uid === acc.uid ? { ...a, active: !acc.active } : a))
    );
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetTarget) return;
    setResetting(true);
    setFeedback(null);

    try {
      const res = await authFetch("/api/admin/accounts", {
        method: "PATCH",
        body: JSON.stringify({
          uid: resetTarget.uid,
          newPassword: resetPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to reset password.");
      }
      setResetTarget(null);
      setResetPassword("");
      setFeedback({
        type: "success",
        text: `Password updated for ${resetTarget.email}.`,
      });
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to reset password.",
      });
    } finally {
      setResetting(false);
    }
  };

  const handleDelete = async (acc: AccountItem) => {
    if (!confirm(`Delete administrator account "${acc.email}"?`)) return;
    setFeedback(null);
    const res = await authFetch(
      `/api/admin/accounts?uid=${encodeURIComponent(acc.uid)}`,
      { method: "DELETE" }
    );
    const data = await res.json();
    if (!res.ok) {
      setFeedback({
        type: "error",
        text: data.error || "Failed to delete account.",
      });
      return;
    }
    setAccounts((prev) => prev.filter((a) => a.uid !== acc.uid));
    setFeedback({
      type: "success",
      text: `Deleted account ${acc.email}.`,
    });
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Users & Accounts
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Create additional administrator accounts, manage passwords, and control access.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setFeedback(null);
            setCreateOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 text-xs font-medium transition-colors"
        >
          <Plus className="h-4 w-4 text-amber-400" />
          <span>Create Admin Account</span>
        </button>
      </div>

      {feedback && (
        <div
          className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-xs ${
            feedback.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-rose-50 border-rose-200 text-rose-800"
          }`}
        >
          {feedback.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900">
            Administrator Accounts ({accounts.length})
          </h2>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12 text-slate-500 text-sm gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Loading accounts...</span>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {accounts.map((acc) => {
              const isSelf =
                acc.uid === user?.uid ||
                acc.email.toLowerCase() === user?.email?.toLowerCase();

              return (
                <div
                  key={acc.uid}
                  className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-10 w-10 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                      <ShieldCheck className="h-5 w-5 text-amber-600" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {acc.displayName}
                        </p>
                        {isSelf && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-semibold">
                            You
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 truncate">
                        {acc.email} ·{" "}
                        <span className="capitalize">
                          {acc.role.replace("_", " ")}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={isSelf}
                      onClick={() => handleToggleActive(acc)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-colors disabled:opacity-60 ${
                        acc.active
                          ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                          : "bg-slate-200 text-slate-600 hover:bg-slate-300"
                      }`}
                    >
                      {acc.active ? "Active" : "Disabled"}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setResetTarget(acc);
                        setResetPassword("");
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 hover:bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700"
                    >
                      <KeyRound className="h-3.5 w-3.5" />
                      <span>Reset Password</span>
                    </button>

                    <button
                      type="button"
                      disabled={isSelf}
                      onClick={() => handleDelete(acc)}
                      aria-label="Delete account"
                      className="p-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Create Admin Account Modal */}
      <AdminModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create Administrator Account"
        subtitle="Add a new admin user who can sign in to this dashboard."
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Bilal Ahmed"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="admin@company.com"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Password *
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Min. 6 characters"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Role
              </label>
              <select
                value={newRole}
                onChange={(e) =>
                  setNewRole(e.target.value as "super_admin" | "editor")
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:border-amber-500 focus:outline-none"
              >
                <option value="super_admin">Super Admin</option>
                <option value="editor">Editor</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={creating}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 text-xs font-semibold disabled:opacity-60"
            >
              {creating && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>{creating ? "Creating..." : "Create Account"}</span>
            </button>
          </div>
        </form>
      </AdminModal>

      {/* Reset Password Modal */}
      <AdminModal
        open={Boolean(resetTarget)}
        onClose={() => setResetTarget(null)}
        title="Reset Account Password"
        subtitle={resetTarget ? `Set a new password for ${resetTarget.email}` : ""}
        maxWidth="max-w-md"
      >
        <form onSubmit={handleResetPassword} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              New Password *
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={resetPassword}
              onChange={(e) => setResetPassword(e.target.value)}
              placeholder="Min. 6 characters"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setResetTarget(null)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={resetting}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 text-xs font-semibold disabled:opacity-60"
            >
              {resetting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>{resetting ? "Updating..." : "Update Password"}</span>
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
