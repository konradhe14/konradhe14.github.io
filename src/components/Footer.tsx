import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-black/10 dark:border-white/10">
      <div className="mx-auto max-w-4xl px-6 py-12 text-center">
        <h2 className="text-2xl font-semibold tracking-tight">Get in touch</h2>
        <p className="mt-3 text-black/70 dark:text-white/70">
          <a href={`mailto:${profile.email}`} className="underline underline-offset-2">
            {profile.email}
          </a>
        </p>
        <div className="mt-4 flex justify-center gap-4 text-sm">
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="underline underline-offset-2">
            GitHub
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="underline underline-offset-2">
            LinkedIn
          </a>
        </div>
        <p className="mt-8 text-xs text-black/40 dark:text-white/40">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
