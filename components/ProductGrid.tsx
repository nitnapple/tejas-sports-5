"use client";
import { useState, useMemo } from "react";
import { products, categories } from "@/lib/mockData";
import ProductCard from "./ProductCard";

const sortOptions = [
  { label: "Featured",     value: "featured"   },
  { label: "Price: Low",   value: "price-asc"  },
  { label: "Price: High",  value: "price-desc" },
  { label: "Top Rated",    value: "rating"     },
];

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let list = products.filter(p => {
      const matchCat  = activeCategory === "All" || p.category === activeCategory;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
    if (sort === "price-asc")  list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating")     list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [activeCategory, sort, search]);

  return (
    <section id="shop" className="max-w-8xl mx-auto px-4 md:px-8">
      {/* Section header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="section-eyebrow mb-1">— Our Collection</p>
          <h2 className="section-title text-4xl md:text-5xl">ALL <span className="text-shimmer">PRODUCTS</span></h2>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Search */}
          <div className="flex items-center gap-2 bg-pitch-800 border border-amber-900/25 rounded-xl px-3 py-2 focus-within:border-amber-700/50 transition-colors">
            <svg className="w-3.5 h-3.5 text-amber-700 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M16.65 16.65A7.5 7.5 0 1116.65 2a7.5 7.5 0 010 14.65z" />
            </svg>
            <input
              type="text"
              placeholder="Search…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-transparent text-xs text-amber-200 placeholder:text-amber-800/60 outline-none w-32"
            />
          </div>

          {/* Sort */}
          <div className="relative">
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="appearance-none bg-pitch-800 border border-amber-900/25 text-amber-300 text-xs font-semibold rounded-xl pl-3 pr-7 py-2 focus:outline-none focus:border-amber-700/50 transition-colors cursor-pointer"
            >
              {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <svg className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-amber-700 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Nivia-style pill filter tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide mb-6">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-shrink-0 px-5 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider border transition-all duration-200 ${
              activeCategory === cat
                ? "bg-amber-500 text-pitch-DEFAULT border-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.4)]"
                : "bg-transparent text-amber-600 border-amber-900/50 hover:border-amber-700/60 hover:text-amber-400"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Count */}
      <p className="text-[11px] text-amber-800 mb-5 tracking-wide">
        Showing {filtered.length} of {products.length} products
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} delay={i * 45} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center py-24 gap-3 text-amber-800">
          <span className="text-5xl">🔍</span>
          <p className="text-sm">No products match your filters.</p>
          <button onClick={() => { setSearch(""); setActiveCategory("All"); }}
            className="text-amber-500 text-xs underline underline-offset-2 hover:text-amber-300 transition-colors">
            Clear all filters
          </button>
        </div>
      )}
    </section>
  );
}
