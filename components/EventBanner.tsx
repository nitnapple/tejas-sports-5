import Link from "next/link";

export default function EventBanner() {
  return (
    <section className="max-w-8xl mx-auto px-4 md:px-8">
      <div className="relative overflow-hidden rounded-2xl border border-amber-600/25"
        style={{ background: "linear-gradient(135deg, #1a0e00 0%, #0f0800 50%, #1a1400 100%)" }}>

        {/* Geometric decoration - Nivia inspired diagonal block */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute right-0 top-0 w-1/2 h-full"
            style={{ background: "linear-gradient(135deg, transparent 0%, rgba(245,158,11,0.05) 100%)", clipPath: "polygon(20% 0, 100% 0, 100% 100%, 0% 100%)" }} />
          <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)" }} />
          {/* Grid texture */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.025]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="#f59e0b" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>

        <div className="relative z-10 grid md:grid-cols-[1fr_auto] gap-6 items-center px-6 md:px-10 py-8 md:py-10">
          <div>
            {/* Live badge */}
            <div className="inline-flex items-center gap-2 bg-amber-500/15 border border-amber-500/35 text-amber-400 text-[10px] font-black tracking-[0.3em] uppercase px-3.5 py-1.5 rounded-full mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
              </span>
              Registrations Live Now
            </div>

            <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] tracking-widest text-amber-50 leading-none mb-3">
              TEJAS CUP 2025
            </h2>

            <p className="text-amber-400/65 text-sm max-w-lg leading-relaxed mb-5">
              Delhi&apos;s biggest inter-district cricket tournament. Open &amp; U-19 categories.{" "}
              <span className="text-amber-400 font-semibold">Prize pool of ₹2,50,000</span> across 4 venues.
            </p>

            {/* Fact pills */}
            <div className="flex flex-wrap gap-2.5">
              {[
                { icon: "📅", text: "15 Aug – 30 Sep 2025" },
                { icon: "📍", text: "4 Delhi Venues"        },
                { icon: "👤", text: "Ages 14–35"            },
                { icon: "🏆", text: "₹2.5L Prize Pool"      },
              ].map(f => (
                <span key={f.text}
                  className="flex items-center gap-1.5 text-[11px] text-amber-600 border border-amber-900/50 bg-amber-900/15 rounded-full px-3 py-1">
                  <span>{f.icon}</span>{f.text}
                </span>
              ))}
            </div>
          </div>

          {/* CTA block */}
          <div className="flex flex-col items-start md:items-end gap-3 flex-shrink-0">
            <div className="text-right hidden md:block">
              <p className="font-display text-3xl text-amber-400 tracking-wider">₹1,179</p>
              <p className="text-[10px] text-amber-700">Registration fee incl. GST</p>
            </div>
            <Link href="/event-registration"
              className="group btn-amber inline-flex items-center gap-2.5 px-8 py-4 rounded-xl text-sm font-black tracking-wider uppercase animate-pulse-glow whitespace-nowrap">
              Register Your Team
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <p className="text-[10px] text-amber-800 md:text-right">Limited slots · Non-refundable after 48 hrs</p>
          </div>
        </div>
      </div>
    </section>
  );
}
