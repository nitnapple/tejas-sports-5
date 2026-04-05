"use client";
import { useState } from "react";
import Link from "next/link";

const REGISTRATION_FEE = 999;
const GST_RATE = 0.18;

const DELHI_LOCATIONS = [
  "Yamuna Sports Complex, Delhi Gate",
  "Sonnet Cricket Ground, Lodhi Road",
  "Ferozeshah Kotla (Arun Jaitley Stadium) Nets",
  "Siri Fort Sports Complex, Hauz Khas",
];

interface FormData {
  fullName: string;
  age: string;
  photo: File | null;
  aadhar: string;
  location: string;
  category: string;
}
type FormErrors = Partial<Record<keyof FormData, string>>;

export default function EventRegistrationPage() {
  const [form, setForm] = useState<FormData>({
    fullName: "", age: "", photo: null, aadhar: "", location: "", category: "",
  });
  const [errors, setErrors]     = useState<FormErrors>({});
  const [preview, setPreview]   = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const gst   = Math.round(REGISTRATION_FEE * GST_RATE);
  const total = REGISTRATION_FEE + gst;

  const set = (field: keyof FormData, value: string | File | null) => {
    setForm(p => ({ ...p, [field]: value }));
    setErrors(p => ({ ...p, [field]: undefined }));
  };

  const validate = (): FormErrors => {
    const e: FormErrors = {};
    if (!form.fullName.trim())                       e.fullName = "Full name is required.";
    if (!form.age || +form.age < 14 || +form.age > 35) e.age  = "Age must be between 14 and 35.";
    if (!form.photo)                                  e.photo   = "Please upload your photo.";
    if (!form.aadhar.match(/^\d{12}$/))              e.aadhar  = "Enter a valid 12-digit Aadhar number.";
    if (!form.location)                               e.location= "Please select a trial location.";
    if (!form.category)                               e.category= "Please select a category.";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitted(true);
  };

  /* ── Success screen ── */
  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 rounded-full bg-amber-500/10 border-2 border-amber-500/40 flex items-center justify-center text-5xl mx-auto mb-6 animate-pulse-glow">
            🏆
          </div>
          <h1 className="font-display text-5xl tracking-widest text-amber-400 mb-2">REGISTERED!</h1>
          <p className="text-amber-300 mb-1 text-sm">
            Welcome to Tejas Cup 2025, <strong>{form.fullName}</strong>!
          </p>
          <p className="text-amber-700 text-xs mb-6 leading-relaxed">
            Confirmed at <span className="text-amber-500">{form.location}</span>.<br />
            A confirmation will be sent to your contact shortly.
          </p>

          <div className="rounded-2xl border border-amber-900/35 mb-6 overflow-hidden text-sm"
            style={{ background: "#120D00" }}>
            <div className="px-5 py-3 border-b border-amber-900/25 text-left">
              <p className="section-eyebrow">Payment Summary</p>
            </div>
            <div className="px-5 py-4 space-y-2 text-left">
              <div className="flex justify-between text-amber-500/80"><span>Registration Fee</span><span>₹{REGISTRATION_FEE}</span></div>
              <div className="flex justify-between text-amber-700 text-xs"><span>GST (18%)</span><span>₹{gst}</span></div>
              <div className="flex justify-between text-amber-300 font-bold border-t border-amber-900/25 pt-2">
                <span>Amount Paid (Mock)</span>
                <span className="font-display text-xl tracking-wider text-amber-400">₹{total}</span>
              </div>
            </div>
          </div>

          <Link href="/" className="btn-amber inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-sm font-black tracking-wider uppercase">
            ← Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  /* ── Form ── */
  const field = (label: string, required: boolean, hint?: string, children?: React.ReactNode) => (
    <div>
      <label className="block text-[11px] font-bold uppercase tracking-widest text-amber-600 mb-1.5">
        {label} {required && <span className="text-amber-500">*</span>}
      </label>
      {children}
      {hint && <p className="text-[10px] text-amber-800/70 mt-1 flex items-center gap-1">{hint}</p>}
    </div>
  );

  const inputCls = (err?: string) =>
    `w-full px-4 py-2.5 rounded-xl input-field text-sm ${err ? "border-red-700/60 focus:border-red-500" : ""}`;

  return (
    <div className="min-h-screen pb-20">
      {/* Page hero strip */}
      <div className="relative overflow-hidden border-b border-amber-900/25"
        style={{ background: "linear-gradient(135deg, #0A0600 0%, #1a1000 60%, #0A0600 100%)" }}>
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -right-10 top-0 w-1/2 h-full"
            style={{ clipPath: "polygon(20% 0, 100% 0, 100% 100%, 0% 100%)", background: "linear-gradient(135deg, transparent, rgba(245,158,11,0.06))" }} />
          <svg className="absolute inset-0 w-full h-full opacity-[0.02]" xmlns="http://www.w3.org/2000/svg">
            <defs><pattern id="dots2" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#f59e0b"/></pattern></defs>
            <rect width="100%" height="100%" fill="url(#dots2)"/>
          </svg>
        </div>

        <div className="relative z-10 max-w-8xl mx-auto px-4 md:px-8 py-12 md:py-16">
          <div className="inline-flex items-center gap-2 border border-amber-700/40 bg-amber-900/25 text-amber-500 text-[10px] font-black tracking-[0.3em] uppercase px-3.5 py-1.5 rounded-full mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
            Registrations Open — Limited Slots
          </div>
          <h1 className="font-display leading-none mb-3">
            <span className="block text-[clamp(2.5rem,6vw,4.5rem)] tracking-widest text-amber-50">TEJAS CUP</span>
            <span className="block text-[clamp(2.5rem,6vw,4.5rem)] tracking-widest text-shimmer">2025</span>
          </h1>
          <p className="text-amber-500/60 text-sm max-w-md leading-relaxed">
            Delhi&apos;s biggest inter-district cricket tournament. Fill in your details to secure your trial spot.
          </p>

          {/* Quick facts */}
          <div className="flex flex-wrap gap-2.5 mt-5">
            {[["📅","15 Aug – 30 Sep 2025"],["📍","4 Delhi Venues"],["🏆","₹2.5L Prize Pool"],["👤","Ages 14–35"]].map(([icon,text]) => (
              <span key={text} className="flex items-center gap-1.5 text-[11px] text-amber-600 border border-amber-900/40 bg-amber-900/15 rounded-full px-3 py-1">
                <span>{icon}</span>{text}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Form + Summary two-column layout ── */}
      <div className="max-w-5xl mx-auto px-4 md:px-8 mt-10 grid md:grid-cols-[1fr_320px] gap-6 items-start">

        {/* Left: form card */}
        <div className="rounded-2xl border border-amber-900/30 overflow-hidden" style={{ background: "#120D00" }}>
          <div className="px-6 py-4 border-b border-amber-900/25 flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl tracking-widest text-amber-300">PLAYER DETAILS</h2>
              <p className="text-[10px] text-amber-800 mt-0.5">Fields marked * are mandatory</p>
            </div>
            <span className="text-2xl">🏏</span>
          </div>

          <div className="px-6 py-6 space-y-5">
            {/* Full Name */}
            {field("Full Name", true, undefined,
              <><input type="text" placeholder="e.g. Virat Kohli" value={form.fullName}
                onChange={e => set("fullName", e.target.value)} className={inputCls(errors.fullName)} />
                {errors.fullName && <p className="text-red-500 text-[10px] mt-1">{errors.fullName}</p>}</>
            )}

            {/* Age + Category row */}
            <div className="grid grid-cols-2 gap-4">
              {field("Age", true, undefined,
                <><input type="number" min={14} max={35} placeholder="14–35" value={form.age}
                  onChange={e => set("age", e.target.value)} className={inputCls(errors.age)} />
                  {errors.age && <p className="text-red-500 text-[10px] mt-1">{errors.age}</p>}</>
              )}
              {field("Category", true, undefined,
                <><div className="relative">
                  <select value={form.category} onChange={e => set("category", e.target.value)}
                    className={`${inputCls(errors.category)} appearance-none pr-8`} style={{ background: "#0A0600" }}>
                    <option value="" disabled>Select…</option>
                    <option value="U-19">Under-19</option>
                    <option value="Open">Open (20–35)</option>
                  </select>
                  <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-amber-700 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7"/></svg>
                </div>
                {errors.category && <p className="text-red-500 text-[10px] mt-1">{errors.category}</p>}</>
              )}
            </div>

            {/* Photo Upload */}
            {field("Passport-size Photo", true, undefined,
              <><label className={`flex items-center gap-4 px-4 py-4 rounded-xl cursor-pointer border-2 border-dashed transition-all ${errors.photo ? "border-red-700/50" : "border-amber-900/40 hover:border-amber-700/60"}`}
                style={{ background: "#0A0600" }}>
                <input type="file" accept="image/*" className="hidden"
                  onChange={e => {
                    const f = e.target.files?.[0] ?? null;
                    set("photo", f);
                    if (f) { const r = new FileReader(); r.onload = () => setPreview(r.result as string); r.readAsDataURL(f); }
                    else setPreview(null);
                  }} />
                {preview
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={preview} alt="preview" className="w-14 h-14 rounded-lg object-cover border border-amber-700/40" />
                  : <div className="w-14 h-14 rounded-lg bg-amber-900/20 border border-amber-900/30 flex items-center justify-center text-2xl text-amber-800">📷</div>
                }
                <div>
                  <p className="text-amber-400 text-xs font-semibold">
                    {preview ? "Photo selected — click to change" : "Click to upload photo"}
                  </p>
                  <p className="text-amber-800 text-[10px] mt-0.5">JPG or PNG · Max 2MB</p>
                </div>
              </label>
              {errors.photo && <p className="text-red-500 text-[10px] mt-1">{errors.photo}</p>}</>
            )}

            {/* Aadhar */}
            {field("Aadhar Card Number", true, "🔒 Your data is encrypted and never shared.",
              <><input type="text" inputMode="numeric" placeholder="12-digit number" maxLength={12}
                value={form.aadhar}
                onChange={e => set("aadhar", e.target.value.replace(/\D/g,"").slice(0,12))}
                className={`${inputCls(errors.aadhar)} tracking-[0.2em]`} />
                {errors.aadhar && <p className="text-red-500 text-[10px] mt-1">{errors.aadhar}</p>}</>
            )}

            {/* Trial Location */}
            {field("Trial Location", true, undefined,
              <><div className="relative">
                <select value={form.location} onChange={e => set("location", e.target.value)}
                  className={`${inputCls(errors.location)} appearance-none pr-8`} style={{ background: "#0A0600" }}>
                  <option value="" disabled>Select your preferred venue…</option>
                  {DELHI_LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
                <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-amber-700 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7"/></svg>
              </div>
              {errors.location && <p className="text-red-500 text-[10px] mt-1">{errors.location}</p>}</>
            )}
          </div>
        </div>

        {/* Right: summary + pay (sticky) */}
        <div className="md:sticky md:top-[80px] space-y-4">
          {/* Fee breakdown card */}
          <div className="rounded-2xl border border-amber-900/30 overflow-hidden" style={{ background: "#120D00" }}>
            <div className="px-5 py-3.5 border-b border-amber-900/25">
              <h3 className="font-display text-xl tracking-widest text-amber-300">FEE SUMMARY</h3>
            </div>
            <div className="px-5 py-4 space-y-2.5 text-sm">
              <div className="flex justify-between text-amber-500/80">
                <span>Registration Fee</span>
                <span>₹{REGISTRATION_FEE.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-amber-700 text-xs">
                <span>SGST @ 9%</span>
                <span>₹{Math.round(REGISTRATION_FEE * 0.09).toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-amber-700 text-xs">
                <span>CGST @ 9%</span>
                <span>₹{Math.round(REGISTRATION_FEE * 0.09).toLocaleString("en-IN")}</span>
              </div>
              <div className="amber-divider my-2" />
              <div className="flex justify-between text-amber-300 font-bold">
                <span>Total Payable</span>
                <span className="font-display text-2xl tracking-wider text-amber-400">₹{total.toLocaleString("en-IN")}</span>
              </div>
              <p className="text-[9.5px] text-amber-900 leading-relaxed pt-1">
                * GST invoice will be emailed to you. Non-refundable after 48 hours of registration.
              </p>
            </div>

            <div className="px-5 pb-5">
              <button onClick={handleSubmit}
                className="w-full btn-amber py-4 rounded-xl text-[12px] font-black uppercase tracking-widest flex items-center justify-center gap-2 animate-pulse-glow">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                Pay ₹{total.toLocaleString("en-IN")} with Razorpay
              </button>
              <p className="text-center text-[9.5px] text-amber-900 mt-2">Secured · UPI · Net Banking · All Cards</p>
            </div>
          </div>

          {/* Tournament info card */}
          <div className="rounded-2xl border border-amber-900/25 px-5 py-4 text-xs space-y-2.5" style={{ background: "#120D00" }}>
            <p className="section-eyebrow">Tournament Info</p>
            {[
              ["📅", "Dates",   "15 Aug – 30 Sep 2025"             ],
              ["📍", "Venues",  "4 locations across Delhi NCR"       ],
              ["👤", "Ages",    "U-19 (14–19) · Open (20–35)"        ],
              ["🏆", "Prizes",  "₹2,50,000 across categories"        ],
              ["🕐", "Trials",  "Morning & evening slots available"   ],
            ].map(([icon, label, value]) => (
              <div key={label} className="flex items-start gap-2">
                <span className="mt-0.5">{icon}</span>
                <div>
                  <span className="text-amber-700">{label}: </span>
                  <span className="text-amber-500">{value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="text-center mt-8">
        <Link href="/" className="text-xs text-amber-800 hover:text-amber-600 transition-colors underline underline-offset-2">
          ← Back to Shop
        </Link>
      </div>
    </div>
  );
}
