
import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Audio",
    price: "$199",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Accessories",
    price: "$149",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
  {
    id: 3,
    name: "Modern Camera",
    category: "Electronics",
    price: "$299",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
  },
  {
    id: 4,
    name: "Premium Laptop",
    category: "Computers",
    price: "$899",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
  },
];

export default function Products() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-12 flex items-end justify-between">
        <div>
          <p className="mb-3 text-sm font-bold tracking-widest text-violet-600">
            OUR COLLECTION
          </p>
          <h2 className="text-3xl font-black md:text-4xl">
            Featured Products
          </h2>
        </div>

        <Link
          href="/products"
          className="text-sm font-bold text-violet-600 hover:text-violet-800"
        >
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="overflow-hidden bg-gray-50">
              <img
                src={product.image}
                alt={product.name}
                className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="p-5">
              <p className="text-xs font-medium text-violet-600">
                {product.category}
              </p>

              <h3 className="mt-2 font-bold">{product.name}</h3>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-xl font-black">{product.price}</span>
                <button className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-semibold transition hover:bg-violet-600 hover:text-white">
                  View
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
