
"use client";

import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";

import { Loader2, UserPlus } from "lucide-react";
import { toast } from "sonner";

import type {
  CreateStaffInput,
  StaffApiResponse,
} from "@/types/staff";

import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type StaffFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  storeId: string;
  onSuccess: () => void;
};

export default function StaffFormDialog({
  open,
  onOpenChange,
  storeId,
  onSuccess,
}: StaffFormDialogProps) {
  const language = useLanguageStore(
    (state) => state.language,
  );

  const content =
    getTranslation(language).dashboard.staffManagement;

  const [formData, setFormData] = useState<CreateStaffInput>({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Update form fields.
  const handleChange = (
    field: keyof CreateStaffInput,
    value: string,
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // Reset form.
  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      password: "",
    });

    setError(null);
  };

  // Handle dialog open and close.
  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen && !isSubmitting) {
      resetForm();
    }

    onOpenChange(nextOpen);
  };

  // Submit staff creation form.
  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!storeId) {
      const message = content.messages.operationError;
      setError(message);
      toast.error(message);
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);

      const payload: CreateStaffInput = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        password: formData.password,
      };

      const response = await fetch(
        `/api/stores/${storeId}/staff`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        },
      );

      const result: StaffApiResponse =
        await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || content.messages.operationError,
        );
      }

      // Show success notification.
      toast.success(content.messages.createSuccess);

      resetForm();
      onOpenChange(false);
      onSuccess();
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : content.messages.operationError;

      setError(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="size-5 text-primary" />
            {content.form.addTitle}
          </DialogTitle>

          <DialogDescription>
            {content.form.description}
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          {/* Staff Name */}
          <div className="space-y-2">
            <Label htmlFor="staff-name">
              {content.form.name}
            </Label>

            <Input
              id="staff-name"
              type="text"
              placeholder={content.form.namePlaceholder}
              value={formData.name}
              onChange={(
                event: ChangeEvent<HTMLInputElement>,
              ) =>
                handleChange("name", event.target.value)
              }
              required
              minLength={2}
              maxLength={100}
              disabled={isSubmitting}
              autoComplete="name"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="staff-email">
              {content.form.email}
            </Label>

            <Input
              id="staff-email"
              type="email"
              placeholder={content.form.emailPlaceholder}
              value={formData.email}
              onChange={(
                event: ChangeEvent<HTMLInputElement>,
              ) =>
                handleChange("email", event.target.value)
              }
              required
              disabled={isSubmitting}
              autoComplete="email"
            />
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="staff-phone">
              {content.form.phone}
            </Label>

            <Input
              id="staff-phone"
              type="tel"
              placeholder={content.form.phonePlaceholder}
              value={formData.phone}
              onChange={(
                event: ChangeEvent<HTMLInputElement>,
              ) =>
                handleChange("phone", event.target.value)
              }
              required
              disabled={isSubmitting}
              autoComplete="tel"
            />
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label htmlFor="staff-password">
              {content.form.password}
            </Label>

            <Input
              id="staff-password"
              type="password"
              placeholder={content.form.passwordPlaceholder}
              value={formData.password}
              onChange={(
                event: ChangeEvent<HTMLInputElement>,
              ) =>
                handleChange("password", event.target.value)
              }
              required
              minLength={6}
              disabled={isSubmitting}
              autoComplete="new-password"
            />

            <p className="text-xs text-muted-foreground">
              {content.form.passwordHint}
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive"
            >
              {error}
            </div>
          )}

          {/* Form Actions */}
          <DialogFooter className="flex-col-reverse gap-2 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              disabled={isSubmitting}
              className="w-full sm:w-auto"
            >
              {content.form.cancel}
            </Button>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  {content.form.submitting}
                </>
              ) : (
                <>
                  <UserPlus className="mr-2 size-4" />
                  {content.form.save}
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
