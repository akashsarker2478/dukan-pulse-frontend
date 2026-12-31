"use client";

import { useEffect } from "react";

import { useAuthStore } from "@/stores/auth-store";
import type { AuthApiResponse } from "@/types/auth";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const setUser = useAuthStore((state) => state.setUser);
  const setSelectedStore = useAuthStore(
    (state) => state.setSelectedStore,
  );
  const clearUser = useAuthStore((state) => state.clearUser);
  const setLoading = useAuthStore((state) => state.setLoading);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUser() {
      try {
        setLoading(true);

        let response = await fetch("/api/auth/me", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
          signal: controller.signal,
        });

        // Access Token Expire হলে Refresh Token ব্যবহার
        if (response.status === 401) {
          const refreshResponse = await fetch(
            "/api/auth/refresh-token",
            {
              method: "POST",
              credentials: "include",
              cache: "no-store",
              signal: controller.signal,
            },
          );

          const refreshResult = await refreshResponse.json();

          if (!refreshResponse.ok || !refreshResult.success) {
            clearUser();
            return;
          }

          // নতুন Cookie পাওয়ার পর আবার User তথ্য আনা
          response = await fetch("/api/auth/me", {
            method: "GET",
            credentials: "include",
            cache: "no-store",
            signal: controller.signal,
          });
        }

        if (!response.ok) {
          clearUser();
          return;
        }

        const result: AuthApiResponse = await response.json();

        if (!result.success || !result.data) {
          clearUser();
          return;
        }

        const user = result.data;

        setUser(user);

        // Merchant-এর প্রথম Active Store নির্বাচন
        if (user.role === "MERCHANT") {
          const selectedStore =
            user.ownedStores?.find(
              (store) => store.status === "ACTIVE",
            ) ??
            user.ownedStores?.[0] ??
            null;

          if (selectedStore) {
            setSelectedStore(selectedStore);
          }
        }

        // Staff-এর নিজের Store নির্বাচন
        if (user.role === "STAFF" && user.store) {
          setSelectedStore(user.store);
        }
      } catch (error) {
        if (
          error instanceof Error &&
          error.name === "AbortError"
        ) {
          return;
        }

        clearUser();
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadUser();

    return () => {
      controller.abort();
    };
  }, [setUser, setSelectedStore, clearUser, setLoading]);

  return <>{children}</>;
}