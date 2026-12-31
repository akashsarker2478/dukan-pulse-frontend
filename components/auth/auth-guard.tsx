
"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

import { useAuthStore } from "@/stores/auth-store";
import type { UserRole } from "@/types/auth";

const dashboardRoutes: Record<UserRole, string> = {
  MERCHANT: "/merchant",
  STAFF: "/staff",
  SUPER_ADMIN: "/super-admin",
};

const routeRoles: Record<string, UserRole> = {
  "/merchant": "MERCHANT",
  "/staff": "STAFF",
  "/super-admin": "SUPER_ADMIN",
};

export default function AuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const user = useAuthStore((state) => state.user);
  const isLoading = useAuthStore((state) => state.isLoading);

  const expectedRole = Object.entries(routeRoles).find(
    ([route]) => pathname.startsWith(route),
  )?.[1];

  useEffect(() => {
    if (isLoading) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    if (expectedRole && user.role !== expectedRole) {
      router.replace(dashboardRoutes[user.role]);
    }
  }, [user, isLoading, expectedRole, router]);

  if (isLoading || !user) {
    return null;
  }

  if (expectedRole && user.role !== expectedRole) {
    return null;
  }

  return <>{children}</>;
}
