import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/CartContext";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: "Tejas Sports — Premium Cricket Gear",
  description: "Delhi's finest cricket equipment. English willow bats, leather balls, protection gear and accessories.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-pitch-DEFAULT text-amber-50 font-body antialiased">
        <CartProvider>
          <Navbar />
          <CartDrawer />
          <main>{children}</main>

          {/* Footer */}
          <footer className="mt-24 border-t border-amber-900/25" style={{ background: "#080400" }}>
            <div className="max-w-8xl mx-auto px-4 md:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
              {/* Brand */}
              <div className="col-span-2 md:col-span-1">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xl">🏏</span>
                  <span className="font-display text-xl tracking-[0.2em] text-shimmer">TEJAS SPORTS</span>
                </div>
                <p className="text-amber-800 text-xs leading-relaxed">
                  Delhi&apos;s premier destination for professional cricket equipment since 2010.
                </p>
              </div>
              {/* Links */}
              {[
                { heading: "Shop", links: ["English Willow Bats", "Leather Balls", "Batting Pads", "Helmets", "Accessories"] },
                { heading: "Help", links: ["Shipping Policy", "Returns", "Track Order", "Contact Us"] },
                { heading: "Company", links: ["About Tejas", "Tournament", "Blog", "Careers"] },
              ].map(col => (
                <div key={col.heading}>
                  <p className="section-eyebrow mb-3">{col.heading}</p>
                  <ul className="space-y-2">
                    {col.links.map(l => (
                      <li key={l}><a href="#" className="text-amber-800 text-xs hover:text-amber-500 transition-colors">{l}</a></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="amber-divider" />
            <div className="max-w-8xl mx-auto px-4 md:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
              <p className="text-amber-900 text-[10px]">© {new Date().getFullYear()} Tejas Sports Pvt. Ltd. · Delhi, India</p>
              <p className="text-amber-900 text-[10px]">Prices inclusive of GST · Razorpay integration is mock/demo only</p>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
