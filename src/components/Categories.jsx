import { useState } from "react";
import { CATEGORIES, PROJECTS } from "../data/data";
import { useInView } from "../hooks/useInView";
import * as LucideIcons from "lucide-react";

/** Dynamically renders any Lucide icon by string name. */
function DynIcon({ name, ...props }) {
  const Icon = LucideIcons[name] ?? LucideIcons.LayoutGrid;
  return <Icon {...props} />;
}

/**
 * Categories Section — horizontal tab strip + live preview grid.
 * Clicking a category fades in the matching projects.
 */
export default function Categories() {
  const [active, setActive] = useState(CATEGORIES[0].id);
  const [fading, setFading] = useState(false);
  const [headerRef, headerInView] = useInView();

  const activeCat = CATEGORIES.find((c) => c.id === active);
  const preview = PROJECTS.filter((p) => p.category === active).slice(0, 4);

  const switchCategory = (id) => {
    if (id === active) return;
    setFading(true);
    setTimeout(() => { setActive(id); setFading(false); }, 350);
  };

  return (
    <section id="categories" className="bg-stone-900 py-28 px-6">
      <div className="max-w-7xl mx-auto">

        {/* ── Section Header ── */}
        <div
          ref={headerRef}
          className={`mb-16 transition-all duration-700 ${headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-gold-400 text-xs tracking-[0.4em] uppercase mb-4">Our Expertise</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-cream-100 max-w-xl leading-tight">
            Craft Defined by Category
          </h2>
        </div>

        {/* ── Category Tabs ── */}
        <div className="flex flex-wrap gap-3 mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = cat.id === active;
            return (
              <button
                key={cat.id}
                onClick={() => switchCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-3 text-xs tracking-[0.15em] uppercase font-medium
                  transition-all duration-300 border
                  ${isActive
                    ? "bg-gold-400 border-gold-400 text-stone-950"
                    : "border-stone-700 text-stone-400 hover:border-gold-400 hover:text-gold-400"
                  }`}
              >
                <DynIcon name={cat.icon} size={14} />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* ── Category Showcase ── */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-8 transition-opacity duration-350
            ${fading ? "opacity-0" : "opacity-100"}`}
        >
          {/* Left — description card */}
          <div className="relative overflow-hidden group">
            <img
              src={activeCat.coverImage}
              alt={activeCat.label}
              className="w-full h-72 lg:h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8">
              <DynIcon name={activeCat.icon} size={28} className="text-gold-400 mb-3" />
              <h3 className="font-serif text-2xl text-cream-100 mb-2">{activeCat.label}</h3>
              <p className="text-stone-300 text-sm leading-relaxed max-w-sm">{activeCat.description}</p>
            </div>
          </div>

          {/* Right — mini project grid */}
          <div className="grid grid-cols-2 gap-3">
            {preview.map((project, i) => (
              <div
                key={project.id}
                className="relative overflow-hidden group cursor-pointer"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-stone-950/0 group-hover:bg-stone-950/70 transition-all duration-400 flex items-end p-3">
                  <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                    <p className="text-cream-100 text-xs font-medium">{project.title}</p>
                    <p className="text-gold-400 text-[10px] tracking-wider">{project.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── View all in category CTA ── */}
        <div className="mt-10 text-center">
          <button
            onClick={() => document.querySelector("#portfolio")?.scrollIntoView({ behavior: "smooth" })}
            className="text-gold-400 text-xs tracking-[0.3em] uppercase hover:text-gold-300 transition-colors duration-300 border-b border-gold-400/40 hover:border-gold-400 pb-1"
          >
            View Full Portfolio →
          </button>
        </div>
      </div>
    </section>
  );
}

