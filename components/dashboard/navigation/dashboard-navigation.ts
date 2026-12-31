
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Tags,
  ClipboardList,
  Wallet,
  Users,
  Settings,
  Store,
  Building2,
  type LucideIcon,
} from "lucide-react";

import type { UserRole } from "@/types/auth";

export interface NavigationItem {
  label: keyof DashboardNavigationTranslations;
  href: string;
  icon: LucideIcon;
}

type DashboardNavigationTranslations = {
  overview: string;
  newSale: string;
  products: string;
  categories: string;
  orders: string;
  dueCollection: string;
  staff: string;
  storeSettings: string;
  merchants: string;
  stores: string;
  platformSettings: string;
};

export const dashboardNavigation: Record<
  UserRole,
  NavigationItem[]
> = {
  MERCHANT: [
    { label: "overview", href: "/merchant", icon: LayoutDashboard },
    { label: "newSale", href: "/merchant/pos", icon: ShoppingCart },
    { label: "products", href: "/merchant/products", icon: Package },
    { label: "categories", href: "/merchant/categories", icon: Tags },
    { label: "orders", href: "/merchant/orders", icon: ClipboardList },
    { label: "dueCollection", href: "/merchant/dues", icon: Wallet },
    { label: "staff", href: "/merchant/staff", icon: Users },
    { label: "storeSettings", href: "/merchant/settings", icon: Settings },
  ],

  STAFF: [
    { label: "overview", href: "/staff", icon: LayoutDashboard },
    { label: "newSale", href: "/staff/pos", icon: ShoppingCart },
    { label: "products", href: "/staff/products", icon: Package },
    { label: "orders", href: "/staff/orders", icon: ClipboardList },
    { label: "dueCollection", href: "/staff/dues", icon: Wallet },
  ],

  SUPER_ADMIN: [
    { label: "overview", href: "/super-admin", icon: LayoutDashboard },
    { label: "merchants", href: "/super-admin/merchants", icon: Users },
    { label: "stores", href: "/super-admin/stores", icon: Store },
    {
      label: "platformSettings",
      href: "/super-admin/settings",
      icon: Building2,
    },
  ],
};
