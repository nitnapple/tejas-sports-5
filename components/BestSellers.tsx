"use client";
import { products } from "@/lib/mockData";
import ProductCard from "./ProductCard";

export default function BestSellers() {
  const bestSellers = products.filter(p => p.badge === "Bestseller" || p.rating >= 4.7).slice(0, 6);

  return (
    <section className="max-w-8xl mx-auto px-4 md:px-8">
      {/* Header */}
      <div className="flex items-end justify-between mb-6">
        <div>
          <p className="section-eyebrow mb-1">— Crowd Favourites</p>
          <h2 className="section-title text-4xl md:text-5xl">BEST <span className="text-shimmer">SELLERS</span></h2>
        </div>
        <a href="#shop" className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:text-amber-400 uppercase tracking-widest transition-colors">
          View All <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/></svg>
        </a>
      </div>

      {/* Horizontal scroll row on mobile, grid on desktop */}
      <div className="scroll-row flex md:grid md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 pb-2">
        {bestSellers.map((p, i) => (
          <div key={p.id} className="flex-shrink-0 w-[200px] md:w-auto">
            <ProductCard product={p} delay={i * 60} />
          </div>
        ))}
      </div>
    </section>
  );
}
