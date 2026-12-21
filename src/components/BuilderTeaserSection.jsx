import { useState } from 'react';
import { ArrowRight, Check, Layers, Sparkles } from 'lucide-react';
import { TEASER_TOPPINGS } from '../data/kumpirData';

/**
 * BuilderTeaserSection
 * Round 1 interactive teaser for the upcoming 3D Kumpir builder.
 * Allows selecting sample toppings now so state structure is ready
 * to connect with the Three.js / React Three Fiber scene in Rounds 2–3.
 */
export default function BuilderTeaserSection() {
  const [selected, setSelected] = useState(['cheese', 'sweetcorn', 'olives']);

  const toggleTopping = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="builder"
      className="relative overflow-hidden bg-bluero-gradient py-20 text-white sm:py-28"
    >
      <div aria-hidden="true" className="bg-bluero-mesh pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Copy & interactive topping toggles */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] backdrop-blur-md">
              <Layers className="h-3.5 w-3.5" />
              Interactive Builder Preview
            </div>

            <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Your bowl. Your rules. Coming in 3D.
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Soon you&apos;ll be able to spin a custom 3D Kumpir bowl, layer
              toppings in real time, and craft your dream combination. Try
              toggling a preview mix below.
            </p>

            {/* Sample topping selector pills */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {TEASER_TOPPINGS.map((topping) => {
                const isSelected = selected.includes(topping.id);
                return (
                  <button
                    key={topping.id}
                    type="button"
                    onClick={() => toggleTopping(topping.id)}
                    aria-pressed={isSelected}
                    className={`flex flex-col items-start rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                      isSelected
                        ? 'border-white bg-white text-[#01020A] shadow-lg'
                        : 'border-white/20 bg-white/5 text-white hover:border-white/45 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: topping.color }}
                      />
                      {isSelected && (
                        <Check className="h-4 w-4 text-[#0010EE]" />
                      )}
                    </div>
                    <span className="mt-2.5 text-sm font-bold leading-tight">
                      {topping.label}
                    </span>
                    <span
                      className={`mt-0.5 text-[11px] ${
                        isSelected ? 'text-[#01020A]/65' : 'text-white/60'
                      }`}
                    >
                      {topping.note}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#dreams"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#01020A] shadow-xl transition hover:-translate-y-0.5 hover:bg-[#F7F7F5]"
              >
                Suggest a Wild Combo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <span className="text-sm text-white/70">
                {selected.length} of {TEASER_TOPPINGS.length} preview toppings selected
              </span>
            </div>
          </div>

          {/* Right visual placeholder card ready for Round 2–3 Three.js canvas */}
          <div className="lg:col-span-6">
            <div
              data-slot="builder-3d-canvas-placeholder"
              className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-[#01020A]/60 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#5b69ff]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
                    3D Customiser Stage
                  </span>
                </div>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/85">
                  Round 2 &amp; 3 Upgrade
                </span>
              </div>

              <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 bg-[#01020A]">
                <img
                  src="/assets/kumpir-baked-topdown.jpg"
                  alt="Overhead preview of a loaded Kumpir bowl representing the upcoming 3D builder."
                  className="h-full w-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#01020A]/90 via-[#01020A]/25 to-transparent" />

                <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2">
                  {selected.length === 0 ? (
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                      Whipped Potato Base Only
                    </span>
                  ) : (
                    selected.map((id) => {
                      const item = TEASER_TOPPINGS.find((t) => t.id === id);
                      if (!item) return null;
                      return (
                        <span
                          key={id}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#01020A] shadow-sm"
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: item.color }}
                          />
                          {item.label}
                        </span>
                      );
                    })
                  )}
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-white/60">
                This stage is architected to house an interactive Three.js &amp;
                React Three Fiber bowl with animated ingredient drops in upcoming
                rounds.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
