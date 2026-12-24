
import Link from "next/link";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Blog", href: "/blog" },
];

export default function Navbar() {
  return (

    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#080D18]/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <Link href="/" className="text-2xl font-bold tracking-tighter">
          HR<span className="text-[#3987FF]">.</span>DEV
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm text-gray-400 transition hover:text-[#3987FF]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <a
          href="#contact"
          className="rounded-full border border-[#3987FF]/50 px-5 py-2 text-sm text-[#3987FF] transition hover:bg-[#3987FF] hover:text-white"
        >
          Let's Talk ↗
        </a>

      </nav>
    </header>
  );
}
