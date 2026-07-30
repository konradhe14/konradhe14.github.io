import { experience } from "@/data/profile";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="snap-section flex min-h-screen flex-col justify-center px-6 py-16">
      <Reveal>
        <div className="mx-auto w-full max-w-4xl rounded-2xl bg-white/70 p-6 backdrop-blur-sm dark:bg-black/50 sm:p-10">
          <h2 className="text-2xl font-semibold tracking-tight">Experience</h2>
          <ol className="mt-8 space-y-10 border-l border-black/10 pl-6 dark:border-white/10">
            {experience.map((job) => (
              <li key={`${job.company}-${job.role}`} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-indigo-500" />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-medium">{job.role}</h3>
                  <span className="text-sm text-black/50 dark:text-white/50">
                    {job.startDate} — {job.endDate}
                  </span>
                </div>
                <p className="text-black/70 dark:text-white/70">
                  {job.company}
                  {job.location ? ` · ${job.location}` : ""}
                </p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-black/70 dark:text-white/70">
                  {job.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}
