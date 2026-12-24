
const skills = [
  { name: "HTML5", category: "Markup" },
  { name: "CSS3", category: "Styling" },
  { name: "JavaScript", category: "Language" },
  { name: "TypeScript", category: "Language" },
  { name: "React", category: "Library" },
  { name: "Next.js", category: "Framework" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Git & GitHub", category: "Tools" },
];

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-32">
      <div className="mx-auto max-w-7xl">

        <p className="mb-4 text-sm tracking-widest text-[#3987FF]">
          02 / TECH STACK
        </p>

        <h2 className="text-4xl font-bold sm:text-6xl">
          Technologies I
          <span className="text-[#3987FF]"> use.</span>
        </h2>

        <p className="mt-6 max-w-xl text-gray-400">
          Tools and technologies I'm learning and using
          to build modern web applications.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="group rounded-2xl border border-white/10 bg-[#111C2E] p-6 transition duration-300 hover:-translate-y-2 hover:border-[#3987FF]/50 hover:bg-[#3987FF]/5"
            >
              <div className="mb-8 flex h-10 w-10 items-center justify-center rounded-lg bg-[#3987FF]/10 text-xl text-[#3987FF]">
                {"</>"}
              </div>

              <h3 className="font-semibold transition group-hover:text-[#3987FF]">
                {skill.name}
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                {skill.category}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
