import React from "react";

const footerSections = [
  {
    title: "Shop",
    links: ["New arrivals", "Best sellers", "Gift cards", "Sale"],
  },
  {
    title: "Support",
    links: ["Help center", "Shipping", "Returns", "Track order"],
  },
  {
    title: "Company",
    links: ["About us", "Careers", "Privacy policy", "Terms"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">
      <div className="mx-auto max-w-screen-xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <a href="#" className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-white text-lg font-black text-slate-950">
                J
              </span>
              <span>
                <span className="block text-xl font-black leading-5">
                  July Store
                </span>
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Premium shop
                </span>
              </span>
            </a>

            <p className="mt-5 max-w-md text-sm leading-6 text-slate-300">
              Curated fashion, accessories, and everyday essentials designed for
              simple, confident shopping.
            </p>

            <form className="mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
              <label className="sr-only" htmlFor="newsletter-email">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email"
                className="h-12 flex-1 rounded-lg border border-white/10 bg-white/10 px-4 text-sm font-medium text-white outline-none placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-500/20"
              />
              <button
                type="submit"
                className="h-12 rounded-lg bg-blue-600 px-5 text-sm font-bold text-white transition hover:bg-blue-500"
              >
                Subscribe
              </button>
            </form>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {footerSections.map((section) => (
              <div key={section.title}>
                <h2 className="text-sm font-black uppercase tracking-wide text-white">
                  {section.title}
                </h2>
                <ul className="mt-4 space-y-3">
                  {section.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm font-medium text-slate-300 transition hover:text-white"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 border-t border-white/10 pt-6 md:grid-cols-3 md:items-center">
          <p className="text-sm font-medium text-slate-400">
            Copyright 2026 July Store. All rights reserved.
          </p>

          <div className="text-sm font-medium text-slate-400 md:text-center">
            support@julystore.com | +1 800 555 0199
          </div>

          <div className="flex gap-3 md:justify-end">
            {["f", "x", "in"].map((item) => (
              <a
                key={item}
                href="#"
                className="grid h-10 min-w-10 place-items-center rounded-lg border border-white/10 px-3 text-sm font-black text-slate-300 transition hover:border-blue-400 hover:text-white"
                aria-label={`Follow us on ${item}`}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
