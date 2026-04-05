const features = [
  { icon: "🚀", title: "Fast Delivery",    sub: "Pan-India in 2–5 days"       },
  { icon: "✅", title: "100% Genuine",     sub: "Certified equipment only"     },
  { icon: "🔄", title: "Easy Returns",     sub: "Hassle-free 15-day policy"    },
  { icon: "🔒", title: "Secure Payments",  sub: "Razorpay · UPI · Cards"       },
  { icon: "💬", title: "Expert Support",   sub: "Mon–Sat, 10am–7pm"            },
];

export default function TrustBar() {
  return (
    <section className="max-w-8xl mx-auto px-4 md:px-8">
      <div className="border border-amber-900/25 rounded-2xl overflow-hidden"
        style={{ background: "linear-gradient(90deg, #120D00 0%, #1a1200 50%, #120D00 100%)" }}>
        <div className="grid grid-cols-2 md:grid-cols-5 divide-x divide-y md:divide-y-0 divide-amber-900/20">
          {features.map((f) => (
            <div key={f.title} className="flex items-center gap-3 px-5 py-4 hover:bg-amber-900/10 transition-colors group">
              <span className="text-xl flex-shrink-0 group-hover:scale-110 transition-transform">{f.icon}</span>
              <div>
                <p className="text-amber-200 text-xs font-semibold">{f.title}</p>
                <p className="text-amber-800 text-[10px] mt-0.5">{f.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
