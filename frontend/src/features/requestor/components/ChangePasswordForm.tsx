"use client";

import Link from "next/link";
import * as React from "react";
import { Button } from "@/components/ui/Button";
import { PasswordInput } from "@/components/ui/PasswordInput";

export type ChangePasswordStep = 1 | 2 | 3;

export interface ChangePasswordValues {
  currentPassword: string;
  newPassword: string;
}

export interface ChangePasswordFormProps {
  onSubmit?: (values: ChangePasswordValues) => void | Promise<void>;
  dashboardHref?: string;
}

const STEPS: Array<{ step: ChangePasswordStep; label: string }> = [
  { step: 1, label: "Current Password" },
  { step: 2, label: "New Password" },
  { step: 3, label: "Confirm Password" },
];

export function ChangePasswordForm({
  onSubmit,
  dashboardHref = "/requestor",
}: ChangePasswordFormProps) {
  const [step, setStep] = React.useState<ChangePasswordStep>(1);
  const [currentPassword, setCurrentPassword] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");

  const [fieldError, setFieldError] = React.useState<string | undefined>();
  const [formError, setFormError] = React.useState<string | null>(null);
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleStepOneSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setStatusMessage(null);

    if (!currentPassword.trim()) {
      setFieldError("Current password is required.");
      return;
    }

    setFieldError(undefined);
    setStep(2);
  };

  const handleStepTwoSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setStatusMessage(null);

    if (!newPassword.trim()) {
      setFieldError("New password is required.");
      return;
    }

    if (newPassword === currentPassword) {
      setFieldError(
        "New password must be different from your current password."
      );
      return;
    }

    setFieldError(undefined);
    setStep(3);
  };

  const handleStepThreeSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setFormError(null);
    setStatusMessage(null);

    if (!confirmPassword.trim()) {
      setFieldError("Please confirm your new password.");
      return;
    }

    if (confirmPassword !== newPassword) {
      setFieldError("Passwords do not match.");
      return;
    }

    setFieldError(undefined);

    if (!onSubmit) {
      setStatusMessage(
        "Change password form validated. Backend integration is not connected yet."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({
        currentPassword,
        newPassword,
      });
      setStatusMessage("Your password has been updated.");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to update password. Please try again.";
      setFormError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    setFieldError(undefined);
    setFormError(null);
    setStatusMessage(null);
    setStep((prev) => (prev > 1 ? ((prev - 1) as ChangePasswordStep) : 1));
  };

  return (
    <section
      aria-label="Change password form"
      className="mx-auto w-full max-w-[540px] rounded-xl border border-slate-200/85 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-8"
    >
      <div
        aria-label="Change password steps"
        className="mb-6 flex flex-wrap items-center justify-center gap-2 text-[12.5px]"
      >
        {STEPS.map((item, index) => {
          const isActive = step === item.step;
          const isCompleted = step > item.step;

          return (
            <React.Fragment key={item.step}>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium transition-colors ${
                  isActive
                    ? "bg-[#003EFF]/10 text-[#003EFF] ring-1 ring-[#003EFF]/20 ring-inset"
                    : isCompleted
                      ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80 ring-inset"
                      : "bg-slate-100 text-slate-400"
                }`}
              >
                <span>{item.step}.</span>
                <span>{item.label}</span>
              </span>

              {index < STEPS.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="hidden h-px w-4 bg-slate-300 sm:inline-block"
                />
              ) : null}
            </React.Fragment>
          );
        })}
      </div>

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

      {step === 1 ? (
        <form onSubmit={handleStepOneSubmit} noValidate className="space-y-5">
          <div>
            <h2 className="text-[16px] font-bold text-slate-900">
              Verify Current Password
            </h2>
            <p className="mt-1 text-[13px] text-slate-500">
              Enter your current password to continue updating your account
              password.
            </p>
          </div>

          <PasswordInput
            name="currentPassword"
            label="Current Password"
            placeholder="Enter your current password"
            autoComplete="current-password"
            value={currentPassword}
            onChange={(event) => {
              const value = event.target.value;
              setCurrentPassword(value);
              if (fieldError && value.trim()) {
                setFieldError(undefined);
              }
            }}
            error={fieldError}
          />

          <div className="flex items-center justify-between pt-2">
            <Link
              href={dashboardHref}
              className="text-[13px] font-medium text-slate-600 underline underline-offset-2 transition-colors hover:text-[#003EFF]"
            >
              Back to Dashboard
            </Link>

            <Button type="submit">Continue</Button>
          </div>
        </form>
      ) : null}

      {step === 2 ? (
        <form onSubmit={handleStepTwoSubmit} noValidate className="space-y-5">
          <div>
            <h2 className="text-[16px] font-bold text-slate-900">
              Enter New Password
            </h2>
            <p className="mt-1 text-[13px] text-slate-500">
              Create a new password that is different from your previous
              password.
            </p>
          </div>

          <PasswordInput
            name="newPassword"
            label="New Password"
            placeholder="Enter your new password"
            autoComplete="new-password"
            value={newPassword}
            onChange={(event) => {
              const value = event.target.value;
              setNewPassword(value);
              if (fieldError && value.trim()) {
                setFieldError(undefined);
              }
            }}
            error={fieldError}
          />

          <div className="flex items-center justify-between pt-2">
            <Button type="button" variant="secondary" onClick={handleBack}>
              Back
            </Button>

            <Button type="submit">Continue</Button>
          </div>
        </form>
      ) : null}

      {step === 3 ? (
        <form onSubmit={handleStepThreeSubmit} noValidate className="space-y-5">
          <div>
            <h2 className="text-[16px] font-bold text-slate-900">
              Confirm New Password
            </h2>
            <p className="mt-1 text-[13px] text-slate-500">
              Re-enter your new password to confirm the change.
            </p>
          </div>

          <PasswordInput
            name="confirmPassword"
            label="Confirm New Password"
            placeholder="Confirm your new password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(event) => {
              const value = event.target.value;
              setConfirmPassword(value);
              if (fieldError && value.trim()) {
                setFieldError(undefined);
              }
            }}
            error={fieldError}
          />

          <div className="flex items-center justify-between pt-2">
            <Button type="button" variant="secondary" onClick={handleBack}>
              Back
            </Button>

            <Button type="submit" isLoading={isSubmitting}>
              Change Password
            </Button>
          </div>
        </form>
      ) : null}
    </section>
  );
}
