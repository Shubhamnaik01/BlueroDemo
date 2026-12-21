import { ArrowRight, ChevronDown } from 'lucide-react';
import { BRAND } from '../data/kumpirData';
import HeroBowlShowcase from './HeroBowlShowcase';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-bluero-gradient-radial pt-24 pb-20 sm:pt-28 lg:pb-24"
    >
      {/* Subtle architectural grid texture */}
      <div aria-hidden="true" className="bg-bluero-mesh pointer-events-none absolute inset-0 opacity-60" />

      {/* Top electric glow band echoing the logo gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-0 h-96 w-2/3 rounded-full bg-[#0010EE]/45 blur-[110px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left copy column */}
        <div className="min-w-0 lg:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#4d5eff]" />
            {BRAND.city} · Turkish Kumpir Concept
          </div>

          <h1 className="font-display text-[2.5rem] font-extrabold leading-[1.06] tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.5rem] xl:text-[4.15rem]">
            One potato.
            <span className="mt-1 block text-white/95 sm:mt-1.5">
              Infinite possibilities.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {BRAND.heroSubtext}
          </p>

          <p className="mt-3 text-sm font-medium tracking-wide text-white/60">
            &ldquo;{BRAND.tagline}&rdquo;
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#builder"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#01020A] shadow-[0_14px_35px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0010EE] hover:text-white"
            >
              Build Your Kumpir
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:border-white hover:bg-white/15"
            >
              Explore Combinations
            </a>
          </div>

          {/* Minimal positioning strip */}
          <div className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-6 text-white">
            <div>
              <p className="font-display text-lg font-bold sm:text-xl">1 Base</p>
              <p className="text-xs text-white/65">Oven-baked jacket potato</p>
            </div>
            <div>
              <p className="font-display text-lg font-bold sm:text-xl">Fresh</p>
              <p className="text-xs text-white/65">Layered to order</p>
            </div>
            <div>
              <p className="font-display text-lg font-bold sm:text-xl">∞ Ways</p>
              <p className="text-xs text-white/65">Custom bowls</p>
            </div>
          </div>
        </div>

        {/* Right visual slot (ready for Round 2 Three.js 3D bowl) */}
        <div className="min-w-0 lg:col-span-5">
          <HeroBowlShowcase />
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#discover"
        aria-label="Scroll to Discover Kumpir"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-[11px] font-medium uppercase tracking-[0.2em] text-white/60 transition hover:text-white sm:flex"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
