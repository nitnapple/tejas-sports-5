"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const cats = [
  {
    label: "Batting",
    sub: "Bats · Pads · Gloves",
    emoji: "🏏",
    image: "/images/categories/batting.jpg",
    featured: true,
    accent: "#F59E0B",
    bg: "linear-gradient(135deg, #1c1000 0%, #2e1a00 50%, #3b2200 100%)",
    border: "rgba(245,158,11,0.3)",
  },
  {
    label: "Bowling",
    sub: "Leather Balls · Rubber Balls",
    emoji: "🔴",
    image: "/images/categories/bowling.jpg",
    accent: "#DC2626",
    bg: "linear-gradient(135deg, #1a0000 0%, #2e0a00 100%)",
    border: "rgba(220,38,38,0.25)",
  },
  {
    label: "Protection",
    sub: "Helmets · Guards · Pads",
    emoji: "🛡️",
    image: "/images/categories/protection.jpg",
    accent: "#3B82F6",
    bg: "linear-gradient(135deg, #000d1a 0%, #001a2e 100%)",
    border: "rgba(59,130,246,0.2)",
  },
  {
    label: "Wicket Keeping",
    sub: "Gloves · Pads",
    emoji: "🥊",
    image: "/images/categories/wicket-keeping.jpg",
    accent: "#8B5CF6",
    bg: "linear-gradient(135deg, #0d0014 0%, #1a0028 100%)",
    border: "rgba(139,92,246,0.2)",
  },
  {
    label: "Accessories",
    sub: "Grippers · Guards · Tape",
    emoji: "🖐️",
    image: "/images/categories/accessories.jpg",
    accent: "#10B981",
    bg: "linear-gradient(135deg, #001a0d 0%, #002e18 100%)",
    border: "rgba(16,185,129,0.2)",
  },
  {
    label: "Training",
    sub: "Batting Tees · Cones · Nets",
    emoji: "🎯",
    image: "/images/categories/training.jpg",
    accent: "#F97316",
    bg: "linear-gradient(135deg, #1a0800 0%, #2e1000 100%)",
    border: "rgba(249,115,22,0.2)",
  },
];

function CategoryTile({ cat, featured }: { cat: typeof cats[0]; featured?: boolean }) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      href="#shop"
      className={`cat-card group relative rounded-2xl overflow-hidden border ${featured ? "md:col-span-2 md:row-span-1" : ""}`}
      style={{ background: cat.bg, borderColor: cat.border, minHeight: featured ? 160 : 130 }}
    >
      {/* Category image or emoji */}
      {!imgError ? (
        <div className="absolute inset-0">
          <Image
            src={cat.image}
            alt={cat.label}
            fill
            sizes="(max-width: 768px) 50vw, 300px"
            className="object-cover opacity-40 group-hover:opacity-55 group-hover:scale-105 transition-all duration-500"
            onError={() => setImgError(true)}
          />
          {/* Dark gradient overlay so text stays legible */}
          <div
            className="absolute inset-0"
            style={{ background: `linear-gradient(to top, ${cat.bg.split("linear-gradient(135deg, ")[1].split(" 0%")[0]}ee 0%, transparent 70%)` }}
          />
        </div>
      ) : null}

      {/* Inner glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
        style={{ background: `radial-gradient(ellipse at 50% 50%, ${cat.accent}18 0%, transparent 70%)` }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center h-full py-6 px-3 gap-2 text-center">
        {/* Show emoji only when image is missing */}
        {imgError && (
          <span className="text-3xl md:text-4xl group-hover:scale-110 transition-transform duration-300 leading-none">
            {cat.emoji}
          </span>
        )}
        <p className="font-display text-lg tracking-wider cat-label text-amber-200/90 leading-tight">
          {cat.label.toUpperCase()}
        </p>
        <p className="text-[10px] text-amber-700/80 leading-tight">{cat.sub}</p>
      </div>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, transparent, ${cat.accent}, transparent)` }}
      />
    </Link>
  );
}

export default function ShopByCategory() {
  return (
    <section id="categories" className="max-w-8xl mx-auto px-4 md:px-8">
      {/* Header */}
      <div className="flex items-end justify-between mb-6">
        <div>
          <p className="section-eyebrow mb-1">— Browse</p>
          <h2 className="section-title text-4xl md:text-5xl">SHOP BY <span className="text-shimmer">CATEGORY</span></h2>
        </div>
        <Link href="#shop" className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:text-amber-400 uppercase tracking-widest transition-colors">
          View All <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/></svg>
        </Link>
      </div>

      {/* Category grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {cats.map((cat, i) => (
          <CategoryTile key={cat.label} cat={cat} featured={i === 0} />
        ))}
      </div>
    </section>
  );
}
