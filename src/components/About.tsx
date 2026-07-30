import { profile } from "@/data/profile";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="snap-section flex min-h-screen flex-col justify-center px-6 py-16">
      <Reveal>
        <div className="mx-auto w-full max-w-4xl rounded-2xl bg-white/70 p-6 backdrop-blur-sm dark:bg-black/50 sm:p-10">
          <h2 className="text-2xl font-semibold tracking-tight">About</h2>
          <p className="mt-4 leading-relaxed text-black/70 dark:text-white/70">{profile.about}</p>
        </div>
      </Reveal>
    </section>
  );
}
