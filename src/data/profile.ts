// ---------------------------------------------------------------------------
// EDIT THIS FILE with your real information — everything on the page is
// generated from the data below. Nothing else needs to change.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Konrad Hermanowski",
  headline: "Software Engineer", // TODO: e.g. "Full-Stack Developer | TypeScript & Cloud"
  location: "Germany", // TODO: your city/country
  email: "konrad.hermanowski.007@gmail.com",
  links: {
    github: "https://github.com/konradhe14",
    linkedin: "https://de.linkedin.com/in/konradhe",
    // website: "https://konradhe14.github.io",
  },
  about:
    "TODO: Write a 2-4 sentence professional summary. What do you do, what are you great at, what are you looking for? Think of this as your LinkedIn 'About' section.",
};

export type ExperienceEntry = {
  company: string;
  role: string;
  location?: string;
  startDate: string; // e.g. "Jan 2022"
  endDate: string; // e.g. "Present"
  highlights: string[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "Company Name",
    role: "Job Title",
    location: "City, Country",
    startDate: "Mon YYYY",
    endDate: "Present",
    highlights: [
      "TODO: Key achievement or responsibility, quantified if possible.",
      "TODO: Another highlight — technology used, impact delivered.",
      "TODO: A third bullet point.",
    ],
  },
  {
    company: "Previous Company",
    role: "Previous Job Title",
    location: "City, Country",
    startDate: "Mon YYYY",
    endDate: "Mon YYYY",
    highlights: [
      "TODO: Key achievement or responsibility.",
      "TODO: Another highlight.",
    ],
  },
];

export type EducationEntry = {
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
  details?: string;
};

export const education: EducationEntry[] = [
  {
    institution: "University Name",
    degree: "Degree, Field of Study",
    startDate: "YYYY",
    endDate: "YYYY",
    details: "TODO: notable coursework, thesis, honors, etc. (optional)",
  },
];

export const skills: Record<string, string[]> = {
  Languages: ["TypeScript", "JavaScript", "Python"],
  "Frameworks & Libraries": ["React", "Next.js", "Node.js"],
  "Cloud & Infrastructure": ["AWS", "Docker", "Git"],
  Tools: ["VS Code", "Figma", "Linux"],
};

export type ProjectEntry = {
  name: string;
  description: string;
  tech: string[];
  url?: string;
  repo?: string;
};

export const projects: ProjectEntry[] = [
  {
    name: "Project Name",
    description: "TODO: One or two sentences describing what this project does and why it matters.",
    tech: ["Next.js", "TypeScript"],
    repo: "https://github.com/konradhe14/project-name",
  },
];

export const certifications: string[] = [
  // "TODO: e.g. AWS Certified Solutions Architect (2024)",
];

export const languages: { name: string; level: string }[] = [
  { name: "Polish", level: "Native" }, // TODO adjust
  { name: "German", level: "TODO" },
  { name: "English", level: "TODO" },
];
