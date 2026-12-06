import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/features/auth/components/ForgotPasswordForm";
import { LoginHeader } from "@/features/auth/components/LoginHeader";

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Reset your Approval Document portal password.",
};

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-white px-6 py-10 text-[#111827]">
      <section
        aria-label="Forgot password form"
        className="w-full max-w-[320px] sm:max-w-[340px]"
      >
        <LoginHeader
          title="Forgot Password"
          subtitle="Verify your account to create a new password"
        />
        <ForgotPasswordForm />
      </section>
    </main>
  );
}
