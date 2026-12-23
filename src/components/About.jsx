import { STATS } from "../data/data";
import { useInView } from "../hooks/useInView";

/**
 * About Section — editorial two-column layout with large image,
 * brand story copy, and animated counter stats.
 */
export default function About() {
  const [sectionRef, inView] = useInView();

  return (
    <section id="about" ref={sectionRef} className="bg-stone-900 py-28 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* ── Left — Image with decorative frame ── */}
        <div
          className={`relative transition-all duration-1000 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}
        >
          {/* Decorative border offset */}
          <div className="absolute -top-4 -left-4 w-full h-full border border-gold-400/30 z-0" />
          <div className="relative z-10 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=900&q=80&fit=crop"
              alt="Aura Living Studio"
              className="w-full aspect-[4/5] object-cover"
            />
            {/* Floating badge */}
            <div className="absolute bottom-6 right-6 bg-stone-950 px-6 py-4 shadow-xl">
              <p className="text-gold-400 font-serif text-3xl">12+</p>
              <p className="text-stone-400 text-[10px] tracking-[0.3em] uppercase mt-1">Years of Excellence</p>
            </div>
          </div>
        </div>

        {/* ── Right — Story ── */}
        <div
          className={`transition-all duration-1000 delay-200 ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
        >
          <p className="text-gold-400 text-xs tracking-[0.4em] uppercase mb-6">Our Story</p>

          <h2 className="font-serif text-4xl sm:text-5xl text-cream-100 leading-tight mb-8">
            Born from a Belief
            <br />
            <em className="text-stone-400 font-normal">in Quiet Beauty</em>
          </h2>

          <div className="space-y-5 text-stone-400 text-sm leading-relaxed mb-10">
            <p>
              Aura Living was founded on a singular conviction: that the spaces we inhabit shape who we
              become. Founded in 2012 by a collective of architects and artisans, we have spent over a
              decade refining the art of transformative interior design.
            </p>
            <p>
              Our philosophy is rooted in restraint — not minimalism for its own sake, but the
              deliberate removal of everything that does not serve the human experience within a space.
              We work with the finest craftspeople, source materials from around the world, and treat
              every project as a singular, unrepeatable composition.
            </p>
            <p>
              From intimate private residences in Delhi to landmark corporate campuses in Bangalore,
              our portfolio spans every scale. The common thread: interiors that feel inevitable,
              as though they could not have been any other way.
            </p>
          </div>

          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="flex items-center gap-3 text-gold-400 text-xs tracking-[0.3em] uppercase
              hover:text-gold-300 transition-colors duration-300 group"
          >
            <span className="border-b border-gold-400/50 group-hover:border-gold-300 pb-0.5 transition-all duration-300">
              Begin Your Project
            </span>
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </button>

          {/* ── Stats Grid ── */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-6 mt-14 pt-10 border-t border-stone-700">
            {STATS.map((stat, i) => (
              <div
                key={i}
                className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                style={{ transitionDelay: `${300 + i * 100}ms` }}
              >
                <p className="font-serif text-3xl text-cream-100">{stat.value}</p>
                <p className="text-stone-500 text-[10px] tracking-[0.2em] uppercase mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

