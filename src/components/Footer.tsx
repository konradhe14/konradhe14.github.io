import { profile } from "@/data/profile";
import Reveal from "./Reveal";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="snap-section flex min-h-screen flex-col justify-center border-t border-black/10 dark:border-white/10"
    >
      <Reveal>
        <div className="mx-auto max-w-4xl rounded-2xl bg-white/70 px-6 py-12 text-center backdrop-blur-sm dark:bg-black/50">
          <h2 className="text-2xl font-semibold tracking-tight">Get in touch</h2>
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
      </Reveal>
    </footer>
  );
}
