
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen px-6 py-32">
      <div className="mx-auto max-w-4xl">

        <Link
          href="/#projects"
          className="text-sm text-[#3987FF] hover:text-white"
        >
          ← Back to Projects
        </Link>

        <p className="mt-16 text-sm tracking-widest text-[#3987FF]">
          {project.category} / {project.year}
        </p>

        <h1 className="mt-5 text-5xl font-bold sm:text-7xl">
          {project.title}
          <span className="text-[#3987FF]">.</span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-gray-400">
          {project.description}
        </p>

        <div className="mt-12 rounded-2xl border border-white/10 bg-[#111C2E] p-8">
          <h2 className="text-xl font-bold">Technologies</h2>

          <div className="mt-5 flex flex-wrap gap-3">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[#3987FF]/30 px-4 py-2 text-sm text-[#3987FF]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
