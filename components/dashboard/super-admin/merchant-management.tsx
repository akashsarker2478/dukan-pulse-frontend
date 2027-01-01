
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowDownAZ,
  ArrowUpAZ,
  CheckCircle2,
  ChevronDown,
  Clock,
  Loader2,
  Search,
  ShieldBan,
  Store,
  Users,
} from "lucide-react";
import { toast } from "sonner";

import { useLanguageStore } from "@/stores/language-store";
import type {
  AdminMerchant,
  AdminMerchantsApiResponse,
  AdminStatus,
  AdminStore,
} from "@/types/admin";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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

type StoreFilter = "ALL" | AdminStatus;
type SortOption = "NAME_ASC" | "NAME_DESC" | "NEWEST" | "OLDEST";

type SelectedAction = {
  type: "merchant" | "store";
  id: string;
  name: string;
  newStatus: AdminStatus;
};

type StatusApiResponse = {
  success: boolean;
  message: string;
};

const getStatusLabel = (status: AdminStatus, isBn: boolean) => {
  const labels: Record<AdminStatus, { bn: string; en: string }> = {
    ACTIVE: { bn: "সক্রিয়", en: "Active" },
    PENDING: { bn: "অনুমোদনের অপেক্ষায়", en: "Pending" },
    BLOCKED: { bn: "ব্লক করা", en: "Blocked" },
  };

  return isBn ? labels[status].bn : labels[status].en;
};

const getBusinessTypeLabel = (type: string, isBn: boolean) => {
  const labels: Record<string, { bn: string; en: string }> = {
    GROCERY: { bn: "মুদি দোকান", en: "Grocery" },
    PHARMACY: { bn: "ফার্মেসি", en: "Pharmacy" },
    COSMETICS: { bn: "কসমেটিকস", en: "Cosmetics" },
    HARDWARE: { bn: "হার্ডওয়্যার", en: "Hardware" },
    ELECTRONICS: { bn: "ইলেকট্রনিক্স", en: "Electronics" },
    CLOTHING: { bn: "পোশাক", en: "Clothing" },
    OTHER: { bn: "অন্যান্য", en: "Other" },
  };

  return labels[type]
    ? isBn
      ? labels[type].bn
      : labels[type].en
    : type.replaceAll("_", " ").toLowerCase();
};

const formatDate = (date: string, isBn: boolean) => {
  return new Intl.DateTimeFormat(isBn ? "bn-BD" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
};

function StatusBadge({
  status,
  isBn,
}: {
  status: AdminStatus;
  isBn: boolean;
}) {
  const styles: Record<AdminStatus, string> = {
    ACTIVE:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    PENDING:
      "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-400",
    BLOCKED:
      "border-red-500/20 bg-red-500/10 text-red-700 dark:text-red-400",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {getStatusLabel(status, isBn)}
    </span>
  );
}

export default function MerchantManagement() {
  const language = useLanguageStore((state) => state.language);
  const isBn = language === "bn";

  const [merchants, setMerchants] = useState<AdminMerchant[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const [storeFilter, setStoreFilter] = useState<StoreFilter>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("NEWEST");

  const [selectedAction, setSelectedAction] =
    useState<SelectedAction | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  const t = {
    title: isBn ? "মার্চেন্ট ও স্টোর ব্যবস্থাপনা" : "Merchant & Store Management",
    subtitle: isBn
      ? "মার্চেন্ট এবং তাদের প্রতিটি স্টোরের অবস্থা দেখুন ও নিয়ন্ত্রণ করুন।"
      : "View and manage merchants and the status of each individual store.",
    all: isBn ? "সব স্টোর" : "All Stores",
    active: isBn ? "সক্রিয়" : "Active",
    pending: isBn ? "পেন্ডিং" : "Pending",
    blocked: isBn ? "ব্লক করা" : "Blocked",
    search: isBn
      ? "স্টোর, মার্চেন্ট, ইমেইল বা ফোন দিয়ে খুঁজুন..."
      : "Search store, merchant, email or phone...",
    sortBy: isBn ? "সাজান" : "Sort by",
    nameAsc: isBn ? "নাম (A–Z)" : "Name (A–Z)",
    nameDesc: isBn ? "নাম (Z–A)" : "Name (Z–A)",
    newest: isBn ? "নতুন থেকে পুরোনো" : "Newest first",
    oldest: isBn ? "পুরোনো থেকে নতুন" : "Oldest first",
    stores: isBn ? "স্টোর" : "Stores",
    merchant: isBn ? "মার্চেন্ট" : "Merchant",
    businessType: isBn ? "ব্যবসার ধরন" : "Business Type",
    storeStatus: isBn ? "স্টোরের অবস্থা" : "Store Status",
    merchantStatus: isBn ? "মার্চেন্টের অবস্থা" : "Merchant Status",
    createdAt: isBn ? "তৈরির তারিখ" : "Created",
    approve: isBn ? "অনুমোদন করুন" : "Approve",
    activate: isBn ? "সক্রিয় করুন" : "Activate",
    block: isBn ? "ব্লক করুন" : "Block",
    noStores: isBn ? "কোনো স্টোর পাওয়া যায়নি" : "No stores found",
    noResults: isBn ? "কোনো ফলাফল পাওয়া যায়নি" : "No results found",
    noResultsDescription: isBn
      ? "অন্য কোনো শব্দ দিয়ে সার্চ করুন অথবা ফিল্টার পরিবর্তন করুন।"
      : "Try another search term or change the filter.",
    loadFailed: isBn
      ? "স্টোরের তথ্য লোড করা যায়নি। আবার চেষ্টা করুন।"
      : "Failed to load store information. Please try again.",
    retry: isBn ? "আবার চেষ্টা করুন" : "Try Again",
    cancel: isBn ? "বাতিল" : "Cancel",
    confirm: isBn ? "নিশ্চিত করুন" : "Confirm",
    confirmTitle: isBn ? "আপনি কি নিশ্চিত?" : "Are you sure?",
    merchantAction: isBn
      ? "আপনি এই মার্চেন্টের অ্যাকাউন্টের অবস্থা পরিবর্তন করতে যাচ্ছেন।"
      : "You are about to change this merchant account status.",
    storeAction: isBn
      ? "শুধু এই স্টোরটির অবস্থা পরিবর্তন হবে। একই মার্চেন্টের অন্য স্টোরগুলোর অবস্থার কোনো পরিবর্তন হবে না।"
      : "Only this store's status will change. Other stores belonging to this merchant will remain unchanged.",
    success: isBn ? "অবস্থা সফলভাবে পরিবর্তন হয়েছে।" : "Status updated successfully.",
    updateFailed: isBn
      ? "অবস্থা পরিবর্তন করা যায়নি।"
      : "Failed to update status.",
    activeStores: isBn ? "সক্রিয় স্টোর" : "Active Stores",
    pendingStores: isBn ? "পেন্ডিং স্টোর" : "Pending Stores",
    blockedStores: isBn ? "ব্লক করা স্টোর" : "Blocked Stores",
    totalStores: isBn ? "মোট স্টোর" : "Total Stores",
    contact: isBn ? "যোগাযোগ" : "Contact",
    noPhone: isBn ? "ফোন নম্বর নেই" : "No phone number",
  };

  // Fetching data. State is updated only after the API request completes.
  useEffect(() => {
    const controller = new AbortController();

    async function fetchMerchants() {
      try {
        const response = await fetch("/api/admin/merchants", {
          method: "GET",
          cache: "no-store",
          signal: controller.signal,
        });

        const result: AdminMerchantsApiResponse = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || t.loadFailed);
        }

        if (!controller.signal.aborted) {
          setMerchants(result.data);
          setError("");
        }
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        if (!controller.signal.aborted) {
          setError(t.loadFailed);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void fetchMerchants();

    return () => controller.abort();
  }, [retryCount]);

  // Convert merchant data into a single store list.
  const allStores = useMemo(() => {
    return merchants.flatMap((merchant) =>
      (merchant.ownedStores ?? []).map((store) => ({
        ...store,
        merchantName: merchant.name,
        merchantEmail: merchant.email,
        merchantPhone: merchant.phone,
        merchantStatus: merchant.status,
        merchantId: merchant.id,
      })),
    );
  }, [merchants]);

  const storeCounts = useMemo(() => {
    return {
      all: allStores.length,
      active: allStores.filter((store) => store.status === "ACTIVE").length,
      pending: allStores.filter((store) => store.status === "PENDING").length,
      blocked: allStores.filter((store) => store.status === "BLOCKED").length,
    };
  }, [allStores]);

  // Search, filter and sort stores.
  const filteredStores = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = allStores.filter((store) => {
      const matchesStatus =
        storeFilter === "ALL" || store.status === storeFilter;

      const searchableText = [
        store.name,
        store.merchantName,
        store.merchantEmail,
        store.merchantPhone,
        store.phone,
        store.businessType,
      ]
        .join(" ")
        .toLowerCase();

      return matchesStatus && searchableText.includes(query);
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "NAME_ASC":
          return a.name.localeCompare(b.name);

        case "NAME_DESC":
          return b.name.localeCompare(a.name);

        case "OLDEST":
          return (
            new Date(a.createdAt).getTime() -
            new Date(b.createdAt).getTime()
          );

        case "NEWEST":
        default:
          return (
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
          );
      }
    });
  }, [allStores, storeFilter, searchQuery, sortBy]);

  const handleStatusUpdate = useCallback(
    async (action: SelectedAction) => {
      setIsUpdating(true);

      try {
        const endpoint =
          action.type === "merchant"
            ? `/api/admin/merchants/${action.id}/status`
            : `/api/admin/stores/${action.id}/status`;

        const response = await fetch(endpoint, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: action.newStatus }),
        });

        const result: StatusApiResponse = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || t.updateFailed);
        }

        toast.success(result.message || t.success);

        setSelectedAction(null);
        setIsLoading(true);
        setRetryCount((count) => count + 1);
      } catch (err) {
        toast.error(
          err instanceof Error ? err.message : t.updateFailed,
        );
      } finally {
        setIsUpdating(false);
      }
    },
    [t.success, t.updateFailed],
  );

  const openStatusDialog = (
    type: "merchant" | "store",
    id: string,
    name: string,
    currentStatus: AdminStatus,
  ) => {
    const newStatus: AdminStatus =
      currentStatus === "ACTIVE" ? "BLOCKED" : "ACTIVE";

    setSelectedAction({
      type,
      id,
      name,
      newStatus,
    });
  };

  const handleRetry = () => {
    setIsLoading(true);
    setError("");
    setRetryCount((count) => count + 1);
  };

  const filterOptions: {
    value: StoreFilter;
    label: string;
    count: number;
    icon: typeof Store;
  }[] = [
    { value: "ALL", label: t.all, count: storeCounts.all, icon: Store },
    {
      value: "ACTIVE",
      label: t.active,
      count: storeCounts.active,
      icon: CheckCircle2,
    },
    {
      value: "PENDING",
      label: t.pending,
      count: storeCounts.pending,
      icon: Clock,
    },
    {
      value: "BLOCKED",
      label: t.blocked,
      count: storeCounts.blocked,
      icon: ShieldBan,
    },
  ];

  return (
    <section className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 xl:px-8">
      {/* Page heading */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Users className="size-6 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {t.title}
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">{t.subtitle}</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[
          {
            label: t.totalStores,
            value: storeCounts.all,
            icon: Store,
            color: "text-blue-600 bg-blue-500/10",
          },
          {
            label: t.activeStores,
            value: storeCounts.active,
            icon: CheckCircle2,
            color: "text-emerald-600 bg-emerald-500/10",
          },
          {
            label: t.pendingStores,
            value: storeCounts.pending,
            icon: Clock,
            color: "text-amber-600 bg-amber-500/10",
          },
          {
            label: t.blockedStores,
            value: storeCounts.blocked,
            icon: ShieldBan,
            color: "text-red-600 bg-red-500/10",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <Card key={item.label} className="overflow-hidden">
              <CardContent className="flex items-center gap-3 p-4 sm:p-5">
                <div
                  className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                >
                  <Icon className="size-5" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs text-muted-foreground sm:text-sm">
                    {item.label}
                  </p>
                  <p className="text-xl font-bold tabular-nums sm:text-2xl">
                    {item.value}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Store filters */}
      <div className="flex flex-wrap gap-2">
        {filterOptions.map((option) => {
          const Icon = option.icon;
          const isSelected = storeFilter === option.value;

          return (
            <Button
              key={option.value}
              type="button"
              variant={isSelected ? "default" : "outline"}
              onClick={() => {
                setIsLoading(true);
                setStoreFilter(option.value);
              }}
              className="gap-2"
            >
              <Icon className="size-4" />
              {option.label}
              <span
                className={`rounded-md px-1.5 py-0.5 text-xs ${
                  isSelected
                    ? "bg-primary-foreground/20"
                    : "bg-muted"
                }`}
              >
                {option.count}
              </span>
            </Button>
          );
        })}
      </div>

      {/* Search and sorting */}
      <Card>
        <CardContent className="flex flex-col gap-3 p-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={t.search}
              className="h-10 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          <div className="relative sm:w-56">
            <select
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value as SortOption)
              }
              aria-label={t.sortBy}
              className="h-10 w-full appearance-none rounded-lg border border-input bg-background px-3 pr-9 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="NEWEST">{t.newest}</option>
              <option value="OLDEST">{t.oldest}</option>
              <option value="NAME_ASC">{t.nameAsc}</option>
              <option value="NAME_DESC">{t.nameDesc}</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </CardContent>
      </Card>

      {/* Loading state */}
      {isLoading && (
        <div className="flex min-h-48 items-center justify-center gap-3 text-sm text-muted-foreground">
          <Loader2 className="size-5 animate-spin" />
          {isBn ? "তথ্য লোড হচ্ছে..." : "Loading information..."}
        </div>
      )}

      {/* Error state */}
      {!isLoading && error && (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
            <AlertCircle className="size-10 text-destructive" />
            <p className="text-sm text-muted-foreground">{error}</p>
            <Button onClick={handleRetry} variant="outline">
              {t.retry}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Empty state */}
      {!isLoading && !error && filteredStores.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-14 text-center">
            <Store className="size-10 text-muted-foreground/50" />
            <h3 className="font-semibold">{t.noResults}</h3>
            <p className="text-sm text-muted-foreground">
              {t.noResultsDescription}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Store list */}
      {!isLoading && !error && filteredStores.length > 0 && (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            {isBn
              ? `মোট ${filteredStores.length}টি স্টোর পাওয়া গেছে`
              : `${filteredStores.length} stores found`}
          </p>

          {filteredStores.map((store) => (
            <Card key={store.id} className="overflow-hidden">
              <CardContent className="space-y-4 p-4 sm:p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Store className="size-4 shrink-0 text-primary" />
                      <h3 className="break-words font-semibold">
                        {store.name}
                      </h3>
                      <StatusBadge status={store.status} isBn={isBn} />
                    </div>

                    <p className="text-sm text-muted-foreground">
                      {t.businessType}:{" "}
                      {getBusinessTypeLabel(store.businessType, isBn)}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {store.status === "ACTIVE" ? (
                      <Button
                        variant="destructive"
                        size="sm"
                        disabled={isUpdating}
                        onClick={() =>
                          openStatusDialog(
                            "store",
                            store.id,
                            store.name,
                            store.status,
                          )
                        }
                      >
                        <ShieldBan className="mr-1.5 size-4" />
                        {t.block}
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        disabled={isUpdating}
                        onClick={() =>
                          openStatusDialog(
                            "store",
                            store.id,
                            store.name,
                            store.status,
                          )
                        }
                      >
                        <CheckCircle2 className="mr-1.5 size-4" />
                        {store.status === "PENDING" ? t.approve : t.activate}
                      </Button>
                    )}
                  </div>
                </div>

                <div className="grid gap-3 rounded-xl bg-muted/40 p-3 text-sm sm:grid-cols-2">
                  <div className="min-w-0">
                    <p className="mb-1 text-xs text-muted-foreground">
                      {t.merchant}
                    </p>
                    <p className="break-words font-medium">
                      {store.merchantName}
                    </p>
                    <p className="break-all text-xs text-muted-foreground">
                      {store.merchantEmail}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="mb-1 text-xs text-muted-foreground">
                      {t.contact}
                    </p>
                    <p className="break-words">
                      {store.merchantPhone || t.noPhone}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t.createdAt}: {formatDate(store.createdAt, isBn)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs text-muted-foreground">
                  <span>
                    {t.merchantStatus}:{" "}
                    <StatusBadge
                      status={store.merchantStatus}
                      isBn={isBn}
                    />
                  </span>
                  <span>
                    {t.storeStatus}: {getStatusLabel(store.status, isBn)}
                  </span>
                </div>

                {/* Merchant account action is separate from store action. */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3">
                  <div className="text-xs text-muted-foreground">
                    {isBn
                      ? "মার্চেন্ট অ্যাকাউন্ট"
                      : "Merchant Account"}
                  </div>

                  {store.merchantStatus === "ACTIVE" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={isUpdating}
                      onClick={() =>
                        openStatusDialog(
                          "merchant",
                          store.merchantId,
                          store.merchantName,
                          store.merchantStatus,
                        )
                      }
                    >
                      <ShieldBan className="mr-1.5 size-4" />
                      {t.block}
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={isUpdating}
                      onClick={() =>
                        openStatusDialog(
                          "merchant",
                          store.merchantId,
                          store.merchantName,
                          store.merchantStatus,
                        )
                      }
                    >
                      <CheckCircle2 className="mr-1.5 size-4" />
                      {store.merchantStatus === "PENDING"
                        ? t.approve
                        : t.activate}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Confirmation dialog */}
      <AlertDialog
        open={selectedAction !== null}
        onOpenChange={(open) => {
          if (!open && !isUpdating) {
            setSelectedAction(null);
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.confirmTitle}</AlertDialogTitle>
            <AlertDialogDescription>
              {selectedAction?.type === "store"
                ? t.storeAction
                : t.merchantAction}
              {selectedAction && (
                <span className="mt-2 block font-semibold text-foreground">
                  {selectedAction.name}
                </span>
              )}
              {selectedAction && (
                <span className="mt-2 block">
                  {isBn ? "নতুন অবস্থা: " : "New status: "}
                  {getStatusLabel(selectedAction.newStatus, isBn)}
                </span>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isUpdating}>
              {t.cancel}
            </AlertDialogCancel>

            <AlertDialogAction
              disabled={isUpdating || !selectedAction}
              onClick={(event) => {
                event.preventDefault();

                if (selectedAction) {
                  void handleStatusUpdate(selectedAction);
                }
              }}
            >
              {isUpdating && (
                <Loader2 className="mr-2 size-4 animate-spin" />
              )}
              {t.confirm}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
