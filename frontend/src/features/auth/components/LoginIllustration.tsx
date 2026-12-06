"use client";

import Image from "next/image";
import * as React from "react";

export interface LoginIllustrationProps {
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
}

export function LoginIllustration({
  imageSrc = "/assets/images/login-illustration.jpg",
  imageAlt = "Industrial worker climbing yellow tower",
  className = "",
}: LoginIllustrationProps) {
  const [hasImageError, setHasImageError] = React.useState(false);

  return (
    <aside
      aria-label="Portal visual illustration"
      className={`relative h-52 w-full shrink-0 overflow-hidden bg-[#1E293B] sm:h-64 md:h-auto md:min-h-screen md:w-[49%] lg:w-[53.5%] ${className}`.trim()}
    >
      {!hasImageError ? (
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="(min-width: 1024px) 54vw, (min-width: 768px) 49vw, 100vw"
          onError={() => setHasImageError(true)}
          className="object-cover object-center"
        />
      ) : null}

      <svg
        aria-hidden="true"
        viewBox="0 0 1000 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full md:hidden"
      >
        <path
          d="M0 30 C 280 95, 720 0, 1000 55 L 1000 100 L 0 100 Z"
          fill="#FFFFFF"
        />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 540 1000"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
      >
        <path
          d="M 210 0 L 540 0 L 540 1000 L 440 1000 C 490 905, 535 775, 535 615 C 535 415, 305 225, 210 0 Z"
          fill="#FFFFFF"
        />
      </svg>
    </aside>
  );
}
