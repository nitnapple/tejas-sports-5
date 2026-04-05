import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Full-width hero banner */}
      <div className="relative h-[520px] md:h-[600px] lg:h-[640px] w-full flex items-center"
        style={{ background: "linear-gradient(135deg, #0A0600 0%, #1A1000 40%, #2A1800 100%)" }}>

        {/* Background pattern - diagonal lines (Nivia-style geometric) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Large diagonal accent */}
          <div className="absolute -right-20 top-0 w-[55%] h-full"
            style={{ background: "linear-gradient(145deg, transparent 0%, rgba(245,158,11,0.06) 40%, rgba(245,158,11,0.12) 100%)", clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)" }} />
          {/* Decorative grid */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#f59e0b" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
          {/* Glow orb */}
          <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)" }} />
        </div>

        {/* Giant background text (Nivia-style) */}
        <div className="absolute inset-0 flex items-center justify-end pr-8 pointer-events-none select-none overflow-hidden">
          <span className="font-display text-[22vw] tracking-tight text-amber-500/[0.04] leading-none">
            CRICKET
          </span>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-8xl mx-auto px-6 md:px-10 w-full">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 border border-amber-700/40 bg-amber-900/25 text-amber-500 text-[10px] font-bold tracking-[0.3em] uppercase px-4 py-1.5 rounded-full mb-5 animate-fade-up">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
              Delhi&apos;s Premier Cricket Store
            </div>

            <h1 className="font-display leading-none mb-5 animate-fade-up delay-1 flex items-end">
              <div>
                <span className="block text-[clamp(3rem,8vw,6rem)] tracking-[0.08em] text-amber-50">PLAY LIKE</span>
                <span className="block text-[clamp(3.5rem,10vw,7.5rem)] tracking-[0.06em] text-shimmer">A CHAMPION</span>
              </div>
              <svg className="w-16 h-28 md:w-24 md:h-40 ml-4 lg:ml-6 mb-2 md:mb-4 animate-bat-swing" viewBox="0 0 100 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Handle */}
                <rect x="40" y="10" width="20" height="60" fill="#8B4513" rx="5"/>
                <rect x="40" y="20" width="20" height="5" fill="#D2B48C" />
                <rect x="40" y="35" width="20" height="5" fill="#D2B48C" />
                <rect x="40" y="50" width="20" height="5" fill="#D2B48C" />
                {/* Blade */}
                <path d="M30 65 Q 50 60 70 65 L 75 180 Q 50 195 25 180 Z" fill="#e6c280"/>
                {/* Grip/V shape inside blade */}
                <path d="M40 65 L 50 85 L 60 65" stroke="#D2B48C" strokeWidth="2" fill="none"/>
              </svg>
            </h1>

            <p className="text-amber-400/65 text-base leading-relaxed max-w-md mb-8 animate-fade-up delay-2">
              English willow bats, match-grade leather balls &amp; professional protection gear — trusted by 12,000+ cricketers across Delhi NCR.
            </p>

            <div className="flex flex-wrap gap-3 animate-fade-up delay-3">
              <Link href="#shop"
                className="btn-amber inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-black tracking-wider uppercase">
                Shop Now
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link href="#categories"
                className="btn-outline-amber inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold tracking-wider uppercase">
                Browse Categories
              </Link>
            </div>
          </div>
        </div>

        {/* Hero product showcase – floating emoji cards (right side) */}
        <div className="absolute right-8 lg:right-16 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-3 animate-fade-up delay-4">
          {[
            { emoji: "🏏", label: "English Willow", sub: "From ₹2,999" },
            { emoji: "🔴", label: "Leather Balls",  sub: "From ₹799"   },
            { emoji: "🧤", label: "Pro Gloves",     sub: "From ₹1,299" },
          ].map((item) => (
            <div key={item.label}
              className="flex items-center gap-3 bg-pitch-800/80 backdrop-blur-sm border border-amber-900/35 rounded-xl px-4 py-3 hover:border-amber-600/50 transition-all cursor-pointer group">
              <span className="text-2xl group-hover:scale-110 transition-transform">{item.emoji}</span>
              <div>
                <p className="text-amber-200 text-xs font-semibold">{item.label}</p>
                <p className="text-amber-600 text-[10px]">{item.sub}</p>
              </div>
              <svg className="w-3.5 h-3.5 text-amber-700 ml-4 group-hover:text-amber-500 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          ))}
        </div>

      </div>

      {/* Stat strip — sits flush below the hero, no overlap */}
      <div className="border-t border-amber-900/25 bg-pitch-DEFAULT/80 backdrop-blur-sm">
        <div className="max-w-8xl mx-auto px-6 md:px-10 py-3 flex justify-between gap-4 overflow-x-auto scrollbar-hide">
          {[
            { n: "500+",  l: "Products" },
            { n: "12K+",  l: "Cricketers" },
            { n: "4.9★",  l: "Avg Rating" },
            { n: "2-Day", l: "Delivery" },
            { n: "100%",  l: "Genuine" },
          ].map(s => (
            <div key={s.l} className="flex-shrink-0 text-center px-2">
              <p className="font-display text-xl tracking-wider text-amber-400">{s.n}</p>
              <p className="text-[9px] text-amber-800 uppercase tracking-widest">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
