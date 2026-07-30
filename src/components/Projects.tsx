import { projects } from "@/data/profile";
import Reveal from "./Reveal";

export default function Projects() {
  if (projects.length === 0) return null;

  return (
    <section id="projects" className="snap-section flex min-h-screen flex-col justify-center px-6 py-16">
      <Reveal>
        <div className="mx-auto w-full max-w-4xl rounded-2xl bg-white/70 p-6 backdrop-blur-sm dark:bg-black/50 sm:p-10">
          <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {projects.map((p) => (
              <div
                key={p.name}
                className="rounded-xl border border-black/10 p-5 transition hover:border-black/25 dark:border-white/10 dark:hover:border-white/25"
              >
                <h3 className="font-medium">{p.name}</h3>
                <p className="mt-2 text-sm text-black/70 dark:text-white/70">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-black/5 px-2 py-0.5 text-xs dark:bg-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex gap-4 text-sm">
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                      Repo
                    </a>
                  )}
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                      Live
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
