import { education, certifications, languages } from "@/data/profile";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="snap-section flex min-h-screen flex-col justify-center px-6 py-16">
      <Reveal>
        <div className="mx-auto w-full max-w-4xl rounded-2xl bg-white/70 p-6 backdrop-blur-sm dark:bg-black/50 sm:p-10">
          <h2 className="text-2xl font-semibold tracking-tight">Education</h2>
          <div className="mt-8 space-y-6">
            {education.map((edu) => (
              <div key={`${edu.institution}-${edu.degree}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-medium">{edu.institution}</h3>
                  <span className="text-sm text-black/50 dark:text-white/50">
                    {edu.startDate} — {edu.endDate}
                  </span>
                </div>
                <p className="text-black/70 dark:text-white/70">{edu.degree}</p>
                {edu.details && (
                  <p className="mt-1 text-sm text-black/60 dark:text-white/60">{edu.details}</p>
                )}
              </div>
            ))}
          </div>

          {certifications.length > 0 && (
            <div className="mt-10">
              <h3 className="text-lg font-medium">Certifications</h3>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-black/70 dark:text-white/70">
                {certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          )}

          {languages.length > 0 && (
            <div className="mt-10">
              <h3 className="text-lg font-medium">Languages</h3>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-black/70 dark:text-white/70">
                {languages.map((l) => (
                  <li key={l.name}>
                    {l.name} <span className="text-black/40 dark:text-white/40">— {l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
