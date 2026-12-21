import { Instagram } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { BRAND, NAV_LINKS } from '../data/kumpirData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="border-t border-white/10 bg-[#01020A] text-white"
    >
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Brand */}
          <div className="md:col-span-5">
            <BrandLogo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              {BRAND.tagline}
            </p>
          </div>

          {/* Nav links */}
          <div className="md:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/45">
              Explore
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm text-white/75">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#builder" className="transition hover:text-white">
                  Build Your Kumpir
                </a>
              </li>
              <li>
                <a href="#dreams" className="transition hover:text-white">
                  Dreams
                </a>
              </li>
            </ul>
          </div>

          {/* Social placeholder */}
          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/45">
              Follow
            </p>
            <a
              href="#find-us"
              aria-label="Instagram link placeholder"
              className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/85 transition hover:border-[#0010EE] hover:bg-[#0010EE]/25 hover:text-white"
            >
              <Instagram className="h-4 w-4" />
              Social Link Placeholder
            </a>
          </div>
        </div>

        {/* Bottom bar + discreet concept disclaimer */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Bluero Kumpir Co. Concept. All rights reserved.</p>
          <p className="max-w-md sm:text-right">
            Independent frontend concept project created for portfolio and design
            exploration — not the official website of Bluero Kumpir Co.
          </p>
        </div>
      </div>
    </footer>
  );
}
