
import Link from "next/link";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
      <div>
        <span className="mb-6 inline-block rounded-full bg-violet-50 px-4 py-2 text-xs font-bold tracking-widest text-violet-600">
          NEW COLLECTION 2026
        </span>

        <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">
          Technology
          <br />
          That Moves
          <span className="text-violet-600"> You.</span>
        </h1>

        <p className="mt-7 max-w-lg leading-7 text-gray-500">
          Discover the latest technology and upgrade your everyday
          life with our premium collection of electronic products.
        </p>

        <div className="mt-9 flex flex-wrap gap-4">
          <Link
            href="/products"
            className="rounded-xl bg-violet-600 px-7 py-4 font-semibold text-white transition hover:bg-violet-700"
          >
            Explore Products →
          </Link>

          <Link
            href="/about"
            className="rounded-xl border border-gray-200 px-7 py-4 font-semibold transition hover:bg-gray-50"
          >
            Learn More
          </Link>
        </div>

        <div className="mt-12 flex gap-10">
          <div>
            <h3 className="text-2xl font-bold">10k+</h3>
            <p className="text-sm text-gray-500">Customers</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold">500+</h3>
            <p className="text-sm text-gray-500">Products</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold">4.9</h3>
            <p className="text-sm text-gray-500">Rating</p>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="absolute -inset-5 rounded-[40px] bg-violet-100 blur-2xl" />
        <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000"
          alt="Premium headphones"
          className="relative h-[420px] w-full rounded-[32px] object-cover shadow-xl md:h-[550px]"
        />
        <div className="absolute bottom-6 left-6 rounded-2xl bg-white p-5 shadow-lg">
          <p className="text-sm text-gray-500">Featured product</p>
          <p className="mt-1 font-bold">Premium Headphones</p>
          <p className="mt-1 font-bold text-violet-600">$199.00</p>
        </div>
      </div>
    </section>
  );
}
