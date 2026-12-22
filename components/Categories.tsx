
const categories = [
  {
    name: "Headphones",
    icon: "🎧",
    count: "24 Products",
  },
  {
    name: "Smartphones",
    icon: "📱",
    count: "18 Products",
  },
  {
    name: "Laptops",
    icon: "💻",
    count: "12 Products",
  },
  {
    name: "Smart Watches",
    icon: "⌚",
    count: "16 Products",
  },
];

export default function Categories() {
  return (
    <section className="bg-gray-50 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="mb-3 text-sm font-bold tracking-widest text-violet-600">
              CATEGORIES
            </p>
            <h2 className="text-3xl font-black md:text-4xl">
              Shop by Category
            </h2>
          </div>
          <p className="hidden text-sm text-gray-500 md:block">
            Find what you need
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {categories.map((category) => (
            <div
              key={category.name}
              className="rounded-2xl border border-gray-100 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-7 text-4xl">{category.icon}</div>
              <h3 className="font-bold">{category.name}</h3>
              <p className="mt-2 text-sm text-gray-400">
                {category.count}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
