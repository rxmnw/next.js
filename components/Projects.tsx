
import Link from "next/link";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-32">
      <div className="mx-auto max-w-7xl">

        <p className="mb-4 text-sm tracking-widest text-[#3987FF]">
          03 / SELECTED WORK
        </p>

        <h2 className="text-4xl font-bold sm:text-6xl">
          Featured <span className="text-[#3987FF]">Projects.</span>
        </h2>

        <p className="mt-6 max-w-xl text-gray-400">
          Some of my learning projects and experiments
          with modern web technologies.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project, index) => (
            <article
              key={project.slug}
              className="group rounded-2xl border border-white/10 bg-[#111C2E] p-6 transition duration-300 hover:-translate-y-2 hover:border-[#3987FF]/50"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#3987FF]">
                  0{index + 1} / {project.category}
                </span>
                <span className="text-sm text-gray-500">
                  {project.year}
                </span>
              </div>

              <div className="my-10 flex h-36 items-center justify-center rounded-xl bg-[#080D18]">
                <span className="text-4xl font-bold text-[#3987FF]">
                  {"</>"}
                </span>
              </div>

              <h3 className="text-2xl font-bold group-hover:text-[#3987FF]">
                {project.title}
              </h3>

              <p className="mt-3 min-h-20 text-sm leading-relaxed text-gray-400">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <Link
                href={`/projects/${project.slug}`}
                className="mt-8 inline-block text-sm font-semibold text-[#3987FF] transition hover:text-white"
              >
                View Project ↗
              </Link>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}
