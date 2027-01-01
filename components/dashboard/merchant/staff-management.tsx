"use client";

import { useEffect, useState } from "react";
import {
  Users,
  UserCheck,
  UserX,
  Mail,
  Phone,
  CalendarDays,
  RefreshCw,
  UserPlus,
  Power,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";

import { useAuthStore } from "@/stores/auth-store";
import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

import type { Staff, StaffListApiResponse, StaffStatus } from "@/types/staff";

import SummaryCard from "@/components/dashboard/shared/summary-card";
import StaffFormDialog from "@/components/dashboard/merchant/staff-form-dialog";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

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

type StaffFetchState = {
  storeId: string;
  retryCount: number;
  status: "success" | "error";
  data?: Staff[];
  error?: string;
};

type StatusApiResponse = {
  success: boolean;
  message?: string;
};

export default function StaffManagement() {
  const selectedStore = useAuthStore((state) => state.selectedStore);

  const language = useLanguageStore((state) => state.language);

  const content = getTranslation(language).dashboard.staffManagement;
  const locale = language === "bn" ? "bn-BD" : "en-BD";
  const storeId = selectedStore?.id ?? null;

  const [staffFetchState, setStaffFetchState] =
    useState<StaffFetchState | null>(null);

  const [retryCount, setRetryCount] = useState(0);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const [updatingStaffId, setUpdatingStaffId] = useState<string | null>(null);

  const [actionError, setActionError] = useState<string | null>(null);

  // Selected staff member for status confirmation.
  const [selectedStaff, setSelectedStaff] = useState<{
    member: Staff;
    newStatus: StaffStatus;
  } | null>(null);

  // Fetch staff members.
  useEffect(() => {
    if (!storeId) return;

    const currentStoreId = storeId;
    const controller = new AbortController();

    async function fetchStaff() {
      try {
        const response = await fetch(`/api/stores/${currentStoreId}/staff`, {
          method: "GET",
          credentials: "include",
          cache: "no-store",
          signal: controller.signal,
        });

        const result: StaffListApiResponse = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || content.error);
        }

        if (!controller.signal.aborted) {
          setStaffFetchState({
            storeId: currentStoreId,
            retryCount,
            status: "success",
            data: result.data,
          });
        }
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        if (!controller.signal.aborted) {
          setStaffFetchState({
            storeId: currentStoreId,
            retryCount,
            status: "error",
            error: err instanceof Error ? err.message : content.error,
          });
        }
      }
    }

    void fetchStaff();

    return () => controller.abort();
  }, [storeId, retryCount, content.error]);

  // Get current request state.
  const currentFetchState =
    storeId &&
    staffFetchState?.storeId === storeId &&
    staffFetchState.retryCount === retryCount
      ? staffFetchState
      : null;

  const isLoading = Boolean(storeId) && currentFetchState === null;

  const error =
    currentFetchState?.status === "error"
      ? (currentFetchState.error ?? content.error)
      : null;

  const staff =
    currentFetchState?.status === "success"
      ? (currentFetchState.data ?? [])
      : [];

  // Staff statistics.
  const totalStaff = staff.length;

  const activeStaff = staff.filter(
    (member) => member.status === "ACTIVE",
  ).length;

  const blockedStaff = staff.filter(
    (member) => member.status === "BLOCKED",
  ).length;

  // Format joining date.
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString(locale, {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Reload staff list.
  const reloadStaff = () => {
    setRetryCount((count) => count + 1);
  };

  // Open status confirmation dialog.
  const openStatusConfirmation = (member: Staff, newStatus: StaffStatus) => {
    setSelectedStaff({ member, newStatus });
  };

  // Change staff account status.
  const handleStatusChange = async () => {
    if (!storeId || !selectedStaff || updatingStaffId !== null) {
      return;
    }

    const { member, newStatus } = selectedStaff;
    const isActivating = newStatus === "ACTIVE";

    try {
      setUpdatingStaffId(member.id);
      setActionError(null);

      const response = await fetch(
        `/api/stores/${storeId}/staff/${member.id}/status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        },
      );

      const result: StatusApiResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || content.messages.operationError);
      }

      toast.success(
        isActivating
          ? content.messages.activateSuccess
          : content.messages.deactivateSuccess,
      );

      setSelectedStaff(null);
      reloadStaff();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : content.messages.operationError;

      setActionError(message);
      toast.error(message);
    } finally {
      setUpdatingStaffId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {content.title}
          </h1>

          <p className="text-sm text-muted-foreground">{content.description}</p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Button
            variant="outline"
            onClick={reloadStaff}
            disabled={isLoading || !storeId || updatingStaffId !== null}
          >
            <RefreshCw className="mr-2 size-4" />
            {content.retry}
          </Button>

          <Button onClick={() => setIsAddDialogOpen(true)} disabled={!storeId}>
            <UserPlus className="mr-2 size-4" />
            {content.addStaff}
          </Button>
        </div>
      </div>

      {/* Add Staff Dialog */}
      {storeId && (
        <StaffFormDialog
          open={isAddDialogOpen}
          onOpenChange={setIsAddDialogOpen}
          storeId={storeId}
          onSuccess={reloadStaff}
        />
      )}

      {/* Status Confirmation Dialog */}
      <AlertDialog
        open={selectedStaff !== null}
        onOpenChange={(open) => {
          if (!open && updatingStaffId === null) {
            setSelectedStaff(null);
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {selectedStaff?.newStatus === "ACTIVE"
                ? content.confirmation.activateTitle
                : content.confirmation.deactivateTitle}
            </AlertDialogTitle>

            <AlertDialogDescription>
              {selectedStaff?.newStatus === "ACTIVE"
                ? content.confirmation.activateDescription
                : content.confirmation.deactivateDescription}
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={updatingStaffId !== null}>
              {content.confirmation.cancel}
            </AlertDialogCancel>

            <AlertDialogAction
              disabled={updatingStaffId !== null}
              onClick={(event) => {
                event.preventDefault();
                void handleStatusChange();
              }}
              className={
                selectedStaff?.newStatus === "BLOCKED"
                  ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  : "bg-emerald-600 text-white hover:bg-emerald-700"
              }
            >
              {updatingStaffId !== null ? (
                <Loader2 className="mr-2 size-4 animate-spin" />
              ) : null}

              {selectedStaff?.newStatus === "ACTIVE"
                ? content.confirmation.confirmActivate
                : content.confirmation.confirmDeactivate}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Management Guide */}
      <Card className="border-primary/20 bg-gradient-to-br from-primary/5 via-background to-background">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Users className="size-5 text-primary" />
            {content.guide.title}
          </CardTitle>

          <CardDescription>{content.guide.description}</CardDescription>
        </CardHeader>

        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p className="flex items-start gap-2">
            <span className="mt-0.5 text-primary">•</span>
            {content.guide.add}
          </p>

          <p className="flex items-start gap-2">
            <span className="mt-0.5 text-primary">•</span>
            {content.guide.security}
          </p>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <SummaryCard
          title={content.totalStaff}
          value={isLoading ? "—" : String(totalStaff)}
          description={content.staffListDescription}
          icon={Users}
          color="blue"
        />

        <SummaryCard
          title={content.activeStaff}
          value={isLoading ? "—" : String(activeStaff)}
          description={content.status.active}
          icon={UserCheck}
          color="green"
        />

        <SummaryCard
          title={content.blockedStaff}
          value={isLoading ? "—" : String(blockedStaff)}
          description={content.status.blocked}
          icon={UserX}
          color="amber"
        />
      </div>

      {/* Staff List */}
      <Card>
        <CardHeader>
          <CardTitle>{content.staffList}</CardTitle>

          <CardDescription>{content.staffListDescription}</CardDescription>
        </CardHeader>

        <CardContent>
          {/* Action Error */}
          {actionError && (
            <div
              role="alert"
              className="mb-4 rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive"
            >
              {actionError}
            </div>
          )}

          {/* Loading State */}
          {isLoading ? (
            <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-center">
              <RefreshCw className="size-7 animate-spin text-primary" />

              <p className="text-sm text-muted-foreground">{content.loading}</p>
            </div>
          ) : error ? (
            /* Error State */
            <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-center">
              <div className="flex size-12 items-center justify-center rounded-full bg-destructive/10">
                <RefreshCw className="size-5 text-destructive" />
              </div>

              <p className="text-sm text-destructive">{error}</p>

              <Button variant="outline" size="sm" onClick={reloadStaff}>
                <RefreshCw className="mr-2 size-4" />
                {content.retry}
              </Button>
            </div>
          ) : staff.length === 0 ? (
            /* Empty State */
            <div className="flex min-h-56 flex-col items-center justify-center gap-3 px-4 text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-primary/10">
                <Users className="size-7 text-primary" />
              </div>

              <h3 className="text-base font-semibold">{content.empty.title}</h3>

              <p className="max-w-md text-sm text-muted-foreground">
                {content.empty.description}
              </p>

              <Button
                onClick={() => setIsAddDialogOpen(true)}
                disabled={!storeId}
              >
                <UserPlus className="mr-2 size-4" />
                {content.empty.button}
              </Button>
            </div>
          ) : (
            /* Staff Table */
            <div>
              {/* Mobile and Tablet: Staff Cards */}
              <div className="grid gap-3 lg:hidden">
                {staff.map((member) => {
                  const isActive = member.status === "ACTIVE";
                  const isUpdating = updatingStaffId === member.id;

                  return (
                    <div
                      key={member.id}
                      className="rounded-xl border bg-card p-4 shadow-sm transition-colors hover:bg-muted/20"
                    >
                      {/* Staff Name and Status */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-base font-semibold text-primary">
                            {member.name.charAt(0).toUpperCase()}
                          </div>

                          <div className="min-w-0 space-y-1">
                            <h3 className="truncate text-sm font-semibold">
                              {member.name}
                            </h3>

                            <p className="text-xs text-muted-foreground">
                              {formatDate(member.createdAt)}
                            </p>
                          </div>
                        </div>

                        {isActive ? (
                          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                            <span className="size-1.5 rounded-full bg-emerald-500" />
                            {content.status.active}
                          </span>
                        ) : (
                          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-600 dark:text-amber-400">
                            <span className="size-1.5 rounded-full bg-amber-500" />
                            {content.status.blocked}
                          </span>
                        )}
                      </div>

                      {/* Staff Information */}
                      <div className="mt-4 space-y-3 border-t pt-3">
                        <div className="flex min-w-0 items-center gap-2.5 text-sm text-muted-foreground">
                          <Mail className="size-4 shrink-0" />
                          <span className="break-all">{member.email}</span>
                        </div>

                        <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                          <Phone className="size-4 shrink-0" />
                          <span>{member.phone}</span>
                        </div>

                        <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                          <CalendarDays className="size-4 shrink-0" />
                          <span>
                            {content.table.joined}:{" "}
                            {formatDate(member.createdAt)}
                          </span>
                        </div>
                      </div>

                      {/* Status Action */}
                      <div className="mt-4 border-t pt-3">
                        <Button
                          size="sm"
                          variant="outline"
                          className={`w-full ${
                            isActive
                              ? "border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive"
                              : "border-emerald-500/30 text-emerald-600 hover:bg-emerald-500/10 hover:text-emerald-600 dark:text-emerald-400"
                          }`}
                          disabled={updatingStaffId !== null}
                          onClick={() =>
                            openStatusConfirmation(
                              member,
                              isActive ? "BLOCKED" : "ACTIVE",
                            )
                          }
                        >
                          {isUpdating ? (
                            <Loader2 className="mr-2 size-4 animate-spin" />
                          ) : (
                            <Power className="mr-2 size-4" />
                          )}

                          {isUpdating
                            ? content.form.submitting
                            : isActive
                              ? content.actions.deactivate
                              : content.actions.activate}
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop: Existing Staff Table */}
              <div className="hidden overflow-x-auto lg:block">
                <table className="w-full min-w-[850px] text-sm">
                  <thead>
                    <tr className="border-b text-left text-muted-foreground">
                      <th className="px-4 py-3 font-medium">
                        {content.table.name}
                      </th>

                      <th className="px-4 py-3 font-medium">
                        {content.table.email}
                      </th>

                      <th className="px-4 py-3 font-medium">
                        {content.table.phone}
                      </th>

                      <th className="px-4 py-3 font-medium">
                        {content.table.status}
                      </th>

                      <th className="px-4 py-3 font-medium">
                        {content.table.joined}
                      </th>

                      <th className="px-4 py-3 text-right font-medium">
                        {content.table.actions}
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {staff.map((member) => {
                      const isActive = member.status === "ACTIVE";
                      const isUpdating = updatingStaffId === member.id;

                      return (
                        <tr
                          key={member.id}
                          className="border-b last:border-0 transition-colors hover:bg-muted/40"
                        >
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
                                {member.name.charAt(0).toUpperCase()}
                              </div>

                              <span className="font-medium">{member.name}</span>
                            </div>
                          </td>

                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Mail className="size-4 shrink-0" />
                              {member.email}
                            </div>
                          </td>

                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Phone className="size-4 shrink-0" />
                              {member.phone}
                            </div>
                          </td>

                          <td className="px-4 py-4">
                            {isActive ? (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                                <span className="size-1.5 rounded-full bg-emerald-500" />
                                {content.status.active}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-600 dark:text-amber-400">
                                <span className="size-1.5 rounded-full bg-amber-500" />
                                {content.status.blocked}
                              </span>
                            )}
                          </td>

                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <CalendarDays className="size-4 shrink-0" />
                              {formatDate(member.createdAt)}
                            </div>
                          </td>

                          <td className="px-4 py-4 text-right">
                            <Button
                              size="sm"
                              variant="outline"
                              disabled={updatingStaffId !== null}
                              onClick={() =>
                                openStatusConfirmation(
                                  member,
                                  isActive ? "BLOCKED" : "ACTIVE",
                                )
                              }
                              className={
                                isActive
                                  ? "border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive"
                                  : "border-emerald-500/30 text-emerald-600 hover:bg-emerald-500/10 hover:text-emerald-600 dark:text-emerald-400"
                              }
                            >
                              {isUpdating ? (
                                <Loader2 className="mr-2 size-4 animate-spin" />
                              ) : (
                                <Power className="mr-2 size-4" />
                              )}

                              {isUpdating
                                ? content.form.submitting
                                : isActive
                                  ? content.actions.deactivate
                                  : content.actions.activate}
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
