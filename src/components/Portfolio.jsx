import { useState } from "react";
import { PROJECTS, PORTFOLIO_FILTERS } from "../data/data";
import { useInView } from "../hooks/useInView";

/**
 * Portfolio Section — masonry-style grid with animated filter tabs.
 * Large projects span 2 columns on desktop.
 */
export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [animating, setAnimating] = useState(false);
  const [headerRef, headerInView] = useInView();

  const filtered = activeFilter === "All"
    ? PROJECTS
    : PROJECTS.filter((p) => p.filter === activeFilter);

  const switchFilter = (f) => {
    if (f === activeFilter) return;
    setAnimating(true);
    setTimeout(() => { setActiveFilter(f); setAnimating(false); }, 300);
  };

  return (
    <section id="portfolio" className="bg-stone-950 py-28 px-6">
      <div className="max-w-7xl mx-auto">

        {/* ── Header ── */}
        <div
          ref={headerRef}
          className={`flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-6
            transition-all duration-700 ${headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div>
            <p className="text-gold-400 text-xs tracking-[0.4em] uppercase mb-4">Selected Works</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-cream-100 leading-tight">
              Portfolio
            </h2>
          </div>

          {/* Filter buttons */}
          <div className="flex flex-wrap gap-2">
            {PORTFOLIO_FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => switchFilter(f)}
                className={`px-5 py-2 text-xs tracking-[0.15em] uppercase transition-all duration-300 border
                  ${activeFilter === f
                    ? "bg-gold-400 border-gold-400 text-stone-950 font-semibold"
                    : "border-stone-700 text-stone-400 hover:border-gold-400 hover:text-gold-400"
                  }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* ── Masonry Grid ── */}
        <div
          className={`columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4 transition-opacity duration-300
            ${animating ? "opacity-0" : "opacity-100"}`}
        >
          {filtered.map((project) => (
            <PortfolioCard key={project.id} project={project} />
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-24 text-stone-500 text-sm tracking-widest uppercase">
            No projects in this category yet.
          </div>
        )}
      </div>
    </section>
  );
}

/** Individual masonry card with hover overlay. */
function PortfolioCard({ project }) {
  return (
    <div
      className={`relative overflow-hidden group cursor-pointer break-inside-avoid mb-4
        ${project.span === "large" ? "aspect-[4/5]" : "aspect-square"}`}
    >
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      {/* Gradient overlay — always visible bottom portion */}
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />

      {/* Always visible label */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <span className="text-[9px] tracking-[0.3em] uppercase text-gold-400">{project.filter}</span>
        <h3 className="font-serif text-lg text-cream-100 leading-tight mt-1">{project.title}</h3>
        <p className="text-stone-400 text-xs mt-0.5">{project.location}</p>
      </div>

      {/* Full hover overlay */}
      <div className="absolute inset-0 bg-stone-950/0 group-hover:bg-stone-950/40 transition-all duration-500" />

      {/* Hover CTA */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          opacity-0 group-hover:opacity-100 transition-all duration-500 scale-90 group-hover:scale-100"
      >
        <button className="border border-cream-100/80 text-cream-100 px-5 py-2 text-[10px] tracking-[0.2em] uppercase hover:bg-cream-100 hover:text-stone-950 transition-all duration-300">
          View Project
        </button>
      </div>
    </div>
  );
}

