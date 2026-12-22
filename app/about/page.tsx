
import Link from "next/link";

export default function About() {
  return (
    <main>
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <div>
          <p className="mb-4 font-bold tracking-widest text-violet-600">
            ABOUT TECHSTORE
          </p>

          <h1 className="text-5xl font-black leading-tight">
            Technology for a Better Tomorrow.
          </h1>

          <p className="mt-7 leading-8 text-gray-500">
            We believe technology should make everyday life
            easier, smarter and more enjoyable. Our mission
            is to bring quality electronics and modern
            innovation closer to everyone.
          </p>

          <Link
            href="/products"
            className="mt-8 inline-block rounded-xl bg-violet-600 px-7 py-4 font-semibold text-white hover:bg-violet-700"
          >
            Explore Our Products →
          </Link>
        </div>
 
        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000"
          alt="Modern workspace"
          className="h-[450px] w-full rounded-3xl object-cover"
        />
      </section>

      <section className="bg-gray-50 px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 text-center md:grid-cols-3">
          <div>
            <h2 className="text-4xl font-black text-violet-600">10K+</h2>
            <p className="mt-3 text-gray-500">Happy Customers</p>
          </div>
          <div>
            <h2 className="text-4xl font-black text-violet-600">500+</h2>
            <p className="mt-3 text-gray-500">Products</p>
          </div>
          <div>
            <h2 className="text-4xl font-black text-violet-600">5 Years</h2>
            <p className="mt-3 text-gray-500">Experience</p>
          </div>
        </div>
      </section>
    </main>
  );
}
