
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowDownAZ,
  ArrowUpAZ,
  Building2,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  Phone,
  RefreshCw,
  Search,
  Store as StoreIcon,
  UserRound,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";

import { useLanguageStore } from "@/stores/language-store";
import type {
  AdminStatus,
  AdminStoresApiResponse,
  AdminStoreWithOwner,
  StoreStatus,
} from "@/types/admin";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type StatusFilter = "ALL" | StoreStatus;

type SortOption = "NEWEST" | "OLDEST" | "NAME_ASC" | "NAME_DESC";

interface StatusBadgeProps {
  status: AdminStatus | StoreStatus;
  isBn: boolean;
}

function StatusBadge({ status, isBn }: StatusBadgeProps) {
  const styles = {
    ACTIVE: "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-400",
    PENDING: "bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-400",
    BLOCKED: "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-500/10 dark:text-red-400",
  };

  const labels = {
    ACTIVE: isBn ? "সক্রিয়" : "Active",
    PENDING: isBn ? "অনুমোদনের অপেক্ষায়" : "Pending",
    BLOCKED: isBn ? "ব্লক করা" : "Blocked",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}

const businessTypeLabels: Record<
  AdminStoreWithOwner["businessType"],
  { bn: string; en: string }
> = {
  GROCERY: { bn: "মুদি দোকান", en: "Grocery" },
  PHARMACY: { bn: "ফার্মেসি", en: "Pharmacy" },
  COSMETICS: { bn: "কসমেটিকস", en: "Cosmetics" },
  HARDWARE: { bn: "হার্ডওয়্যার", en: "Hardware" },
  ELECTRONICS: { bn: "ইলেকট্রনিক্স", en: "Electronics" },
  CLOTHING: { bn: "পোশাক", en: "Clothing" },
  OTHER: { bn: "অন্যান্য", en: "Other" },
};

function formatDate(date: string, isBn: boolean) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "-";
  }

  return new Intl.DateTimeFormat(isBn ? "bn-BD" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
}

export default function StoreManagement() {
  const language = useLanguageStore((state) => state.language);
  const isBn = language === "bn";

  const [stores, setStores] = useState<AdminStoreWithOwner[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("ALL");
  const [sortOption, setSortOption] =
    useState<SortOption>("NEWEST");

  const [selectedStore, setSelectedStore] =
    useState<AdminStoreWithOwner | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  // Fetch all stores
  useEffect(() => {
    const controller = new AbortController();

    const fetchStores = async () => {
      try {
        setIsLoading(true);
        setError(false);

        const response = await fetch("/api/admin/stores", {
          method: "GET",
          cache: "no-store",
          signal: controller.signal,
        });

        const result: AdminStoresApiResponse = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to fetch stores");
        }

        setStores(result.data);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError(true);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchStores();

    return () => controller.abort();
  }, [retryCount]);

  // Summary counts
  const totalStores = stores.length;
  const activeStores = stores.filter(
    (store) => store.status === "ACTIVE",
  ).length;
  const pendingStores = stores.filter(
    (store) => store.status === "PENDING",
  ).length;
  const blockedStores = stores.filter(
    (store) => store.status === "BLOCKED",
  ).length;

  // Search, filter and sort
  const filteredStores = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    let result = stores.filter((store) => {
      const matchesStatus =
        statusFilter === "ALL" || store.status === statusFilter;

      const searchableText = [
        store.name,
        store.address ?? "",
        store.phone,
        store.businessType,
        store.owner.name,
        store.owner.email,
        store.owner.phone,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(search);

      return matchesStatus && matchesSearch;
    });

    result = [...result].sort((a, b) => {
      switch (sortOption) {
        case "OLDEST":
          return (
            new Date(a.createdAt).getTime() -
            new Date(b.createdAt).getTime()
          );

        case "NAME_ASC":
          return a.name.localeCompare(b.name);

        case "NAME_DESC":
          return b.name.localeCompare(a.name);

        case "NEWEST":
        default:
          return (
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
          );
      }
    });

    return result;
  }, [stores, searchTerm, statusFilter, sortOption]);

  // Update store status
  const handleStatusUpdate = async () => {
    if (!selectedStore || isUpdating) return;

    const newStatus: StoreStatus =
      selectedStore.status === "ACTIVE" ? "BLOCKED" : "ACTIVE";

    try {
      setIsUpdating(true);

      const response = await fetch(
        `/api/admin/stores/${selectedStore.id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: newStatus }),
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to update store status",
        );
      }

      toast.success(
        isBn
          ? "দোকানের Status সফলভাবে আপডেট হয়েছে"
          : "Store status updated successfully",
      );

      setSelectedStore(null);
      setRetryCount((prev) => prev + 1);
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : isBn
            ? "কিছু সমস্যা হয়েছে"
            : "Something went wrong",
      );
    } finally {
      setIsUpdating(false);
    }
  };

  const getActionLabel = (status: StoreStatus) => {
    if (status === "ACTIVE") {
      return isBn ? "ব্লক করুন" : "Block Store";
    }

    return status === "PENDING"
      ? isBn
        ? "অনুমোদন করুন"
        : "Approve Store"
      : isBn
        ? "সক্রিয় করুন"
        : "Activate Store";
  };

  const getDialogTitle = () => {
    if (!selectedStore) return "";

    return selectedStore.status === "ACTIVE"
      ? isBn
        ? "দোকানটি ব্লক করবেন?"
        : "Block this store?"
      : selectedStore.status === "PENDING"
        ? isBn
          ? "দোকানটি অনুমোদন করবেন?"
          : "Approve this store?"
        : isBn
          ? "দোকানটি সক্রিয় করবেন?"
          : "Activate this store?";
  };

  const getDialogDescription = () => {
    if (!selectedStore) return "";

    if (selectedStore.status === "ACTIVE") {
      return isBn
        ? "এই দোকানটি ব্লক করলে দোকানটি আর স্বাভাবিকভাবে ব্যবহার করা যাবে না। আপনি কি নিশ্চিত?"
        : "Blocking this store may prevent it from being used normally. Are you sure?";
    }

    return selectedStore.status === "PENDING"
      ? isBn
        ? "আপনি কি এই দোকানটি অনুমোদন করতে চান?"
        : "Are you sure you want to approve this store?"
      : isBn
        ? "আপনি কি এই দোকানটি আবার সক্রিয় করতে চান?"
        : "Are you sure you want to activate this store?";
  };

  const statusFilters: {
    value: StatusFilter;
    label: string;
  }[] = [
    { value: "ALL", label: isBn ? "সব" : "All" },
    { value: "ACTIVE", label: isBn ? "সক্রিয়" : "Active" },
    { value: "PENDING", label: isBn ? "অপেক্ষমাণ" : "Pending" },
    { value: "BLOCKED", label: isBn ? "ব্লক করা" : "Blocked" },
  ];

  return (
    <div  className="space-y-6 px-4 sm:px-6 lg:px-8">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          {isBn ? "দোকান ব্যবস্থাপনা" : "Store Management"}
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          {isBn
            ? "সকল দোকান দেখুন এবং তাদের Status পরিচালনা করুন।"
            : "View all stores and manage their statuses."}
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-xl bg-blue-100 p-2.5 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
              <StoreIcon className="size-5" />
            </div>

            <div>
              <p className="text-xs text-muted-foreground">
                {isBn ? "মোট দোকান" : "Total Stores"}
              </p>
              <p className="text-2xl font-bold">{totalStores}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-xl bg-emerald-100 p-2.5 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
              <CheckCircle2 className="size-5" />
            </div>

            <div>
              <p className="text-xs text-muted-foreground">
                {isBn ? "সক্রিয় দোকান" : "Active Stores"}
              </p>
              <p className="text-2xl font-bold">{activeStores}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-xl bg-amber-100 p-2.5 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400">
              <Clock className="size-5" />
            </div>

            <div>
              <p className="text-xs text-muted-foreground">
                {isBn ? "অনুমোদনের অপেক্ষায়" : "Pending Stores"}
              </p>
              <p className="text-2xl font-bold">{pendingStores}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-xl bg-red-100 p-2.5 text-red-700 dark:bg-red-500/10 dark:text-red-400">
              <XCircle className="size-5" />
            </div>

            <div>
              <p className="text-xs text-muted-foreground">
                {isBn ? "ব্লক করা দোকান" : "Blocked Stores"}
              </p>
              <p className="text-2xl font-bold">{blockedStores}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="space-y-4 p-4">
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />

              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder={
                  isBn
                    ? "দোকান বা মালিকের নাম, ইমেইল, ফোন দিয়ে খুঁজুন..."
                    : "Search store or owner name, email, phone..."
                }
                className="h-10 w-full rounded-md border border-input bg-background pr-3 pl-9 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
              />
            </div>

            <select
              value={sortOption}
              onChange={(event) =>
                setSortOption(event.target.value as SortOption)
              }
              className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring"
              aria-label={isBn ? "সাজানোর নিয়ম" : "Sort stores"}
            >
              <option value="NEWEST">
                {isBn ? "নতুন আগে" : "Newest First"}
              </option>
              <option value="OLDEST">
                {isBn ? "পুরাতন আগে" : "Oldest First"}
              </option>
              <option value="NAME_ASC">
                {isBn ? "নাম (A-Z)" : "Name (A-Z)"}
              </option>
              <option value="NAME_DESC">
                {isBn ? "নাম (Z-A)" : "Name (Z-A)"}
              </option>
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            {statusFilters.map((filter) => (
              <Button
                key={filter.value}
                size="sm"
                variant={
                  statusFilter === filter.value ? "default" : "outline"
                }
                onClick={() => setStatusFilter(filter.value)}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Loading State */}
      {isLoading && (
        <div className="flex min-h-48 items-center justify-center">
          <Loader2 className="size-7 animate-spin text-primary" />
        </div>
      )}

      {/* Error State */}
      {!isLoading && error && (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 p-8 text-center">
            <AlertCircle className="size-10 text-destructive" />

            <p className="font-medium">
              {isBn
                ? "দোকানের তথ্য লোড করা যায়নি"
                : "Failed to load stores"}
            </p>

            <p className="text-sm text-muted-foreground">
              {isBn
                ? "আবার চেষ্টা করুন।"
                : "Please try again."}
            </p>

            <Button
              variant="outline"
              onClick={() => setRetryCount((prev) => prev + 1)}
            >
              <RefreshCw className="mr-2 size-4" />
              {isBn ? "আবার চেষ্টা করুন" : "Try Again"}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Store Cards */}
      {!isLoading && !error && (
        <>
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">
              {isBn ? "দোকানের তালিকা" : "Store List"}
            </h2>

            <span className="text-sm text-muted-foreground">
              {filteredStores.length}{" "}
              {isBn ? "টি দোকান পাওয়া গেছে" : "stores found"}
            </span>
          </div>

          {filteredStores.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center gap-3 p-10 text-center">
                <StoreIcon className="size-10 text-muted-foreground" />

                <p className="font-medium">
                  {isBn
                    ? "কোনো দোকান পাওয়া যায়নি"
                    : "No stores found"}
                </p>

                <p className="text-sm text-muted-foreground">
                  {isBn
                    ? "Search অথবা Filter পরিবর্তন করে দেখুন।"
                    : "Try changing your search or filter."}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 xl:grid-cols-2">
              {filteredStores.map((store) => (
                <Card key={store.id} className="overflow-hidden">
                  <CardContent className="space-y-4 p-4">
                    {/* Store Heading */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary/10 text-primary">
                          {store.logo ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={store.logo}
                              alt={store.name}
                              className="size-full object-cover"
                            />
                          ) : (
                            <StoreIcon className="size-6" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <h3 className="truncate font-semibold">
                            {store.name}
                          </h3>

                          <p className="text-xs text-muted-foreground">
                            {businessTypeLabels[store.businessType][
                              isBn ? "bn" : "en"
                            ]}
                          </p>
                        </div>
                      </div>

                      <StatusBadge
                        status={store.status}
                        isBn={isBn}
                      />
                    </div>

                    <div className="h-px bg-border" />

                    {/* Store Information */}
                    <div className="space-y-2.5">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {isBn ? "দোকানের তথ্য" : "Store Information"}
                      </p>

                      <div className="flex items-start gap-2 text-sm">
                        <MapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                        <span className="break-words text-muted-foreground">
                          {store.address ||
                            (isBn
                              ? "ঠিকানা দেওয়া হয়নি"
                              : "No address provided")}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="size-4 shrink-0 text-muted-foreground" />
                        <span className="text-muted-foreground">
                          {store.phone}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-sm">
                        <Building2 className="size-4 shrink-0 text-muted-foreground" />
                        <span className="text-muted-foreground">
                          {isBn ? "VAT Rate:" : "VAT Rate:"}{" "}
                          {store.vatRate}%
                        </span>
                      </div>
                    </div>

                    <div className="h-px bg-border" />

                    {/* Merchant Information */}
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                          {isBn ? "দোকানের মালিক" : "Store Owner"}
                        </p>

                        <StatusBadge
                          status={store.owner.status}
                          isBn={isBn}
                        />
                      </div>

                      <div className="flex items-center gap-2 text-sm">
                        <UserRound className="size-4 shrink-0 text-muted-foreground" />
                        <span className="font-medium">
                          {store.owner.name}
                        </span>
                      </div>

                      <p className="break-all pl-6 text-sm text-muted-foreground">
                        {store.owner.email}
                      </p>

                      <p className="pl-6 text-sm text-muted-foreground">
                        {store.owner.phone}
                      </p>
                    </div>

                    <div className="h-px bg-border" />

                    {/* Footer */}
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-muted-foreground">
                        {isBn ? "তৈরি হয়েছে:" : "Created:"}{" "}
                        {formatDate(store.createdAt, isBn)}
                      </p>

                      <Button
                        size="sm"
                        variant={
                          store.status === "ACTIVE"
                            ? "destructive"
                            : "default"
                        }
                        onClick={() => setSelectedStore(store)}
                        className="w-full sm:w-auto"
                      >
                        {store.status === "ACTIVE" ? (
                          <XCircle className="mr-2 size-4" />
                        ) : (
                          <CheckCircle2 className="mr-2 size-4" />
                        )}

                        {getActionLabel(store.status)}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </>
      )}

      {/* Confirmation Dialog */}
      <AlertDialog
        open={!!selectedStore}
        onOpenChange={(open) => {
          if (!open && !isUpdating) {
            setSelectedStore(null);
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {getDialogTitle()}
            </AlertDialogTitle>

            <AlertDialogDescription>
              {getDialogDescription()}
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isUpdating}>
              {isBn ? "বাতিল" : "Cancel"}
            </AlertDialogCancel>

            <AlertDialogAction
              disabled={isUpdating}
              onClick={(event) => {
                event.preventDefault();
                handleStatusUpdate();
              }}
            >
              {isUpdating && (
                <Loader2 className="mr-2 size-4 animate-spin" />
              )}

              {isBn ? "নিশ্চিত করুন" : "Confirm"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
