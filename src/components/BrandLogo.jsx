import { BRAND } from '../data/kumpirData';

/**
 * Reusable Bluero brand lockup.
 * Uses the supplied brand logo inside a subtle rounded frame so it stays crisp
 * on both light and dark surfaces.
 */
export default function BrandLogo({ variant = 'dark', size = 'md' }) {
  const isCompact = size === 'sm';
  const isLightText = variant === 'light';

  return (
    <a
      href="#home"
      aria-label="Bluero Kumpir Co. Home"
      className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0010EE] focus-visible:ring-offset-2 rounded-xl"
    >
      <div
        className={`overflow-hidden rounded-xl border transition-transform duration-300 group-hover:scale-[1.03] ${
          isCompact ? 'h-9 w-9' : 'h-10 w-10 sm:h-11 sm:w-11'
        } ${
          isLightText
            ? 'border-white/20 shadow-[0_0_24px_rgba(0,16,238,0.45)]'
            : 'border-[#01020A]/10 shadow-sm'
        }`}
      >
        <img
          src={BRAND.logoSrc}
          alt="Bluero Kumpir Co. logo"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-tight sm:text-xl ${
            isLightText ? 'text-white' : 'text-[#01020A]'
          }`}
        >
          {BRAND.name}
        </span>
        <span
          className={`mt-0.5 text-[11px] font-semibold uppercase tracking-[0.2em] ${
            isLightText ? 'text-white/70' : 'text-[#0010EE]'
          }`}
        >
          {BRAND.subName}
        </span>
      </div>
    </a>
  );
}
