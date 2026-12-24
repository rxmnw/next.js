
export default function About() {
  const features = [
    "Constant Learning",
    "Creative Thinking",
    "Problem Solving",
    "Building Projects",
  ];

  return (
    <section id="about" className="px-6 py-32">
      <div className="mx-auto max-w-7xl">

        <p className="mb-4 text-sm tracking-widest text-[#3987FF]">
          01 / ABOUT ME
        </p>

        <h2 className="max-w-3xl text-4xl font-bold sm:text-6xl">
          Turning curiosity into
          <span className="text-[#3987FF]"> code.</span>
        </h2>

        <div className="mt-12 grid gap-10 md:grid-cols-2">

          <div>
            <p className="text-lg leading-relaxed text-gray-400">
              I'm a Frontend Developer & Student from Dushanbe,
              Tajikistan, passionate about creating modern
              and interactive web applications.
            </p>

            <p className="mt-6 text-lg leading-relaxed text-gray-400">
              Currently, I'm focusing on React, Next.js
              and TypeScript. I enjoy learning new technologies,
              solving problems and turning ideas into reality.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div
                key={feature}
                className="rounded-2xl border border-white/10 bg-[#111C2E] p-6 transition hover:-translate-y-1 hover:border-[#3987FF]/50"
              >
                <p className="text-3xl font-bold text-[#3987FF]">
                  0{index + 1}
                </p>
                <p className="mt-3 text-sm text-gray-400">
                  {feature}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
