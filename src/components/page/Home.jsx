import React from "react";
import image1 from "../../assets/image1.jpeg";
import image2 from "../../assets/image2.jpeg";
import image3 from "../../assets/image3.jpeg";
import image4 from "../../assets/image4.jpeg";

const products = [
  {
    id: 1,
    name: "Classic Cotton Tee",
    category: "Men's Fashion",
    price: "$29.00",
    oldPrice: "$42.00",
    rating: "4.8",
    image: image1,
    badge: "New",
  },
  {
    id: 2,
    name: "Urban Leather Bag",
    category: "Accessories",
    price: "$74.00",
    oldPrice: "$95.00",
    rating: "4.9",
    image: image2,
    badge: "Best",
  },
  {
    id: 3,
    name: "Minimal Runner Shoe",
    category: "Footwear",
    price: "$86.00",
    oldPrice: "$120.00",
    rating: "4.7",
    image: image3,
    badge: "Sale",
  },
  {
    id: 4,
    name: "Everyday Smart Watch",
    category: "Gadgets",
    price: "$149.00",
    oldPrice: "$189.00",
    rating: "4.9",
    image: image4,
    badge: "Hot",
  },
];

export default function Home() {
  return (
    <main className="bg-slate-50">
      <section className="mx-auto max-w-screen-xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
              Featured Products
            </span>
            <h1 className="mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
              Shop our latest collection
            </h1>
          </div>
          <a
            href="#"
            className="inline-flex w-fit items-center justify-center rounded-lg bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            View all products
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.id}
              className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-blue-700 shadow-sm">
                  {product.badge}
                </span>
              </div>

              <div className="p-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-slate-500">
                    {product.category}
                  </p>
                  <p className="text-sm font-semibold text-amber-500">
                    {product.rating}
                  </p>
                </div>

                <h2 className="min-h-14 text-lg font-bold leading-7 text-slate-950">
                  {product.name}
                </h2>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xl font-bold text-slate-950">
                      {product.price}
                    </span>
                    <span className="ml-2 text-sm font-medium text-slate-400 line-through">
                      {product.oldPrice}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="mt-5 w-full rounded-lg border border-slate-950 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-slate-950 hover:text-white"
                >
                  Add to cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
