"use client";

import dynamic from "next/dynamic";

const HeroSurface = dynamic(() => import("@/components/HeroSurface"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 -z-10" aria-hidden />,
});

export default function HeroSurfaceLoader() {
  return <HeroSurface />;
}
