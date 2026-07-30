"use client";

import dynamic from "next/dynamic";
import { profile } from "@/data/profile";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function Hero() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden">
      <div className="absolute inset-0 -z-0 opacity-70">
        <HeroScene />
      </div>
      <div className="pointer-events-none relative z-10 mx-auto max-w-4xl px-6">
        <div className="max-w-xl rounded-2xl bg-white/70 p-6 backdrop-blur-sm dark:bg-black/50">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{profile.name}</h1>
          <p className="mt-3 text-xl text-black/70 dark:text-white/70">{profile.headline}</p>
          <p className="mt-1 text-sm text-black/50 dark:text-white/50">{profile.location}</p>
          <div className="pointer-events-auto mt-6 flex flex-wrap gap-3">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-black px-4 py-2 text-sm font-medium text-white transition hover:opacity-80 dark:bg-white dark:text-black"
            >
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-black/20 px-4 py-2 text-sm font-medium transition hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full border border-black/20 px-4 py-2 text-sm font-medium transition hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
