import { BRAND, STORY_PILLARS } from '../data/kumpirData';

export default function OurStorySection() {
  return (
    <section id="our-story" className="bg-[#F7F7F5] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Editorial typography side */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0010EE]">
              Our Story
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#01020A] sm:text-5xl">
              {BRAND.tagline}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#01020A]/72 sm:text-lg">
              Bluero Kumpir Co. brings the spirit of Turkish Kumpir to Mumbai
              around a simple, unmistakable idea: focus on one great product and
              let every customer shape it into something completely their own.
            </p>

            <div className="mt-10 space-y-5">
              {STORY_PILLARS.map((pillar, index) => (
                <div
                  key={pillar.label}
                  className="flex gap-4 rounded-2xl border border-[#01020A]/8 bg-white p-5 shadow-[0_8px_24px_rgba(1,2,10,0.03)]"
                >
                  <span className="font-display text-2xl font-extrabold text-[#0010EE]">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#01020A]">
                      {pillar.label}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#01020A]/68">
                      {pillar.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual identity card */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2.25rem] bg-[#01020A] p-3 shadow-[0_24px_60px_rgba(1,2,10,0.14)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem]">
                <img
                  src="/assets/bluero-bowl-hero.jpg"
                  alt="Bluero Kumpir Co. white serving bowl with electric blue branding on a stainless steel counter."
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#01020A]/85 via-transparent to-[#0010EE]/15"
                />
                <div className="absolute inset-x-6 bottom-6">
                  <img
                    src={BRAND.logoSrc}
                    alt="Bluero Kumpir Co. emblem"
                    className="h-14 w-auto rounded-xl border border-white/25 shadow-lg"
                  />
                  <p className="mt-3 text-sm font-medium text-white/85">
                    Bold electric blue identity. Simple takeaway presentation.
                    Built for custom cravings.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
