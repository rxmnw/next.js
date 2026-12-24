
export type Project = {
  slug: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  year: string;
};

export const projects: Project[] = [
  {
    slug: "debt-tracker",
    title: "Debt Tracker",
    description:
      "A web application for managing debts, tracking payments and organizing financial records.",
    category: "Full Stack",
    technologies: ["React", "TypeScript", "Node.js"],
    year: "2026",
  },
  {
    slug: "todo-app",
    title: "Todo Application",
    description:
      "A task management application with CRUD functionality and a clean user interface.",
    category: "Frontend",
    technologies: ["React", "Tailwind CSS"],
    year: "2026",
  },
  {
    slug: "portfolio",
    title: "Personal Portfolio",
    description:
      "My personal developer portfolio built with modern Next.js features.",
    category: "Frontend",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    year: "2026",
  },
];
