import { useState } from "react";
import { FOOTER_LINKS, SOCIAL_LINKS, CONTACT_INFO } from "../data/data";
import { Camera, Pin, Briefcase, ExternalLink, ArrowRight } from "lucide-react";

/** Map platform names to Lucide icons (brand icons not in this Lucide version). */
const ICON_MAP = { Instagram: Camera, Pin, Linkedin: Briefcase, ExternalLink };

/**
 * Footer — newsletter signup, quick links, social, contact info.
 */
export default function Footer() {
  const [email, setEmail] = useState("");
  const [signed, setSigned] = useState(false);
  const [err, setErr] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();
    if (!/\S+@\S+\.\S+/.test(email)) { setErr("Please enter a valid email"); return; }
    setErr("");
    setSigned(true);
  };

  const year = new Date().getFullYear();

  return (
    <footer className="bg-stone-950 border-t border-stone-800">

      {/* ── Full-width CTA Strip ── */}
      <div className="bg-gold-400 py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-3xl sm:text-4xl text-stone-950 leading-tight">
              Ready to Transform Your Space?
            </h3>
            <p className="text-stone-800 text-sm mt-2">
              Book a free 30-minute consultation with our lead designers.
            </p>
          </div>
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="flex-shrink-0 flex items-center gap-2 bg-stone-950 text-cream-100 px-8 py-4
              text-xs tracking-[0.2em] uppercase font-semibold hover:bg-stone-900 transition-all duration-300 group"
          >
            Book Consultation
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </div>

      {/* ── Main Footer Grid ── */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Brand column */}
        <div className="lg:col-span-1">
          <div className="mb-6">
            <span className="font-serif text-2xl tracking-widest text-cream-100">AURA</span>
            <span className="block text-[9px] tracking-[0.4em] text-gold-400 uppercase font-light">Living</span>
          </div>
          <p className="text-stone-500 text-sm leading-relaxed mb-8">
            Transforming spaces into living art. Premium interior design for discerning clients across India and beyond.
          </p>

          {/* Newsletter */}
          <p className="text-xs tracking-[0.2em] uppercase text-stone-400 mb-3">Newsletter</p>
          {signed ? (
            <p className="text-gold-400 text-xs tracking-wide">Thank you for subscribing ✦</p>
          ) : (
            <form onSubmit={handleSignup} className="flex">
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErr(""); }}
                className="flex-1 bg-stone-900 border border-stone-700 border-r-0 text-stone-300 text-xs px-4 py-3
                  focus:outline-none focus:border-gold-400 transition-colors duration-300"
              />
              <button
                type="submit"
                className="bg-gold-400 text-stone-950 px-4 hover:bg-gold-300 transition-colors duration-300"
              >
                <ArrowRight size={16} />
              </button>
            </form>
          )}
          {err && <p className="text-red-400 text-xs mt-1">{err}</p>}
        </div>

        {/* Link columns */}
        {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
          <div key={heading}>
            <h4 className="text-cream-100 text-xs tracking-[0.3em] uppercase mb-5">{heading}</h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-stone-500 text-sm hover:text-gold-400 transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-stone-800 max-w-7xl mx-auto px-6 py-6
        flex flex-col sm:flex-row items-center justify-between gap-4"
      >
        <p className="text-stone-600 text-xs tracking-wide">
          © {year} Aura Living. All rights reserved.
        </p>

        {/* Social icons */}
        <div className="flex items-center gap-4">
          {SOCIAL_LINKS.map((s) => {
            const Icon = ICON_MAP[s.icon] ?? ExternalLink;
            return (
              <a
                key={s.platform}
                href={s.href}
                aria-label={s.platform}
                className="w-8 h-8 border border-stone-700 flex items-center justify-center
                  text-stone-500 hover:border-gold-400 hover:text-gold-400 transition-all duration-300"
              >
                <Icon size={14} />
              </a>
            );
          })}
        </div>

        <p className="text-stone-700 text-xs">
          {CONTACT_INFO.email}
        </p>
      </div>
    </footer>
  );
}
