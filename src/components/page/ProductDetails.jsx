import React from "react";
import image1 from "../../assets/image1.jpeg";
import image2 from "../../assets/image2.jpeg";
import image3 from "../../assets/image3.jpeg";
import image4 from "../../assets/image4.jpeg";

const productImages = [image1, image2, image3, image4];
const sizes = ["S", "M", "L", "XL"];
const highlights = [
  "Premium breathable cotton blend",
  "Relaxed fit for everyday comfort",
  "Easy wash, color-safe fabric",
  "Free delivery on orders over $80",
];

export default function ProductDetails() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-screen-xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="grid gap-4">
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
              <img
                src={image1}
                alt="Classic Cotton Tee"
                className="h-full max-h-[620px] w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-4 gap-3">
              {productImages.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  className={`overflow-hidden rounded-lg border bg-slate-100 ${
                    index === 0 ? "border-slate-950" : "border-slate-200"
                  }`}
                  aria-label={`View product image ${index + 1}`}
                >
                  <img
                    src={image}
                    alt=""
                    className="aspect-square w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-blue-700">
                Best seller
              </span>
              <span className="text-sm font-bold text-amber-500">
                4.8 rating
              </span>
              <span className="text-sm font-medium text-slate-500">
                128 reviews
              </span>
            </div>

            <p className="text-sm font-bold uppercase tracking-wide text-slate-500">
              Men's Fashion
            </p>
            <h1 className="mt-3 text-4xl font-black leading-tight text-slate-950 lg:text-5xl">
              Classic Cotton Tee
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
              A clean, comfortable tee made for daily wear. Soft texture,
              premium finishing, and a modern fit make it easy to pair with
              denim, joggers, or layered outfits.
            </p>

            <div className="mt-6 flex items-end gap-3">
              <span className="text-4xl font-black text-slate-950">$29.00</span>
              <span className="pb-1 text-lg font-bold text-slate-400 line-through">
                $42.00
              </span>
              <span className="mb-1 rounded-md bg-emerald-50 px-2 py-1 text-xs font-black text-emerald-700">
                Save 31%
              </span>
            </div>

            <div className="mt-8">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-black uppercase tracking-wide text-slate-950">
                  Select size
                </h2>
                <a href="#" className="text-sm font-bold text-blue-700">
                  Size guide
                </a>
              </div>
              <div className="grid grid-cols-4 gap-3 sm:max-w-md">
                {sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`h-12 rounded-lg border text-sm font-black transition ${
                      size === "M"
                        ? "border-slate-950 bg-slate-950 text-white"
                        : "border-slate-200 text-slate-950 hover:border-slate-950"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <div className="flex h-12 w-full items-center justify-between rounded-lg border border-slate-200 sm:w-36">
                <button
                  type="button"
                  className="h-full px-4 text-xl font-bold text-slate-500 hover:text-slate-950"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="text-sm font-black text-slate-950">1</span>
                <button
                  type="button"
                  className="h-full px-4 text-xl font-bold text-slate-500 hover:text-slate-950"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="h-12 flex-1 rounded-lg bg-slate-950 px-6 text-sm font-black text-white transition hover:bg-blue-700"
              >
                Add to cart
              </button>
              <button
                type="button"
                className="h-12 rounded-lg border border-slate-200 px-5 text-sm font-black text-slate-950 transition hover:border-slate-950"
              >
                Wishlist
              </button>
            </div>

            <div className="mt-8 rounded-lg border border-slate-200 bg-slate-50 p-5">
              <h2 className="text-sm font-black uppercase tracking-wide text-slate-950">
                Product highlights
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm font-medium text-slate-600"
                  >
                    <span className="mt-1 h-2 w-2 rounded-full bg-blue-700" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 grid gap-3 text-sm font-bold text-slate-600 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-200 p-4">
                Free returns
              </div>
              <div className="rounded-lg border border-slate-200 p-4">
                Secure payment
              </div>
              <div className="rounded-lg border border-slate-200 p-4">
                Fast shipping
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
