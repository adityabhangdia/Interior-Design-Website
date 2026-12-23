import { useState } from "react";
import {
  ESTIMATOR_ROOM_TYPES,
  ESTIMATOR_STYLES,
} from "../data/data";
import { useInView } from "../hooks/useInView";
import { Calculator, ArrowRight } from "lucide-react";

/**
 * Design Estimator Teaser — interactive room-type + style selector
 * that reveals a rough budget range, nudging users to book a consultation.
 *
 * Before/After slider is included below the estimator.
 */
export default function Estimator() {
  const [sectionRef, inView] = useInView();
  const [selectedRoom, setSelectedRoom] = useState(ESTIMATOR_ROOM_TYPES[0]);
  const [selectedStyle, setSelectedStyle] = useState(ESTIMATOR_STYLES[0]);
  const [revealed, setRevealed] = useState(false);

  // ── Before/After slider state ──
  const [sliderPos, setSliderPos] = useState(50); // percentage
  const [dragging, setDragging] = useState(false);

  const estimate = Math.round(
    (selectedRoom.basePrice * selectedStyle.multiplier) / 1000
  );
  const estimateHigh = Math.round(estimate * 1.3);

  const handleSliderMove = (e) => {
    if (!dragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const pos = Math.min(Math.max(((clientX - rect.left) / rect.width) * 100, 5), 95);
    setSliderPos(pos);
  };

  return (
    <section
      id="estimator"
      ref={sectionRef}
      className="bg-stone-900 py-28 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* ── Header ── */}
        <div
          className={`text-center mb-20 transition-all duration-700
            ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-gold-400 text-xs tracking-[0.4em] uppercase mb-4">Interactive Tools</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-cream-100 leading-tight mb-5">
            Envision Your Space
          </h2>
          <p className="text-stone-400 text-sm max-w-xl mx-auto leading-relaxed">
            Use our quick estimator to get a sense of investment, or drag the
            before/after slider to feel the transformation in action.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-16">

          {/* ══ Left — Design Estimator ══ */}
          <div
            className={`transition-all duration-700 delay-100
              ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
          >
            <div className="border border-stone-700 p-8 lg:p-10">
              <div className="flex items-center gap-3 mb-8">
                <Calculator size={22} className="text-gold-400" />
                <h3 className="font-serif text-xl text-cream-100">Budget Estimator</h3>
              </div>

              {/* Room type */}
              <div className="mb-8">
                <p className="text-xs tracking-[0.2em] uppercase text-stone-400 mb-4">
                  Select Room Type
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {ESTIMATOR_ROOM_TYPES.map((room) => (
                    <button
                      key={room.id}
                      onClick={() => { setSelectedRoom(room); setRevealed(false); }}
                      className={`py-3 px-3 text-xs tracking-wider transition-all duration-300 border text-center
                        ${selectedRoom.id === room.id
                          ? "bg-gold-400 border-gold-400 text-stone-950 font-semibold"
                          : "border-stone-700 text-stone-400 hover:border-gold-400 hover:text-gold-400"
                        }`}
                    >
                      {room.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Design style */}
              <div className="mb-10">
                <p className="text-xs tracking-[0.2em] uppercase text-stone-400 mb-4">
                  Design Style
                </p>
                <div className="flex flex-wrap gap-2">
                  {ESTIMATOR_STYLES.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => { setSelectedStyle(style); setRevealed(false); }}
                      className={`px-4 py-2 text-xs tracking-wider transition-all duration-300 border
                        ${selectedStyle.id === style.id
                          ? "bg-gold-400 border-gold-400 text-stone-950 font-semibold"
                          : "border-stone-700 text-stone-400 hover:border-gold-400 hover:text-gold-400"
                        }`}
                    >
                      {style.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reveal button */}
              <button
                onClick={() => setRevealed(true)}
                className="w-full bg-gold-400 text-stone-950 py-4 text-xs tracking-[0.2em] uppercase font-semibold
                  hover:bg-gold-300 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                Calculate Estimate
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
              </button>

              {/* Result */}
              {revealed && (
                <div className="mt-6 p-6 border border-gold-400/30 bg-gold-400/5 text-center animate-fade-in">
                  <p className="text-stone-400 text-xs tracking-widest uppercase mb-2">
                    Estimated Investment
                  </p>
                  <p className="font-serif text-3xl text-cream-100">
                    ₹{estimate}K – ₹{estimateHigh}K
                  </p>
                  <p className="text-stone-500 text-xs mt-2 leading-relaxed">
                    This is an indicative range. Final quotes vary by materials,<br />
                    furnishings, and project complexity.
                  </p>
                  <button
                    onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                    className="mt-5 text-gold-400 text-xs tracking-[0.3em] uppercase border-b border-gold-400/40 hover:border-gold-400 pb-0.5 transition-all duration-300"
                  >
                    Book a Free Consultation →
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* ══ Right — Before / After Slider ══ */}
          <div
            className={`transition-all duration-700 delay-200
              ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-gold-400 mb-4">Before / After</p>
            <h3 className="font-serif text-xl text-cream-100 mb-6">Drag to Reveal the Transformation</h3>

            {/* Slider container */}
            <div
              className="relative w-full aspect-[4/3] overflow-hidden cursor-ew-resize select-none"
              onMouseMove={handleSliderMove}
              onMouseUp={() => setDragging(false)}
              onMouseLeave={() => setDragging(false)}
              onTouchMove={handleSliderMove}
              onTouchEnd={() => setDragging(false)}
            >
              {/* AFTER (full image — base layer) */}
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=80&fit=crop"
                alt="After renovation"
                className="absolute inset-0 w-full h-full object-cover"
                draggable={false}
              />

              {/* BEFORE (clipped) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPos}%` }}
              >
                <img
                  src="https://images.unsplash.com/photo-1484154218962-a197022b5858?w=900&q=80&fit=crop"
                  alt="Before renovation"
                  className="absolute inset-0 h-full object-cover"
                  style={{ width: `${10000 / sliderPos}%` }}
                  draggable={false}
                />
                {/* BEFORE label */}
                <span className="absolute top-4 left-4 bg-stone-950/70 text-cream-100 text-[9px] tracking-[0.3em] uppercase px-3 py-1">
                  Before
                </span>
              </div>

              {/* AFTER label */}
              <span className="absolute top-4 right-4 bg-gold-400 text-stone-950 text-[9px] tracking-[0.3em] uppercase px-3 py-1">
                After
              </span>

              {/* Divider line + handle */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-gold-400 shadow-lg shadow-gold-400/50"
                style={{ left: `${sliderPos}%` }}
              >
                <div
                  onMouseDown={() => setDragging(true)}
                  onTouchStart={() => setDragging(true)}
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2
                    w-10 h-10 rounded-full bg-gold-400 shadow-xl flex items-center justify-center cursor-ew-resize"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1c1917" strokeWidth="2.5">
                    <path d="M9 18l-6-6 6-6M15 6l6 6-6 6" />
                  </svg>
                </div>
              </div>
            </div>
            <p className="text-stone-500 text-xs mt-3 text-center tracking-wider">
              Slide to compare · Same space, transformed by Aura Living
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

