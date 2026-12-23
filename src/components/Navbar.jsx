import { useState, useEffect } from "react";
import { NAV_LINKS } from "../data/data";
import { Menu, X } from "lucide-react";
import { useScrollY } from "../hooks/useScrollY";

/**
 * Navbar — fixed, transparent → frosted-glass on scroll.
 * Smooth-scrolls to target sections.
 */
export default function Navbar() {
  const scrollY = useScrollY();
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = scrollY > 60;

  // Close mobile menu on nav link click
  const handleNav = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
        ${scrolled
          ? "bg-stone-950/80 backdrop-blur-xl shadow-lg shadow-stone-950/20 py-3"
          : "bg-transparent py-6"
        }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* ── Logo ── */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNav("#home"); }}
          className="flex flex-col leading-none group"
        >
          <span className="font-serif text-2xl tracking-widest text-cream-100 group-hover:text-gold-400 transition-colors duration-300">
            AURA
          </span>
          <span className="text-[9px] tracking-[0.4em] text-gold-400 uppercase font-light">
            Living
          </span>
        </a>

        {/* ── Desktop Links ── */}
        <ul className="hidden lg:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNav(link.href)}
                className="text-xs tracking-[0.2em] uppercase text-stone-300 hover:text-gold-400 transition-colors duration-300 relative group"
              >
                {link.label}
                {/* animated underline */}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold-400 group-hover:w-full transition-all duration-300" />
              </button>
            </li>
          ))}
        </ul>

        {/* ── CTA + Burger ── */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => handleNav("#contact")}
            className="hidden lg:inline-flex items-center gap-2 border border-gold-400 text-gold-400
              hover:bg-gold-400 hover:text-stone-950 px-5 py-2 text-xs tracking-[0.2em] uppercase
              transition-all duration-300 font-medium"
          >
            Book Consultation
          </button>

          {/* Mobile burger */}
          <button
            className="lg:hidden text-cream-100 p-1"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* ── Mobile Drawer ── */}
      <div
        className={`lg:hidden fixed inset-0 top-0 z-40 bg-stone-950/97 backdrop-blur-2xl
          flex flex-col items-center justify-center gap-10 transition-all duration-500
          ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      >
        {NAV_LINKS.map((link, i) => (
          <button
            key={link.href}
            onClick={() => handleNav(link.href)}
            style={{ transitionDelay: `${i * 60}ms` }}
            className={`font-serif text-3xl text-cream-100 hover:text-gold-400 transition-all duration-300
              ${mobileOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
          >
            {link.label}
          </button>
        ))}
        <button
          onClick={() => handleNav("#contact")}
          className="mt-4 border border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-stone-950
            px-8 py-3 text-sm tracking-[0.2em] uppercase transition-all duration-300"
        >
          Book Consultation
        </button>
      </div>
    </header>
  );
}

