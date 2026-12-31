
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Package,
  ShieldCheck,
  ShoppingCart,
  Store,
  UserRound,
} from "lucide-react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  createRegisterSchema,
  type RegisterFormValues,
} from "@/lib/validations/auth-schema";

import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

export default function RegisterForm() {
  const router = useRouter();

  const { language } = useLanguageStore();
  const t = getTranslation(language);

  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [apiError, setApiError] = useState("");

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(createRegisterSchema(language)),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      phone: "",
      storeName: "",
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      setIsLoading(true);
      setApiError("");
      setSuccessMessage("");

      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        if (response.status === 409) {
          setApiError(t.auth.errors.emailExists);
        } else {
          setApiError(t.auth.errors.generic);
        }

        return;
      }

      // Get the registered merchant's ID
      const userId = result.data?.user?.id;

      if (!userId) {
        setApiError(t.auth.errors.generic);
        return;
      }

      // Keep the user ID for the pending approval page
      sessionStorage.setItem(
        "dokanpulse_registration_user_id",
        userId,
      );

      // Show registration success message
      setSuccessMessage(t.auth.register.success);

      // Reset the registration form
      form.reset();

      // Wait 2 seconds so the user can see the success message
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Navigate to the pending approval page
      router.push("/pending-approval");
    } catch {
      setApiError(t.auth.errors.generic);
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass =
    "h-12 w-full rounded-xl border border-border/80 bg-background px-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-primary focus:ring-4 focus:ring-primary/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-foreground";

  return (
    <div className="grid overflow-hidden rounded-3xl border border-border/70 bg-card shadow-2xl shadow-black/[0.06] lg:min-h-[690px] lg:grid-cols-[0.9fr_1.1fr]">
      {/* Left Brand Section */}
      <section className="relative isolate flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#087F5B] via-[#087F5B] to-[#293F91] p-7 text-white sm:p-10 lg:p-12">
        {/* Decorative Circles */}
        <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-12 -top-12 -z-10 h-56 w-56 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 -z-10 h-80 w-80 rounded-full bg-white/[0.06] blur-2xl" />

        <div>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90 backdrop-blur-sm">
            <ShieldCheck className="h-4 w-4" />
            <span>DokanPulse Business Platform</span>
          </div>

          <h1 className="max-w-md text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
            {t.auth.brand.headline}
          </h1>

          <p className="mt-5 max-w-md text-sm leading-7 text-white/80 sm:text-base">
            {t.auth.brand.description}
          </p>
        </div>

        {/* Feature Highlights */}
        <div className="my-9 space-y-3">
          <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition hover:bg-white/[0.15]">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
              <ShoppingCart className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">
                {t.auth.brand.features.pos}
              </p>
              <p className="mt-1 text-xs text-white/65">
                {language === "bn"
                  ? "সহজে বিক্রির হিসাব রাখুন"
                  : "Manage your daily sales easily"}
              </p>
            </div>
            <ArrowRight className="ml-auto h-4 w-4 text-white/60" />
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition hover:bg-white/[0.15]">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
              <Package className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">
                {t.auth.brand.features.inventory}
              </p>
              <p className="mt-1 text-xs text-white/65">
                {language === "bn"
                  ? "পণ্যের স্টক রাখুন নিয়ন্ত্রণে"
                  : "Keep your product stock organized"}
              </p>
            </div>
            <ArrowRight className="ml-auto h-4 w-4 text-white/60" />
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition hover:bg-white/[0.15]">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
              <BookOpenCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">
                {t.auth.brand.features.due}
              </p>
              <p className="mt-1 text-xs text-white/65">
                {language === "bn"
                  ? "বাকি হিসাব রাখুন সহজে"
                  : "Track customer dues with ease"}
              </p>
            </div>
            <ArrowRight className="ml-auto h-4 w-4 text-white/60" />
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-white/15 pt-5 text-xs text-white/65">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          <span>
            {language === "bn"
              ? "আপনার ব্যবসার হিসাব, এক জায়গায়।"
              : "Your business management, all in one place."}
          </span>
        </div>
      </section>

      {/* Right Registration Section */}
      <section className="flex items-center justify-center bg-card px-5 py-9 sm:px-10 sm:py-12 lg:px-14">
        <div className="w-full max-w-md">
          {/* Form Heading */}
          <div className="mb-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Store className="h-6 w-6" />
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {t.auth.register.title}
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {t.auth.register.description}
            </p>
          </div>

          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4"
          >
            {/* Name */}
            <div>
              <label htmlFor="name" className={labelClass}>
                {t.auth.register.name}
              </label>

              <div className="relative">
                <UserRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  placeholder={t.auth.register.name}
                  {...form.register("name")}
                  className={`${inputClass} pl-11`}
                />
              </div>

              {form.formState.errors.name && (
                <p className="mt-1.5 text-xs text-destructive">
                  {form.formState.errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className={labelClass}>
                {t.auth.register.email}
              </label>

              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder={t.auth.register.email}
                  {...form.register("email")}
                  className={`${inputClass} pl-11`}
                />
              </div>

              {form.formState.errors.email && (
                <p className="mt-1.5 text-xs text-destructive">
                  {form.formState.errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className={labelClass}>
                {t.auth.register.password}
              </label>

              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder={t.auth.register.password}
                  {...form.register("password")}
                  className={`${inputClass} pl-11 pr-12`}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((previous) => !previous)
                  }
                  aria-label={
                    showPassword
                      ? language === "bn"
                        ? "পাসওয়ার্ড লুকান"
                        : "Hide password"
                      : language === "bn"
                        ? "পাসওয়ার্ড দেখুন"
                        : "Show password"
                  }
                  aria-pressed={showPassword}
                  className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>

              {form.formState.errors.password && (
                <p className="mt-1.5 text-xs text-destructive">
                  {form.formState.errors.password.message}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className={labelClass}>
                {t.auth.register.phone}
              </label>

              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder="01XXXXXXXXX"
                {...form.register("phone")}
                className={inputClass}
              />

              {form.formState.errors.phone && (
                <p className="mt-1.5 text-xs text-destructive">
                  {form.formState.errors.phone.message}
                </p>
              )}
            </div>

            {/* Store Name */}
            <div>
              <label htmlFor="storeName" className={labelClass}>
                {t.auth.register.storeName}
              </label>

              <input
                id="storeName"
                type="text"
                autoComplete="organization"
                placeholder={t.auth.register.storeName}
                {...form.register("storeName")}
                className={inputClass}
              />

              {form.formState.errors.storeName && (
                <p className="mt-1.5 text-xs text-destructive">
                  {form.formState.errors.storeName.message}
                </p>
              )}
            </div>

            {/* API Error */}
            {apiError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive"
              >
                <span>{apiError}</span>
              </div>
            )}

            {/* Success Message */}
            {successMessage && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/10 p-4 text-sm text-primary"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <p className="font-semibold">
                    {language === "bn"
                      ? "রেজিস্ট্রেশন সফল হয়েছে!"
                      : "Registration Successful!"}
                  </p>
                  <p className="mt-1 leading-6">
                    {successMessage}
                  </p>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/25 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {isLoading
                ? t.auth.register.submitting
                : t.auth.register.submit}

              {!isLoading && (
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              )}
            </button>
          </form>

          {/* Sign In Link */}
          <div className="mt-7 border-t border-border pt-6 text-center">
            <p className="text-sm text-muted-foreground">
              {t.auth.loginPrompt}{" "}
              <Link
                href="/login"
                className="font-semibold text-primary transition hover:underline"
              >
                {t.auth.signIn}
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
