import { useState, useEffect, useCallback } from "react";
import { HERO_SLIDES } from "../data/data";
import { ChevronDown, ArrowRight } from "lucide-react";

/**
 * Hero Section — full-screen image carousel with crossfade.
 * Features parallax-feel overlay, animated typography, and dual CTAs.
 */
export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  // Auto-advance slides every 6 s
  const advance = useCallback(() => {
    setAnimating(true);
    setTimeout(() => {
      setCurrent((c) => (c + 1) % HERO_SLIDES.length);
      setAnimating(false);
    }, 600);
  }, []);

  useEffect(() => {
    const timer = setInterval(advance, 6000);
    return () => clearInterval(timer);
  }, [advance]);

  const goTo = (i) => {
    if (i === current) return;
    setAnimating(true);
    setTimeout(() => { setCurrent(i); setAnimating(false); }, 600);
  };

  const slide = HERO_SLIDES[current];

  const scrollDown = () => {
    document.querySelector("#categories")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">

      {/* ── Background Images — crossfade ── */}
      {HERO_SLIDES.map((s, i) => (
        <div
          key={s.id}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <img
            src={s.image}
            alt={s.headline}
            className="w-full h-full object-cover scale-105"
            style={{
              transform: i === current ? "scale(1.03)" : "scale(1.07)",
              transition: "transform 7s ease-out",
            }}
          />
        </div>
      ))}

      {/* ── Dark gradient overlay ── */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950/60 via-stone-950/30 to-stone-950/80" />

      {/* ── Thin left accent line ── */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 h-32 w-px bg-gold-400/50 hidden xl:block" />

      {/* ── Main Copy ── */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        {/* Tagline */}
        <p
          className={`text-gold-400 text-xs tracking-[0.4em] uppercase mb-5 font-light
            transition-all duration-700 ${animating ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"}`}
        >
          {slide.tagline}
        </p>

        {/* Main headline */}
        <h1
          className={`font-serif text-5xl sm:text-7xl md:text-8xl xl:text-9xl text-cream-100 leading-[0.9] mb-6
            transition-all duration-700 delay-100 ${animating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"}`}
        >
          {slide.headline}
        </h1>

        {/* Sub-line */}
        <p
          className={`text-stone-300 text-sm sm:text-base max-w-lg leading-relaxed mb-10 font-light
            transition-all duration-700 delay-200 ${animating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"}`}
        >
          {slide.sub}
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 items-center
            transition-all duration-700 delay-300 ${animating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"}`}
        >
          <button
            onClick={() => document.querySelector("#portfolio")?.scrollIntoView({ behavior: "smooth" })}
            className="group flex items-center gap-2 bg-gold-400 text-stone-950 px-8 py-4 text-xs
              tracking-[0.2em] uppercase font-semibold hover:bg-gold-300 transition-all duration-300"
          >
            Explore Our Work
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
          </button>
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="border border-cream-100/50 text-cream-100 hover:border-gold-400 hover:text-gold-400
              px-8 py-4 text-xs tracking-[0.2em] uppercase transition-all duration-300"
          >
            Book Consultation
          </button>
        </div>
      </div>

      {/* ── Slide Dots ── */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex gap-3">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
            className={`transition-all duration-500 rounded-full
              ${i === current ? "w-8 h-1.5 bg-gold-400" : "w-1.5 h-1.5 bg-stone-400 hover:bg-stone-200"}`}
          />
        ))}
      </div>

      {/* ── Scroll-down cue ── */}
      <button
        onClick={scrollDown}
        className="absolute bottom-10 right-8 z-10 flex flex-col items-center gap-1 text-stone-400 hover:text-gold-400 transition-colors duration-300 group"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </button>
    </section>
  );
}

