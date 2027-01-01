"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Search,
  ShieldBan,
  Store,
  Users,
  ChevronDown,
} from "lucide-react";
import { toast } from "sonner";

import { useLanguageStore } from "@/stores/language-store";
import type {
  AdminMerchant,
  AdminMerchantsApiResponse,
  AdminStatus,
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

type MerchantFilter = "ALL" | AdminStatus;
type SortOption = "NAME_ASC" | "NAME_DESC" | "NEWEST" | "OLDEST";

type SelectedAction = {
  id: string;
  name: string;
  newStatus: AdminStatus;
};

type StatusApiResponse = {
  success: boolean;
  message: string;
};

function StatusBadge({ status, isBn }: { status: AdminStatus; isBn: boolean }) {
  const styles: Record<AdminStatus, string> = {
    ACTIVE:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    PENDING:
      "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-400",
    BLOCKED: "border-red-500/20 bg-red-500/10 text-red-700 dark:text-red-400",
  };

  const labels: Record<AdminStatus, { bn: string; en: string }> = {
    ACTIVE: { bn: "সক্রিয়", en: "Active" },
    PENDING: { bn: "অনুমোদনের অপেক্ষায়", en: "Pending" },
    BLOCKED: { bn: "ব্লক করা", en: "Blocked" },
  };

  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {isBn ? labels[status].bn : labels[status].en}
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

  const [filter, setFilter] = useState<MerchantFilter>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("NEWEST");

  const [selectedAction, setSelectedAction] = useState<SelectedAction | null>(
    null,
  );
  const [isUpdating, setIsUpdating] = useState(false);

  const t = {
    title: isBn ? "মার্চেন্ট ম্যানেজমেন্ট" : "Merchant Management",
    subtitle: isBn
      ? "মার্চেন্ট অ্যাকাউন্ট ও তাদের স্টোরের সংখ্যা পরিচালনা করুন।"
      : "Manage merchant accounts and view their store counts.",
    all: isBn ? "সব মার্চেন্ট" : "All Merchants",
    active: isBn ? "সক্রিয়" : "Active",
    pending: isBn ? "পেন্ডিং" : "Pending",
    blocked: isBn ? "ব্লক করা" : "Blocked",
    search: isBn
      ? "নাম, ইমেইল অথবা ফোন দিয়ে খুঁজুন..."
      : "Search by name, email or phone...",
    sortBy: isBn ? "সাজান" : "Sort by",
    nameAsc: isBn ? "নাম (A–Z)" : "Name (A–Z)",
    nameDesc: isBn ? "নাম (Z–A)" : "Name (Z–A)",
    newest: isBn ? "নতুন থেকে পুরোনো" : "Newest first",
    oldest: isBn ? "পুরোনো থেকে নতুন" : "Oldest first",
    totalMerchants: isBn ? "মোট মার্চেন্ট" : "Total Merchants",
    totalStores: isBn ? "মোট স্টোর" : "Total Stores",
    stores: isBn ? "টি স্টোর" : "stores",
    createdAt: isBn ? "অ্যাকাউন্ট তৈরির তারিখ" : "Joined",
    approve: isBn ? "অনুমোদন করুন" : "Approve",
    activate: isBn ? "সক্রিয় করুন" : "Activate",
    block: isBn ? "ব্লক করুন" : "Block",
    noResults: isBn ? "কোনো মার্চেন্ট পাওয়া যায়নি" : "No merchants found",
    noResultsDescription: isBn
      ? "অন্য কোনো শব্দ দিয়ে সার্চ করুন অথবা ফিল্টার পরিবর্তন করুন।"
      : "Try another search term or change the filter.",
    loadFailed: isBn
      ? "মার্চেন্টের তথ্য লোড করা যায়নি।"
      : "Failed to load merchants.",
    retry: isBn ? "আবার চেষ্টা করুন" : "Try Again",
    cancel: isBn ? "বাতিল" : "Cancel",
    confirm: isBn ? "নিশ্চিত করুন" : "Confirm",
    confirmTitle: isBn ? "আপনি কি নিশ্চিত?" : "Are you sure?",
    confirmDescription: isBn
      ? "আপনি এই মার্চেন্টের অ্যাকাউন্টের অবস্থা পরিবর্তন করতে যাচ্ছেন।"
      : "You are about to change this merchant account status.",
    newStatus: isBn ? "নতুন অবস্থা:" : "New status:",
    success: isBn
      ? "মার্চেন্টের অবস্থা পরিবর্তন হয়েছে।"
      : "Merchant status updated successfully.",
    updateFailed: isBn
      ? "মার্চেন্টের অবস্থা পরিবর্তন করা যায়নি।"
      : "Failed to update merchant status.",
    contact: isBn ? "যোগাযোগ" : "Contact",
    noPhone: isBn ? "ফোন নম্বর নেই" : "No phone number",
  };

  // Load merchants from the API.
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
        if (err instanceof Error && err.name === "AbortError") return;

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

  // Merchant counts.
  const counts = useMemo(() => {
    return {
      all: merchants.length,
      active: merchants.filter((item) => item.status === "ACTIVE").length,
      pending: merchants.filter((item) => item.status === "PENDING").length,
      blocked: merchants.filter((item) => item.status === "BLOCKED").length,
      stores: merchants.reduce(
        (total, merchant) => total + (merchant.ownedStores?.length ?? 0),
        0,
      ),
    };
  }, [merchants]);

  // Search, filter and sort merchants.
  const filteredMerchants = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = merchants.filter((merchant) => {
      const matchesStatus = filter === "ALL" || merchant.status === filter;

      const searchableText = [merchant.name, merchant.email, merchant.phone]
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
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          );
        case "NEWEST":
        default:
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
      }
    });
  }, [merchants, filter, searchQuery, sortBy]);

  const openStatusDialog = (merchant: AdminMerchant) => {
    const newStatus: AdminStatus =
      merchant.status === "ACTIVE" ? "BLOCKED" : "ACTIVE";

    setSelectedAction({
      id: merchant.id,
      name: merchant.name,
      newStatus,
    });
  };

  const handleStatusUpdate = async () => {
    if (!selectedAction) return;

    setIsUpdating(true);

    try {
      const response = await fetch(
        `/api/admin/merchants/${selectedAction.id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: selectedAction.newStatus,
          }),
        },
      );

      const result: StatusApiResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || t.updateFailed);
      }

      toast.success(result.message || t.success);

      setSelectedAction(null);
      setIsLoading(true);
      setRetryCount((count) => count + 1);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t.updateFailed);
    } finally {
      setIsUpdating(false);
    }
  };

  const filters: {
    value: MerchantFilter;
    label: string;
    count: number;
    icon: typeof Users;
  }[] = [
    { value: "ALL", label: t.all, count: counts.all, icon: Users },
    {
      value: "ACTIVE",
      label: t.active,
      count: counts.active,
      icon: CheckCircle2,
    },
    {
      value: "PENDING",
      label: t.pending,
      count: counts.pending,
      icon: Clock,
    },
    {
      value: "BLOCKED",
      label: t.blocked,
      count: counts.blocked,
      icon: ShieldBan,
    },
  ];

  return (
    <section className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 xl:px-8">
      {/* Heading */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Users className="size-6 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {t.title}
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">{t.subtitle}</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {[
          {
            label: t.totalMerchants,
            value: counts.all,
            icon: Users,
            color: "bg-blue-500/10 text-blue-600",
          },
          {
            label: t.totalStores,
            value: counts.stores,
            icon: Store,
            color: "bg-emerald-500/10 text-emerald-600",
          },
          {
            label: t.pending,
            value: counts.pending,
            icon: Clock,
            color: "bg-amber-500/10 text-amber-600",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <Card key={item.label}>
              <CardContent className="flex items-center gap-3 p-4">
                <div
                  className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                >
                  <Icon className="size-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground sm:text-sm">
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

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {filters.map((item) => {
          const Icon = item.icon;
          const selected = filter === item.value;

          return (
            <Button
              key={item.value}
              type="button"
              variant={selected ? "default" : "outline"}
              onClick={() => setFilter(item.value)}
              className="gap-2"
            >
              <Icon className="size-4" />
              {item.label}
              <span className="rounded-md bg-background/20 px-1.5 py-0.5 text-xs">
                {item.count}
              </span>
            </Button>
          );
        })}
      </div>

      {/* Search and sort */}
      <Card>
        <CardContent className="flex flex-col gap-3 p-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={t.search}
              className="h-10 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          <div className="relative sm:w-56">
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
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

      {/* Loading */}
      {isLoading && (
        <div className="flex min-h-48 items-center justify-center gap-3 text-sm text-muted-foreground">
          <Loader2 className="size-5 animate-spin" />
          {isBn ? "তথ্য লোড হচ্ছে..." : "Loading merchants..."}
        </div>
      )}

      {/* Error */}
      {!isLoading && error && (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
            <ShieldBan className="size-10 text-destructive" />
            <p className="text-sm text-muted-foreground">{error}</p>
            <Button
              variant="outline"
              onClick={() => {
                setIsLoading(true);
                setError("");
                setRetryCount((count) => count + 1);
              }}
            >
              {t.retry}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Empty */}
      {!isLoading && !error && filteredMerchants.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-14 text-center">
            <Users className="size-10 text-muted-foreground/50" />
            <h3 className="font-semibold">{t.noResults}</h3>
            <p className="text-sm text-muted-foreground">
              {t.noResultsDescription}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Merchant cards */}
      {!isLoading && !error && filteredMerchants.length > 0 && (
        <div className="grid gap-4 xl:grid-cols-2">
          {filteredMerchants.map((merchant) => {
            const storeCount = merchant.ownedStores?.length ?? 0;

            return (
              <Card key={merchant.id} className="overflow-hidden">
                <CardContent className="space-y-4 p-4 sm:p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Users className="size-5" />
                      </div>

                      <div className="min-w-0 space-y-1">
                        <h3 className="break-words font-semibold">
                          {merchant.name}
                        </h3>
                        <p className="break-all text-sm text-muted-foreground">
                          {merchant.email}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {merchant.phone || t.noPhone}
                        </p>
                      </div>
                    </div>

                    <StatusBadge status={merchant.status} isBn={isBn} />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-muted/40 p-3">
                    <div className="flex items-center gap-2">
                      <div className="flex size-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
                        <Store className="size-4" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">
                          {t.totalStores}
                        </p>
                        <p className="font-semibold tabular-nums">
                          {storeCount} {t.stores}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground">
                      {t.createdAt}:{" "}
                      {new Intl.DateTimeFormat(isBn ? "bn-BD" : "en-US", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      }).format(new Date(merchant.createdAt))}
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-end gap-2 border-t pt-3">
                    {merchant.status === "ACTIVE" ? (
                      <Button
                        variant="destructive"
                        size="sm"
                        disabled={isUpdating}
                        onClick={() => openStatusDialog(merchant)}
                      >
                        <ShieldBan className="mr-1.5 size-4" />
                        {t.block}
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        disabled={isUpdating}
                        onClick={() => openStatusDialog(merchant)}
                      >
                        <CheckCircle2 className="mr-1.5 size-4" />
                        {merchant.status === "PENDING" ? t.approve : t.activate}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Confirmation dialog */}
      <AlertDialog
        open={selectedAction !== null}
        onOpenChange={(open) => {
          if (!open && !isUpdating) setSelectedAction(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.confirmTitle}</AlertDialogTitle>
            <AlertDialogDescription>
              {t.confirmDescription}
              {selectedAction && (
                <span className="mt-2 block font-semibold text-foreground">
                  {selectedAction.name}
                </span>
              )}
              {selectedAction && (
                <span className="mt-2 block">
                  {t.newStatus}{" "}
                  {selectedAction.newStatus === "ACTIVE" ? t.active : t.blocked}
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
                void handleStatusUpdate();
              }}
            >
              {isUpdating && <Loader2 className="mr-2 size-4 animate-spin" />}
              {t.confirm}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
