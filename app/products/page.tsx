
import Products from "@/components/Products";

export default function ProductsPage() {
  return (
    <main>
      <section className="bg-violet-50 px-6 py-20 text-center">
        <p className="mb-4 font-bold tracking-widest text-violet-600">
          DISCOVER OUR COLLECTION
        </p>

        <h1 className="text-5xl font-black">
          Our Products
        </h1>

 
        <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-500">
          Explore our collection of premium electronics
          designed to improve your everyday life.
        </p>
      </section>

      <Products />
    </main>
  );
}
