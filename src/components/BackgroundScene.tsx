"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function BackgroundScene() {
  return (
    <div className="fixed inset-0 -z-10 opacity-70">
      <HeroScene />
    </div>
  );
}
