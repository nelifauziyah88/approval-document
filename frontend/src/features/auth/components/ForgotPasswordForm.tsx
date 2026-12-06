"use client";

import Link from "next/link";
import * as React from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";

export type ForgotPasswordStep = 1 | 2;

export interface RequestResetCodeValues {
  username: string;
  email: string;
}

export interface ResetPasswordValues {
  username: string;
  email: string;
  code: string;
  newPassword: string;
}

interface StepOneErrors {
  username?: string;
  email?: string;
  form?: string;
}

interface StepTwoErrors {
  code?: string;
  newPassword?: string;
  confirmPassword?: string;
  form?: string;
}

export interface ForgotPasswordFormProps {
  onRequestCode?: (values: RequestResetCodeValues) => void | Promise<void>;
  onResetPassword?: (values: ResetPasswordValues) => void | Promise<void>;
  loginHref?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ForgotPasswordForm({
  onRequestCode,
  onResetPassword,
  loginHref = "/login",
}: ForgotPasswordFormProps) {
  const [step, setStep] = React.useState<ForgotPasswordStep>(1);

  const [username, setUsername] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [code, setCode] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");

  const [stepOneErrors, setStepOneErrors] = React.useState<StepOneErrors>({});
  const [stepTwoErrors, setStepTwoErrors] = React.useState<StepTwoErrors>({});
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const validateStepOne = (): StepOneErrors => {
    const nextErrors: StepOneErrors = {};
    const trimmedEmail = email.trim();

    if (!username.trim()) {
      nextErrors.username = "Username is required.";
    }

    if (!trimmedEmail) {
      nextErrors.email = "Email is required.";
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    return nextErrors;
  };

  const validateStepTwo = (): StepTwoErrors => {
    const nextErrors: StepTwoErrors = {};

    if (!code.trim()) {
      nextErrors.code = "Verification code is required.";
    }

    if (!newPassword.trim()) {
      nextErrors.newPassword = "New password is required.";
    }

    if (!confirmPassword.trim()) {
      nextErrors.confirmPassword = "Confirm password is required.";
    } else if (confirmPassword !== newPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    return nextErrors;
  };

  const handleStepOneSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const validationErrors = validateStepOne();
    if (validationErrors.username || validationErrors.email) {
      setStepOneErrors(validationErrors);
      return;
    }

    setStepOneErrors({});
    setStatusMessage(null);
    setIsSubmitting(true);

    try {
      if (onRequestCode) {
        await onRequestCode({
          username: username.trim(),
          email: email.trim(),
        });
      }

      setStep(2);
      setStepTwoErrors({});
      setStatusMessage(
        `A verification code will be sent to ${email.trim()}. Enter the code from your email below.`
      );
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to send verification code. Please try again.";
      setStepOneErrors({ form: message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStepTwoSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const validationErrors = validateStepTwo();
    if (
      validationErrors.code ||
      validationErrors.newPassword ||
      validationErrors.confirmPassword
    ) {
      setStepTwoErrors(validationErrors);
      return;
    }

    setStepTwoErrors({});
    setStatusMessage(null);
    setIsSubmitting(true);

    try {
      if (onResetPassword) {
        await onResetPassword({
          username: username.trim(),
          email: email.trim(),
          code: code.trim(),
          newPassword,
        });
        setStatusMessage("Your password has been updated.");
      } else {
        setStatusMessage(
          "Reset password form validated. Backend integration is not connected yet."
        );
      }
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to reset password. Please try again.";
      setStepTwoErrors({ form: message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackToStepOne = () => {
    setStep(1);
    setStepTwoErrors({});
    setStatusMessage(null);
  };

  return (
    <div className="mt-6 w-full">
      <div
        aria-label="Reset password steps"
        className="mb-6 flex items-center justify-center gap-2 text-[13px]"
      >
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium transition-colors ${
            step === 1
              ? "bg-[#003CFF]/10 text-[#0639E6]"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          <span>1.</span>
          <span>Account</span>
        </span>

        <span aria-hidden="true" className="h-px w-5 bg-[#7A96C2]/60" />

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium transition-colors ${
            step === 2
              ? "bg-[#003CFF]/10 text-[#0639E6]"
              : "bg-slate-100 text-slate-400"
          }`}
        >
          <span>2.</span>
          <span>New Password</span>
        </span>
      </div>

      {statusMessage ? (
        <div
          role="status"
          className="mb-4 rounded-[5px] border border-blue-200 bg-blue-50 px-3 py-2.5 text-[13px] leading-snug text-[#1E44B8]"
        >
          {statusMessage}
        </div>
      ) : null}

      {step === 1 ? (
        <form onSubmit={handleStepOneSubmit} noValidate className="w-full">
          {stepOneErrors.form ? (
            <div
              role="alert"
              className="mb-4 rounded-[5px] border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700"
            >
              {stepOneErrors.form}
            </div>
          ) : null}

          <div className="space-y-3.5">
            <Input
              name="username"
              type="text"
              label="Username"
              placeholder="Enter your username"
              autoComplete="username"
              value={username}
              onChange={(event) => {
                const value = event.target.value;
                setUsername(value);
                if (stepOneErrors.username && value.trim()) {
                  setStepOneErrors((prev) => ({
                    ...prev,
                    username: undefined,
                    form: undefined,
                  }));
                }
              }}
              error={stepOneErrors.username}
            />

            <Input
              name="email"
              type="email"
              label="Email"
              placeholder="Enter your email"
              autoComplete="email"
              value={email}
              onChange={(event) => {
                const value = event.target.value;
                setEmail(value);
                if (stepOneErrors.email && value.trim()) {
                  setStepOneErrors((prev) => ({
                    ...prev,
                    email: undefined,
                    form: undefined,
                  }));
                }
              }}
              error={stepOneErrors.email}
            />
          </div>

          <div className="mt-7 flex justify-center">
            <Button type="submit" isLoading={isSubmitting}>
              Submit
            </Button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleStepTwoSubmit} noValidate className="w-full">
          {stepTwoErrors.form ? (
            <div
              role="alert"
              className="mb-4 rounded-[5px] border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700"
            >
              {stepTwoErrors.form}
            </div>
          ) : null}

          <div className="space-y-3.5">
            <Input
              name="code"
              type="text"
              inputMode="numeric"
              label="Verification Code"
              placeholder="Enter code from email"
              autoComplete="one-time-code"
              value={code}
              onChange={(event) => {
                const value = event.target.value;
                setCode(value);
                if (stepTwoErrors.code && value.trim()) {
                  setStepTwoErrors((prev) => ({
                    ...prev,
                    code: undefined,
                    form: undefined,
                  }));
                }
              }}
              error={stepTwoErrors.code}
            />

            <PasswordInput
              name="newPassword"
              label="New Password"
              placeholder="Enter new password"
              autoComplete="new-password"
              value={newPassword}
              onChange={(event) => {
                const value = event.target.value;
                setNewPassword(value);
                if (stepTwoErrors.newPassword && value.trim()) {
                  setStepTwoErrors((prev) => ({
                    ...prev,
                    newPassword: undefined,
                    form: undefined,
                  }));
                }
              }}
              error={stepTwoErrors.newPassword}
            />

            <PasswordInput
              name="confirmPassword"
              label="Confirm New Password"
              placeholder="Confirm new password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => {
                const value = event.target.value;
                setConfirmPassword(value);
                if (stepTwoErrors.confirmPassword && value.trim()) {
                  setStepTwoErrors((prev) => ({
                    ...prev,
                    confirmPassword: undefined,
                    form: undefined,
                  }));
                }
              }}
              error={stepTwoErrors.confirmPassword}
            />
          </div>

          <div className="mt-4 flex items-center justify-between">
            <button
              type="button"
              onClick={handleBackToStepOne}
              className="cursor-pointer text-[13px] font-normal text-[#1E293B] underline underline-offset-2 transition-colors hover:text-[#003CFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003CFF]/40"
            >
              Back to Step 1
            </button>
          </div>

          <div className="mt-6 flex justify-center">
            <Button type="submit" isLoading={isSubmitting}>
              Reset Password
            </Button>
          </div>
        </form>
      )}

      <div className="mt-6 text-center">
        <Link
          href={loginHref}
          className="inline-block text-[13px] font-normal text-[#1E293B] underline underline-offset-2 transition-colors hover:text-[#003CFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003CFF]/40"
        >
          Back to Sign In
        </Link>
      </div>
    </div>
  );
}
