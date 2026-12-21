import { Clock, MapPin, Phone, ExternalLink } from 'lucide-react';

export default function FindUsSection() {
  return (
    <section id="find-us" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Placeholder location visual */}
          <div className="lg:col-span-6">
            <div className="relative flex aspect-[16/11] flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-bluero-gradient p-8 text-center text-white shadow-[0_24px_60px_rgba(0,16,238,0.18)]">
              <div aria-hidden="true" className="bg-bluero-mesh pointer-events-none absolute inset-0 opacity-45" />
              <div className="relative z-10 flex flex-col items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/25 bg-white/10 backdrop-blur-md">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
                <p className="mt-5 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Mumbai, India
                </p>
                <p className="mt-2 max-w-sm text-sm text-white/75">
                  Interactive map &amp; verified outlet pin placeholder. Official
                  address details will be added once confirmed.
                </p>
                <span className="mt-6 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em]">
                  Location Details Pending
                </span>
              </div>
            </div>
          </div>

          {/* Info cards */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0010EE]">
              Find Us
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#01020A] sm:text-5xl">
              Coming together in Mumbai.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#01020A]/70">
              Because this is an independent website concept, official outlet
              addresses, hours, and contact numbers are intentionally left as
              placeholders.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4 rounded-2xl border border-[#01020A]/8 bg-[#F7F7F5] p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0010EE]/10 text-[#0010EE]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#01020A]">
                    Outlet Address
                  </h3>
                  <p className="mt-1 text-sm text-[#01020A]/65">
                    Placeholder — Official Mumbai outlet location to be inserted.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-[#01020A]/8 bg-[#F7F7F5] p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0010EE]/10 text-[#0010EE]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#01020A]">
                    Opening Hours
                  </h3>
                  <p className="mt-1 text-sm text-[#01020A]/65">
                    Placeholder — Daily service hours to be confirmed.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-[#01020A]/8 bg-[#F7F7F5] p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0010EE]/10 text-[#0010EE]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#01020A]">
                    Contact &amp; Socials
                  </h3>
                  <p className="mt-1 text-sm text-[#01020A]/65">
                    Placeholder — Official phone number and Instagram handle link
                    to be added in Round 4.
                  </p>
                </div>
              </div>
            </div>

            <a
              href="#footer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0010EE] transition hover:underline"
            >
              View concept notice
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
