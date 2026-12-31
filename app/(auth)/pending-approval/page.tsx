
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  LockKeyhole,
  ShieldCheck,
  Store,
  LogIn,
  LoaderCircle,
} from "lucide-react";

import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

type RegistrationStatus = "PENDING" | "ACTIVE" | "UNKNOWN";

export default function PendingApprovalPage() {
  const { language } = useLanguageStore();
  const t = getTranslation(language);
  const pending = t.auth.pendingApproval;

  const [status, setStatus] = useState<RegistrationStatus>("UNKNOWN");
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const userId = sessionStorage.getItem(
      "dokanpulse_registration_user_id",
    );

    if (!userId) {
      setIsChecking(false);
      return;
    }

    let isMounted = true;

    const checkRegistrationStatus = async () => {
      try {
        const response = await fetch(
          `/api/auth/registration-status/${encodeURIComponent(userId)}`,
          {
            method: "GET",
            cache: "no-store",
          },
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          return;
        }

        const currentStatus = result.data?.status;

        if (
          currentStatus === "PENDING" ||
          currentStatus === "ACTIVE"
        ) {
          if (isMounted) {
            setStatus(currentStatus);
          }
        }
      } catch {
        // Keep the previous status if a temporary network error occurs.
      } finally {
        if (isMounted) {
          setIsChecking(false);
        }
      }
    };

    checkRegistrationStatus();

    const intervalId = window.setInterval(
      checkRegistrationStatus,
      10000,
    );

    return () => {
      isMounted = false;
      window.clearInterval(intervalId);
    };
  }, []);

  const isActive = status === "ACTIVE";

  return (
    <main className="relative isolate flex min-h-[calc(100vh-64px)] items-center justify-center overflow-hidden bg-background px-4 py-10 sm:px-6">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-24 -z-10 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl" />

      <div className="w-full max-w-2xl">
        <div className="overflow-hidden rounded-3xl border border-border/70 bg-card shadow-2xl shadow-black/[0.05]">
          {/* Top Illustration Area */}
          <div className="relative flex flex-col items-center overflow-hidden bg-gradient-to-br from-[#087F5B]/10 via-primary/5 to-[#293F91]/10 px-6 py-10 text-center sm:py-12">
            <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full border border-primary/10" />
            <div className="pointer-events-none absolute -bottom-20 -left-12 h-48 w-48 rounded-full border border-blue-500/10" />

            <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-primary/15 bg-card shadow-xl shadow-primary/10">
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-full ${
                  isActive
                    ? "bg-emerald-500/10 text-emerald-600"
                    : "bg-primary/10 text-primary"
                }`}
              >
                {isActive ? (
                  <CheckCircle2 className="h-9 w-9" />
                ) : (
                  <Clock3 className="h-9 w-9" />
                )}
              </div>

              <span
                className={`absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full border-4 border-card text-white ${
                  isActive ? "bg-emerald-500" : "bg-amber-500"
                }`}
              >
                {isActive ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <ShieldCheck className="h-4 w-4" />
                )}
              </span>
            </div>

            <span
              className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${
                isActive
                  ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isActive
                    ? "bg-emerald-500"
                    : "animate-pulse bg-amber-500"
                }`}
              />
              {isActive
                ? language === "bn"
                  ? "অনুমোদন সম্পন্ন"
                  : "Approval Completed"
                : pending.badge}
            </span>

            <h1 className="max-w-lg text-2xl font-bold leading-tight text-foreground sm:text-3xl">
              {isActive
                ? language === "bn"
                  ? "আপনার অ্যাকাউন্ট অনুমোদিত হয়েছে!"
                  : "Your Account Has Been Approved!"
                : pending.title}
            </h1>

            <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
              {isActive
                ? language === "bn"
                  ? "অভিনন্দন! Admin আপনার অ্যাকাউন্ট অনুমোদন করেছেন। এখন আপনি Login করে Dashboard ব্যবহার করতে পারবেন।"
                  : "Congratulations! Admin has approved your account. You can now log in and access your dashboard."
                : pending.description}
            </p>
          </div>

          {/* Account Status */}
          <div className="px-5 py-7 sm:px-9">
            <div className="mb-5 flex items-center gap-2">
              <Store className="h-5 w-5 text-primary" />
              <h2 className="font-semibold text-foreground">
                {pending.statusTitle}
              </h2>
            </div>

            <div className="space-y-3">
              {/* Registration Completed */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-background p-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm font-medium text-foreground">
                    {pending.registration}
                  </span>
                </div>

                <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {pending.completed}
                </span>
              </div>

              {/* Admin Approval Status */}
              <div
                className={`flex items-center justify-between gap-3 rounded-xl border p-4 ${
                  isActive
                    ? "border-emerald-500/20 bg-emerald-500/5"
                    : "border-amber-500/20 bg-amber-500/5"
                }`}
              >
                <div className="flex items-center gap-3">
                  {isActive ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                  ) : (
                    <Clock3 className="h-5 w-5 shrink-0 text-amber-500" />
                  )}

                  <span className="text-sm font-medium text-foreground">
                    {pending.adminApproval}
                  </span>
                </div>

                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                    isActive
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                  }`}
                >
                  {isActive
                    ? "ACTIVE"
                    : status === "UNKNOWN"
                      ? isChecking
                        ? language === "bn"
                          ? "যাচাই হচ্ছে"
                          : "Checking"
                        : pending.pending
                      : pending.pending}
                </span>
              </div>

              {/* Dashboard Access */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-background p-4">
                <div className="flex items-center gap-3">
                  {isActive ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                  ) : (
                    <LockKeyhole className="h-5 w-5 shrink-0 text-muted-foreground" />
                  )}

                  <span className="text-sm font-medium text-foreground">
                    {pending.dashboardAccess}
                  </span>
                </div>

                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                    isActive
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {isActive
                    ? language === "bn"
                      ? "অনুমোদিত"
                      : "Approved"
                    : pending.locked}
                </span>
              </div>
            </div>

            {/* Information */}
            <div className="mt-6 rounded-2xl border border-primary/15 bg-primary/5 p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {isActive
                      ? language === "bn"
                        ? "এখন কী করবেন?"
                        : "What Should You Do Next?"
                      : pending.nextTitle}
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {isActive
                      ? language === "bn"
                        ? "নিচের Login বাটনে ক্লিক করে আপনার Merchant Account-এ প্রবেশ করুন।"
                        : "Click the Login button below to access your Merchant Account."
                      : pending.nextDescription}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            {isActive ? (
              <Link
                href="/login"
                className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                <LogIn className="h-4 w-4" />
                {language === "bn" ? "Login করুন" : "Login Now"}
              </Link>
            ) : (
              <Link
                href="/"
                className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-border bg-background text-sm font-semibold text-foreground transition hover:border-primary/40 hover:bg-muted"
              >
                <ArrowLeft className="h-4 w-4" />
                {pending.home}
              </Link>
            )}

            {/* Checking Indicator */}
            {isChecking && status === "UNKNOWN" && (
              <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
                {language === "bn"
                  ? "আপনার অ্যাকাউন্টের অবস্থা যাচাই করা হচ্ছে..."
                  : "Checking your account status..."}
              </p>
            )}
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-muted-foreground">
          {pending.footer}
        </p>
      </div>
    </main>
  );
}
