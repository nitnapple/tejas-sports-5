"use client";
import { useState } from "react";
import Image from "next/image";
import { Product } from "@/lib/mockData";
import { useCart } from "@/lib/CartContext";

interface Props { product: Product; delay?: number; }

export default function ProductCard({ product, delay = 0 }: Props) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [wish, setWish] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div
      className="product-card group relative rounded-2xl overflow-hidden flex flex-col animate-fade-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* ── Product image area (Nivia-style: large visual zone) ── */}
      <div
        className="relative aspect-square overflow-hidden"
        style={{ background: `radial-gradient(ellipse at 60% 40%, ${product.color}22 0%, #120D00 80%)` }}
      >
        {/* Badges row */}
        <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1.5">
          {product.badge && (
            <span className="badge bg-amber-500 text-pitch-DEFAULT">{product.badge}</span>
          )}
          {discount && (
            <span className="badge bg-red-600 text-white">{discount}% OFF</span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          onClick={() => setWish(!wish)}
          className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-pitch-DEFAULT/70 backdrop-blur-sm border border-amber-900/40 flex items-center justify-center hover:border-amber-600/60 transition-all opacity-0 group-hover:opacity-100"
          aria-label="Wishlist"
        >
          <svg className={`w-4 h-4 transition-colors ${wish ? "fill-amber-500 text-amber-500" : "fill-none text-amber-600"}`} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        {/* Product visual — real image, falls back to emoji if missing */}
        <div className="absolute inset-0 flex items-center justify-center">
          {!imgError ? (
            <div className="relative w-full h-full group-hover:scale-105 transition-transform duration-500">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 200px, 300px"
                className="object-contain p-4"
                onError={() => setImgError(true)}
                style={{ filter: `drop-shadow(0 0 16px ${product.color}55)` }}
              />
            </div>
          ) : (
            <span
              className="text-[5.5rem] select-none group-hover:scale-110 transition-transform duration-500"
              style={{ filter: `drop-shadow(0 0 24px ${product.color}66)` }}
            >
              {product.emoji}
            </span>
          )}
        </div>

        {/* Bottom gradient overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-16"
          style={{ background: "linear-gradient(to top, #120D00, transparent)" }} />
      </div>

      {/* ── Product info area ── */}
      <div className="flex flex-col flex-1 p-3.5 gap-2">
        {/* Category tag */}
        <span className="text-[9px] font-bold uppercase tracking-widest text-amber-700">{product.category}</span>

        {/* Name */}
        <h3 className="text-amber-100 text-sm font-semibold leading-snug line-clamp-2 group-hover:text-amber-300 transition-colors min-h-[2.5rem]">
          {product.name}
        </h3>

        {/* Stars + reviews */}
        <div className="flex items-center gap-1.5">
          <div className="flex">
            {[1,2,3,4,5].map(s => (
              <svg key={s} className={`w-[11px] h-[11px] ${s <= Math.round(product.rating) ? "text-amber-400" : "text-amber-900"}`} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-amber-500 text-[10px] font-semibold">{product.rating}</span>
          <span className="text-amber-800 text-[10px]">({product.reviews})</span>
        </div>

        {/* Price row */}
        <div className="flex items-center gap-2 mt-auto pt-1">
          <span className="font-display text-[22px] tracking-wide text-amber-400 leading-none">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-amber-800 line-through leading-none">
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        {/* Add to cart button */}
        <button
          onClick={handleAdd}
          className={`mt-1.5 w-full py-2.5 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all duration-300 ${
            added
              ? "bg-emerald-800/50 border border-emerald-600/50 text-emerald-300"
              : "btn-amber"
          }`}
        >
          {added ? "✓ Added to Cart" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
