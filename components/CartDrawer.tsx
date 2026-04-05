"use client";
import { useCart } from "@/lib/CartContext";

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeFromCart, updateQty, total, clearCart } = useCart();

  const gst       = Math.round(total * 0.18);
  const shipping  = total >= 1999 || total === 0 ? 0 : 99;
  const grandTotal = total + gst + shipping;

  const handleRazorpay = () => {
    alert(`🎉 Mock Razorpay Checkout\n\nSubtotal:    ₹${total.toLocaleString("en-IN")}\nGST (18%): ₹${gst.toLocaleString("en-IN")}\nShipping:    ₹${shipping}\n─────────────────\nTotal:         ₹${grandTotal.toLocaleString("en-IN")}\n\nIn production, this would open the Razorpay payment gateway.\n\nThank you for shopping at Tejas Sports! 🏏`);
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[60]" onClick={() => setIsOpen(false)} />
      )}

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-[400px] z-[70] flex flex-col transition-transform duration-300 ease-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}
        style={{ background: "linear-gradient(180deg, #120D00 0%, #0A0600 100%)", borderLeft: "1px solid rgba(245,158,11,0.15)" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-amber-900/30">
          <div>
            <h2 className="font-display text-2xl tracking-[0.15em] text-amber-300">YOUR CART</h2>
            <p className="text-[10px] text-amber-800">{items.length} item{items.length !== 1 ? "s" : ""}</p>
          </div>
          <button onClick={() => setIsOpen(false)}
            className="w-8 h-8 rounded-full border border-amber-800/60 flex items-center justify-center text-amber-600 hover:border-amber-500 hover:text-amber-300 transition-all text-sm">
            ✕
          </button>
        </div>

        {/* Free shipping progress */}
        {total > 0 && total < 1999 && (
          <div className="px-5 py-3 border-b border-amber-900/20 bg-amber-900/10">
            <p className="text-[11px] text-amber-600 mb-1.5">
              Add <span className="text-amber-400 font-bold">₹{(1999 - total).toLocaleString("en-IN")}</span> more for free shipping!
            </p>
            <div className="h-1.5 bg-pitch-800 rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-amber-500 transition-all duration-500"
                style={{ width: `${Math.min((total / 1999) * 100, 100)}%` }} />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center gap-4 text-amber-800">
              <span className="text-6xl">🛒</span>
              <p className="text-sm">Your cart is empty</p>
              <button onClick={() => setIsOpen(false)}
                className="text-amber-500 text-xs font-semibold hover:text-amber-300 transition-colors underline underline-offset-2">
                Continue Shopping
              </button>
            </div>
          ) : items.map(item => (
            <div key={item.id} className="flex gap-3 rounded-xl border border-amber-900/25 p-3 hover:border-amber-900/50 transition-colors"
              style={{ background: "rgba(26,18,0,0.5)" }}>
              {/* Product thumb */}
              <div className="w-[60px] h-[60px] rounded-lg border border-amber-900/30 flex items-center justify-center flex-shrink-0 text-[28px]"
                style={{ background: `radial-gradient(circle, ${item.color}18 0%, #120D00 100%)` }}>
                {item.emoji}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-amber-100 text-[12px] font-semibold leading-tight line-clamp-2">{item.name}</p>
                <p className="text-amber-500 text-sm font-bold mt-1">₹{item.price.toLocaleString("en-IN")}</p>

                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => updateQty(item.id, -1)}
                      className="w-6 h-6 rounded-md border border-amber-800/60 text-amber-500 hover:border-amber-500 hover:text-amber-300 text-sm flex items-center justify-center transition-all leading-none">
                      −
                    </button>
                    <span className="text-amber-200 text-xs font-semibold w-5 text-center">{item.quantity}</span>
                    <button onClick={() => updateQty(item.id, 1)}
                      className="w-6 h-6 rounded-md border border-amber-800/60 text-amber-500 hover:border-amber-500 hover:text-amber-300 text-sm flex items-center justify-center transition-all leading-none">
                      +
                    </button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)}
                    className="text-[10px] text-amber-900 hover:text-red-500 transition-colors font-medium">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-amber-900/30 px-5 py-5 space-y-4">
            {/* Summary */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-amber-500/80">
                <span>Subtotal</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-amber-700 text-xs">
                <span>GST (18%)</span>
                <span>₹{gst.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-amber-700 text-xs">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="text-emerald-500">FREE</span> : `₹${shipping}`}</span>
              </div>
              <div className="flex justify-between text-amber-300 font-bold border-t border-amber-900/30 pt-2">
                <span>Grand Total</span>
                <span className="font-display text-xl tracking-wider text-amber-400">
                  ₹{grandTotal.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <button onClick={handleRazorpay}
              className="w-full btn-amber py-3.5 rounded-xl text-[12px] font-black uppercase tracking-widest flex items-center justify-center gap-2 animate-pulse-glow">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              Checkout with Razorpay
            </button>

            <button onClick={clearCart} className="w-full text-center text-[10px] text-amber-900 hover:text-amber-700 transition-colors">
              Clear Cart
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
