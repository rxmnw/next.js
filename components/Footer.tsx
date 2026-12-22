
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-950 px-6 py-14 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <Link href="/" className="text-2xl font-black">
            TECH<span className="text-violet-500">STORE.</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
            Your destination for modern technology,
            quality products and a better digital lifestyle.
          </p>
        </div>

        <div>
          <h3 className="mb-5 font-bold">Quick Links</h3>
          <div className="flex flex-col gap-3 text-sm text-gray-400">
            <Link href="/" className="hover:text-white">Home</Link>
            <Link href="/products" className="hover:text-white">Products</Link>
            <Link href="/about" className="hover:text-white">About Us</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-bold">Contact</h3>
          <div className="flex flex-col gap-3 text-sm text-gray-400">
            <p>Email: info@techstore.com</p>
            <p>Phone: +992 900 000 000</p>
            <p>Dushanbe, Tajikistan</p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-gray-800 pt-7 text-center text-sm text-gray-500">
        © 2026 TECHSTORE. All rights reserved.
      </div>
    </footer>
  );
}
