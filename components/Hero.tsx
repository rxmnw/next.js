
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24"
    >
      <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-[#3987FF]/15 blur-[130px]" />

      <div className="relative mx-auto w-full max-w-7xl">

        <div className="mb-8 flex items-center gap-3">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#3987FF]" />
          <p className="text-sm tracking-widest text-[#3987FF]">
            FRONTEND DEVELOPER & STUDENT
          </p>
        </div>

        <h1 className="max-w-5xl text-5xl font-bold leading-tight tracking-tighter sm:text-7xl md:text-8xl">
          BUILDING
          <br />
          <span className="text-[#3987FF]">DIGITAL</span>
          <br />
          EXPERIENCES<span className="text-[#3987FF]">.</span>
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-gray-400">
          Hi, I'm a frontend developer from Dushanbe, Tajikistan.
          I build modern web experiences and turn ideas into reality
          using React and Next.js.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="#projects"
            className="rounded-full bg-[#3987FF] px-8 py-4 font-semibold text-white transition hover:scale-105 hover:bg-blue-500"
          >
            Explore Projects ↗
          </Link>

          <a
            href="https://github.com/rxmnw"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/20 px-8 py-4 transition hover:border-[#3987FF] hover:text-[#3987FF]"
          >
            GitHub ↗
          </a>
        </div>

        <div className="mt-20 flex flex-wrap gap-12 border-t border-white/10 pt-8">
          {["React", "Next.js", "TypeScript"].map((item) => (
            <div key={item}>
              <p className="text-2xl font-bold text-[#3987FF]">
                {item}
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Technology
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
