import { skills } from "@/data/profile";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="snap-section flex min-h-screen flex-col justify-center px-6 py-16">
      <Reveal>
        <div className="mx-auto w-full max-w-4xl rounded-2xl bg-white/70 p-6 backdrop-blur-sm dark:bg-black/50 sm:p-10">
          <h2 className="text-2xl font-semibold tracking-tight">Skills</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <h3 className="text-sm font-medium uppercase tracking-wide text-black/50 dark:text-white/50">
                  {category}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-black/10 px-3 py-1 text-sm dark:border-white/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
