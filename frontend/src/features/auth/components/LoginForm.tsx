"use client";

import Link from "next/link";
import * as React from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";

export interface LoginFormValues {
  identifier: string;
  password: string;
}

export interface LoginFormErrors {
  identifier?: string;
  password?: string;
  form?: string;
}

export interface LoginFormProps {
  onSubmit?: (values: LoginFormValues) => void | Promise<void>;
  forgotPasswordHref?: string;
}

export function LoginForm({
  onSubmit,
  forgotPasswordHref = "/forgot-password",
}: LoginFormProps) {
  const [identifier, setIdentifier] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [errors, setErrors] = React.useState<LoginFormErrors>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const validate = (): LoginFormErrors => {
    const nextErrors: LoginFormErrors = {};

    if (!identifier.trim()) {
      nextErrors.identifier = "Username or email is required.";
    }

    if (!password.trim()) {
      nextErrors.password = "Password is required.";
    }

    return nextErrors;
  };

  const handleIdentifierChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value;
    setIdentifier(value);

    if (errors.identifier && value.trim()) {
      setErrors((prev) => ({ ...prev, identifier: undefined, form: undefined }));
    }
  };

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setPassword(value);

    if (errors.password && value.trim()) {
      setErrors((prev) => ({ ...prev, password: undefined, form: undefined }));
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validate();
    if (validationErrors.identifier || validationErrors.password) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    if (!onSubmit) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({
        identifier: identifier.trim(),
        password,
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to sign in. Please try again.";
      setErrors({ form: message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-7 w-full">
      {errors.form ? (
        <div
          role="alert"
          className="mb-4 rounded-[5px] border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700"
        >
          {errors.form}
        </div>
      ) : null}

      <div className="space-y-3.5">
        <Input
          name="username"
          type="text"
          label="Username"
          placeholder="Enter your username"
          autoComplete="username"
          value={identifier}
          onChange={handleIdentifierChange}
          error={errors.identifier}
        />

        <div>
          <PasswordInput
            name="password"
            label="Password"
            placeholder="Enter your password"
            autoComplete="current-password"
            value={password}
            onChange={handlePasswordChange}
            error={errors.password}
          />

          <div className="mt-2">
            <Link
              href={forgotPasswordHref}
              className="inline-block text-[13px] font-normal text-[#1E293B] underline underline-offset-2 transition-colors hover:text-[#003CFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003CFF]/40"
            >
              Forgot Password
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-7 flex justify-center">
        <Button type="submit" isLoading={isSubmitting}>
          Sign In
        </Button>
      </div>
    </form>
  );
}
