
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-2xl font-black tracking-tight">
          TECH<span className="text-violet-600">STORE.</span>
        </Link>

        <div className="hidden items-center gap-9 text-sm font-medium text-gray-600 md:flex">
          <Link href="/" className="hover:text-violet-600">Home</Link>
          <Link href="/products" className="hover:text-violet-600">Products</Link>
          <Link href="/about" className="hover:text-violet-600">About</Link>
        </div>

        <Link
          href="/products"
          className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
        >
          Shop Now →
        </Link>
      </nav>
    </header>
  );
}
