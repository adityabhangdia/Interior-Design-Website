import { useState, useEffect, useCallback } from "react";
import { TESTIMONIALS } from "../data/data";
import { useInView } from "../hooks/useInView";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

/**
 * Testimonials Section — auto-playing carousel with manual navigation.
 * Shows 1 testimonial on mobile, 2 on tablet, 3 on desktop.
 */
export default function Testimonials() {
  const [sectionRef, inView] = useInView();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = TESTIMONIALS.length;

  const next = useCallback(() => setCurrent((c) => (c + 1) % count), [count]);
  const prev = () => setCurrent((c) => (c - 1 + count) % count);

  // Auto-play every 5 s, pause on hover
  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [paused, next]);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="bg-stone-950 py-28 px-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-7xl mx-auto">

        {/* ── Header ── */}
        <div
          className={`text-center mb-16 transition-all duration-700
            ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-gold-400 text-xs tracking-[0.4em] uppercase mb-4">Client Praise</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-cream-100 leading-tight">
            Voices of Satisfaction
          </h2>
        </div>

        {/* ── Carousel ── */}
        <div className="relative">
          {/* Cards viewport — sliding window */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.id}
                  className="min-w-full px-4 sm:px-16 lg:px-32"
                >
                  <TestimonialCard testimonial={t} />
                </div>
              ))}
            </div>
          </div>

          {/* Nav arrows */}
          <button
            onClick={prev}
            aria-label="Previous"
            className="absolute left-0 top-1/2 -translate-y-1/2 p-2 border border-stone-700 text-stone-400
              hover:border-gold-400 hover:text-gold-400 transition-all duration-300"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            aria-label="Next"
            className="absolute right-0 top-1/2 -translate-y-1/2 p-2 border border-stone-700 text-stone-400
              hover:border-gold-400 hover:text-gold-400 transition-all duration-300"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* ── Dots ── */}
        <div className="flex justify-center gap-2 mt-10">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Testimonial ${i + 1}`}
              className={`transition-all duration-500 rounded-full
                ${i === current ? "w-6 h-1.5 bg-gold-400" : "w-1.5 h-1.5 bg-stone-600 hover:bg-stone-400"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Individual testimonial card. */
function TestimonialCard({ testimonial: t }) {
  return (
    <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
      {/* Stars */}
      <div className="flex gap-1 mb-6">
        {Array.from({ length: t.rating }).map((_, i) => (
          <Star key={i} size={16} className="fill-gold-400 text-gold-400" />
        ))}
      </div>

      {/* Quote */}
      <blockquote className="font-serif text-xl sm:text-2xl text-cream-100 leading-relaxed mb-8 italic">
        &ldquo;{t.quote}&rdquo;
      </blockquote>

      {/* Avatar + Name */}
      <div className="flex flex-col items-center gap-3">
        <img
          src={t.avatar}
          alt={t.name}
          className="w-14 h-14 rounded-full object-cover border-2 border-gold-400/50"
        />
        <div>
          <p className="text-cream-100 font-medium text-sm">{t.name}</p>
          <p className="text-gold-400 text-xs tracking-widest uppercase">{t.role}</p>
        </div>
      </div>
    </div>
  );
}

