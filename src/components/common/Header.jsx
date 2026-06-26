import React from "react";

const navItems = ["New Arrivals", "Men", "Women", "Accessories", "Sale"];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-5">
          <a href="#" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-slate-950 text-lg font-black text-white">
              J
            </span>
            <span>
              <span className="block text-xl font-black leading-5 text-slate-950">
                July Store
              </span>
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Premium shop
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm font-bold text-slate-700 transition hover:text-blue-700"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="hidden flex-1 justify-end md:flex">
            <label className="relative w-full max-w-xs">
              <span className="sr-only">Search products</span>
              <svg
                className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m21 21-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
                />
              </svg>
              <input
                type="search"
                placeholder="Search products"
                className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </label>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="hidden h-11 rounded-lg px-4 text-sm font-bold text-slate-700 transition hover:bg-slate-100 hover:text-slate-950 sm:inline-flex sm:items-center"
            >
              Sign in
            </button>
            <button
              type="button"
              className="relative grid h-11 w-11 place-items-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
              aria-label="Cart"
            >
              <svg
                className="h-5 w-5"
                aria-hidden="true"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 8h12l-1 12H7L6 8Zm3 0a3 3 0 1 1 6 0"
                />
              </svg>
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-blue-700 px-1 text-xs font-bold text-white">
                2
              </span>
            </button>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-lg bg-slate-950 text-white lg:hidden"
              aria-label="Open menu"
            >
              <svg
                className="h-6 w-6"
                aria-hidden="true"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="2"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              </svg>
            </button>
          </div>
        </div>

        <nav
          className="flex gap-4 overflow-x-auto border-t border-slate-100 py-3 lg:hidden"
          aria-label="Mobile primary"
        >
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="shrink-0 text-sm font-bold text-slate-600 hover:text-blue-700"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
