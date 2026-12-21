import { Sparkles } from 'lucide-react';
import { BRAND } from '../data/kumpirData';

/**
 * HeroBowlShowcase
 * Dedicated visual container engineered to be swapped out seamlessly in Round 2
 * for a procedural Three.js / React Three Fiber <Canvas> Kumpir bowl.
 */
export default function HeroBowlShowcase() {
  return (
    <div
      data-slot="hero-3d-bowl-container"
      className="relative mx-auto w-full max-w-[500px] lg:max-w-[540px]"
    >
      {/* Ambient electric blue glow behind the bowl */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full bg-[#0010EE]/40 blur-3xl"
      />

      {/* Decorative orbital ring hinting at the future interactive 3D bowl */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[2.5rem] border border-white/15 sm:-inset-5 sm:rounded-[3rem]"
      />

      {/* Main focal visual card */}
      <div className="animate-bowl-float relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/5 p-2.5 shadow-[0_28px_80px_rgba(0,0,0,0.55)] backdrop-blur-md">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#01020A]">
          <img
            src={BRAND.heroBowlSrc}
            alt="Loaded Bluero Kumpir Co. takeaway bowl with sweetcorn, black olives, diced tomatoes, jalapeños, cheese, sauces, and wooden forks."
            className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
          />

          {/* Subtle bottom scrim for legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#01020A]/85 via-[#01020A]/25 to-transparent"
          />

          {/* Corner badge indicating the Round 2 interactive upgrade */}
          <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#01020A]/65 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#5b69ff]" />
            Loaded Turkish Kumpir
          </div>

          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <p className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
                Built Fresh. Scooped Hot.
              </p>
              <p className="text-xs text-white/75">
                Fluffy potato base · Custom toppings
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-[#0010EE] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
              Mumbai
            </span>
          </div>
        </div>
      </div>

      {/* Floating secondary food detail thumbnail positioned outside top-right so it never overlaps captions */}
      <div className="absolute -right-3 -top-5 hidden w-28 overflow-hidden rounded-2xl border border-white/25 bg-[#01020A] p-1.5 shadow-2xl sm:block md:-right-6 xl:w-32">
        <div className="aspect-square overflow-hidden rounded-xl">
          <img
            src="/assets/kumpir-baked-topdown.jpg"
            alt="Oven-baked golden cheese Kumpir bowl top-down view"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
