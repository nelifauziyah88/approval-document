"use client";

import Link from "next/link";
import * as React from "react";
import { Button } from "@/components/ui/Button";
import { PasswordInput } from "@/components/ui/PasswordInput";

export interface ChangePasswordValues {
  currentPassword: string;
  newPassword: string;
}

export interface ChangePasswordFormProps {
  onSubmit?: (values: ChangePasswordValues) => void | Promise<void>;
  dashboardHref?: string;
}

interface ChangePasswordErrors {
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
}

export function ChangePasswordForm({
  onSubmit,
  dashboardHref = "/requestor",
}: ChangePasswordFormProps) {
  const [currentPassword, setCurrentPassword] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");

  const [errors, setErrors] = React.useState<ChangePasswordErrors>({});
  const [formError, setFormError] = React.useState<string | null>(null);
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const validate = (): ChangePasswordErrors => {
    const nextErrors: ChangePasswordErrors = {};

    if (!currentPassword.trim()) {
      nextErrors.currentPassword = "Current password is required.";
    }

    if (!newPassword.trim()) {
      nextErrors.newPassword = "New password is required.";
    } else if (newPassword === currentPassword) {
      nextErrors.newPassword =
        "New password must be different from your current password.";
    }

    if (!confirmPassword.trim()) {
      nextErrors.confirmPassword = "Please confirm your new password.";
    } else if (confirmPassword !== newPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setStatusMessage(null);

    const validationErrors = validate();
    if (Object.values(validationErrors).some(Boolean)) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    if (!onSubmit) {
      setStatusMessage(
        "Change password form validated. Backend integration is not connected yet."
      );
      return;
    }

    try {
      setIsSubmitting(true);
      await onSubmit({
        currentPassword,
        newPassword,
      });
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Unable to update password. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      aria-label="Change password form"
      className="rounded-xl border border-slate-200/85 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-7"
    >
      {statusMessage ? (
        <div
          role="status"
          className="mb-5 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2.5 text-[13px] leading-snug text-[#003EFF]"
        >
          {statusMessage}
        </div>
      ) : null}

      {formError ? (
        <div
          role="alert"
          className="mb-5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] text-red-700"
        >
          {formError}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <PasswordInput
          name="currentPassword"
          label="Current Password"
          placeholder="Enter your current password"
          autoComplete="current-password"
          value={currentPassword}
          onChange={(event) => {
            setCurrentPassword(event.target.value);
            if (errors.currentPassword) {
              setErrors((prev) => ({ ...prev, currentPassword: undefined }));
            }
          }}
          labelClassName="font-semibold text-[#505358]"
          error={errors.currentPassword}
        />

        <PasswordInput
          name="newPassword"
          label="New Password"
          placeholder="Enter your new password"
          autoComplete="new-password"
          value={newPassword}
          onChange={(event) => {
            setNewPassword(event.target.value);
            if (errors.newPassword) {
              setErrors((prev) => ({ ...prev, newPassword: undefined }));
            }
          }}
          labelClassName="font-semibold text-[#505358]"
          error={errors.newPassword}
        />

        <PasswordInput
          name="confirmPassword"
          label="Confirm New Password"
          placeholder="Confirm your new password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(event) => {
            setConfirmPassword(event.target.value);
            if (errors.confirmPassword) {
              setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
            }
          }}
          labelClassName="font-semibold text-[#505358]"
          error={errors.confirmPassword}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
          <Link
            href={dashboardHref}
            className="text-[13px] font-medium text-[#505358] underline underline-offset-2 transition-colors hover:text-[#003EFF]"
          >
            Back to Dashboard
          </Link>

          <Button type="submit" isLoading={isSubmitting}>
            Change Password
          </Button>
        </div>
      </form>
    </section>
  );
}
