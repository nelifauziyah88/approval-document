import type { Metadata } from "next";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { LoginHeader } from "@/features/auth/components/LoginHeader";
import { LoginIllustration } from "@/features/auth/components/LoginIllustration";

export const metadata: Metadata = {
  title: "Sign In To Portal",
  description: "Sign in to the Approval Document portal.",
};

export default function LoginPage() {
  return (
    <main className="flex min-h-screen w-full flex-col bg-white text-[#111827] md:flex-row">
      <LoginIllustration imageSrc="/assets/images/login.png" />

      <section
        aria-label="Sign in form"
        className="flex flex-1 items-center justify-center bg-white px-6 py-10 sm:px-10 md:px-8 lg:px-12"
      >
        <div className="w-full max-w-[300px] sm:max-w-[320px]">
          <LoginHeader title="Sign In To Portal" />
          <LoginForm />
        </div>
      </section>
    </main>
  );
}
