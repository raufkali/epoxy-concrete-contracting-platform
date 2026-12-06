"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";

export interface AdminSessionUser {
  uid: string;
  email: string;
  displayName?: string;
}

export function useAdminAuth() {
  const [user, setUser] = useState<AdminSessionUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<"super_admin" | "editor" | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/verify", {
          credentials: "include",
          cache: "no-store",
        });
        if (!active) return;

        if (!res.ok) {
          setUser(null);
          setRole(null);
          if (pathname !== "/admin/login") {
            router.replace("/admin/login");
          }
        } else {
          const data = await res.json();
          setUser(data.user);
          setRole(data.role || "super_admin");
        }
      } catch {
        if (active && pathname !== "/admin/login") {
          router.replace("/admin/login");
        }
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [pathname, router]);

  const authFetch = useCallback(
    async (url: string, options: RequestInit = {}) => {
      return fetch(url, {
        ...options,
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          ...(options.headers || {}),
        },
      });
    },
    []
  );

  const logout = useCallback(async () => {
    await fetch("/api/admin/logout", {
      method: "POST",
      credentials: "include",
    });
    setUser(null);
    setRole(null);
    router.replace("/admin/login");
  }, [router]);

  return { user, role, loading, authFetch, logout };
}
