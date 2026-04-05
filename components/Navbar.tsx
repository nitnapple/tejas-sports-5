"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import { useCart } from "@/lib/CartContext";

const cricketCategories = [
  { label: "Bats",        emoji: "🏏", bg: "from-amber-950 to-yellow-950/80"  },
  { label: "Balls",       emoji: "🔴", bg: "from-red-950  to-amber-950"       },
  { label: "Pads",        emoji: "🦵", bg: "from-amber-900/80 to-pitch-700"   },
  { label: "Gloves",      emoji: "🧤", bg: "from-orange-950 to-amber-950"     },
  { label: "Helmets",     emoji: "⛑️",  bg: "from-blue-950  to-pitch-700"     },
  { label: "Protection",  emoji: "🛡️", bg: "from-pitch-700 to-amber-950/80"  },
  { label: "Accessories", emoji: "🖐️", bg: "from-emerald-950 to-pitch-700"   },
  { label: "Training",    emoji: "🎯", bg: "from-violet-950 to-pitch-700"     },
];

export default function Navbar() {
  const { count, setIsOpen } = useCart();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMega  = () => { timerRef.current && clearTimeout(timerRef.current); setMegaOpen(true);  };
  const closeMega = () => { timerRef.current = setTimeout(() => setMegaOpen(false), 160); };

  return (
    <>
      {/* Offer ticker */}
      <div className="bg-amber-500 text-pitch-DEFAULT text-[11px] font-bold h-8 overflow-hidden flex items-center select-none">
        <div className="animate-ticker whitespace-nowrap flex">
          {Array(8).fill(0).map((_, i) => (
            <span key={i} className="inline-flex items-center gap-10 px-6">
              <span>🚀 FREE SHIPPING ON ORDERS ABOVE ₹1999</span>
              <span>⚡ SUMMER SALE — UP TO 30% OFF</span>
              <span>🏆 TEJAS CUP 2025 — REGISTRATIONS OPEN</span>
              <span>✅ 100% GENUINE EQUIPMENT GUARANTEED</span>
            </span>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-pitch-DEFAULT/96 backdrop-blur-md border-b border-amber-900/25">
        <div className="max-w-8xl mx-auto px-4 md:px-8 h-[60px] flex items-center gap-4">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-2.5 mr-3">
            <span className="text-[22px] leading-none">🏏</span>
            <div className="leading-none">
              <p className="font-display text-[18px] tracking-[0.22em] text-shimmer">TEJAS SPORTS</p>
              <p className="text-[7.5px] tracking-[0.32em] text-amber-700 uppercase mt-0.5">Premium Cricket Gear</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5 flex-1">
            {/* Mega-menu trigger */}
            <div className="relative" onMouseEnter={openMega} onMouseLeave={closeMega}>
              <button className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors ${megaOpen ? "text-amber-400 bg-amber-900/20" : "text-amber-200/75 hover:text-amber-300 hover:bg-amber-900/10"}`}>
                Shop by Category
                <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${megaOpen ? "rotate-180 text-amber-400" : "text-amber-600"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {megaOpen && (
                <div className="mega-menu absolute top-full left-0 w-[580px] rounded-b-2xl p-5 z-50" onMouseEnter={openMega} onMouseLeave={closeMega}>
                  <p className="section-eyebrow mb-3 pl-1">Cricket Equipment Categories</p>
                  <div className="grid grid-cols-4 gap-2.5">
                    {cricketCategories.map((cat) => (
                      <Link key={cat.label} href="#shop" onClick={() => setMegaOpen(false)}
                        className={`group flex flex-col items-center justify-center gap-2 rounded-xl bg-gradient-to-br ${cat.bg} border border-amber-900/30 py-4 hover:border-amber-500/50 transition-all duration-200 hover:scale-[1.04]`}>
                        <span className="text-[26px] group-hover:scale-110 transition-transform">{cat.emoji}</span>
                        <span className="text-[11px] font-semibold text-amber-300/75 group-hover:text-amber-400 transition-colors">{cat.label}</span>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-4 pt-3 border-t border-amber-900/30 flex justify-between items-center">
                    <span className="text-[11px] text-amber-800">12 products · 6 categories</span>
                    <Link href="#shop" onClick={() => setMegaOpen(false)} className="text-[11px] font-bold text-amber-500 hover:text-amber-300 flex items-center gap-1 transition-colors">View All Products →</Link>
                  </div>
                </div>
              )}
            </div>

            {[{ label: "New Arrivals", href: "#shop" }, { label: "Tournament", href: "/event-registration" }, { label: "About", href: "#" }].map(l => (
              <Link key={l.label} href={l.href} className="px-4 py-2 rounded-lg text-[13px] font-semibold text-amber-200/75 hover:text-amber-300 hover:bg-amber-900/10 transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Right controls */}
          <div className="ml-auto flex items-center gap-2">
            {/* Search */}
            <div className="hidden md:flex items-center gap-2 bg-pitch-800 border border-amber-900/25 rounded-full px-3 py-1.5 w-44 lg:w-52 focus-within:border-amber-700/50 transition-colors">
              <svg className="w-3.5 h-3.5 text-amber-700 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M16.65 16.65A7.5 7.5 0 1116.65 2a7.5 7.5 0 010 14.65z" />
              </svg>
              <input type="text" placeholder="Search gear…" className="bg-transparent text-xs text-amber-200 placeholder:text-amber-800/70 outline-none w-full" />
            </div>

            <Link href="/event-registration"
              className="hidden sm:inline-flex items-center gap-1.5 btn-amber text-[10.5px] font-black tracking-widest uppercase px-4 py-[7px] rounded-full animate-pulse-glow">
              🏆 Register
            </Link>

            <button onClick={() => setIsOpen(true)} aria-label="Cart"
              className="relative w-10 h-10 rounded-full border border-amber-900/35 hover:border-amber-600/50 hover:bg-amber-900/15 flex items-center justify-center transition-all">
              <svg className="w-[18px] h-[18px] text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
              {count > 0 && (
                <span className="absolute -top-1 -right-1 w-[17px] h-[17px] rounded-full bg-amber-500 text-pitch-DEFAULT text-[9px] font-black flex items-center justify-center">
                  {count > 9 ? "9+" : count}
                </span>
              )}
            </button>

            <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu" className="lg:hidden flex flex-col justify-center items-end gap-[5px] w-9 h-9">
              <span className={`block h-[2px] bg-amber-400 rounded transition-all duration-300 ${mobileOpen ? "w-6 rotate-45 translate-y-[7px]" : "w-6"}`} />
              <span className={`block h-[2px] bg-amber-400 rounded transition-all duration-300 ${mobileOpen ? "w-0 opacity-0" : "w-4"}`} />
              <span className={`block h-[2px] bg-amber-400 rounded transition-all duration-300 ${mobileOpen ? "w-6 -rotate-45 -translate-y-[7px]" : "w-6"}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-amber-900/25 bg-pitch-800 px-4 py-4 space-y-1">
            {[
              { label: "Shop All",    href: "#shop"                 },
              { label: "Categories",  href: "#categories"           },
              { label: "Tournament",  href: "/event-registration"   },
              { label: "About",       href: "#"                     },
            ].map(l => (
              <Link key={l.label} href={l.href} onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-amber-200/80 hover:bg-amber-900/20 hover:text-amber-300 transition-colors">
                {l.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link href="/event-registration" onClick={() => setMobileOpen(false)}
                className="block text-center btn-amber text-xs font-black tracking-widest uppercase px-4 py-3 rounded-xl">
                🏆 Register for Tejas Cup 2025
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
