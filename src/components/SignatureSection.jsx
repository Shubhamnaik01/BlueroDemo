import { useState } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import { SIGNATURE_CATEGORIES, SIGNATURE_COMBOS } from '../data/kumpirData';

export default function SignatureSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredCombos =
    activeCategory === 'All'
      ? SIGNATURE_COMBOS
      : SIGNATURE_COMBOS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header + Filter pills */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0010EE]">
              Signature Combinations
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#01020A] sm:text-5xl">
              Inspiration for your bowl.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#01020A]/65 sm:text-base">
              A look at how sweetcorn, olives, jalapeños, diced tomatoes, sauces,
              and melted cheese come together.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter combinations"
            className="flex shrink-0 flex-wrap gap-2 lg:flex-nowrap"
          >
            {SIGNATURE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#0010EE] text-white shadow-md shadow-[#0010EE]/25'
                      : 'bg-[#F7F7F5] text-[#01020A]/75 hover:bg-[#01020A]/10 hover:text-[#01020A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Illustrative content disclaimer banner */}
        <div className="mt-8 inline-flex items-center gap-2 rounded-2xl border border-[#0010EE]/15 bg-[#0010EE]/[0.04] px-4 py-2.5 text-xs font-medium text-[#01020A]/75 sm:text-sm">
          <Info className="h-4 w-4 shrink-0 text-[#0010EE]" />
          <span>
            Names and descriptions below are illustrative concept examples — not
            official menu items or prices.
          </span>
        </div>

        {/* Product cards grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredCombos.map((combo) => (
            <article
              key={combo.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#01020A]/8 bg-[#F7F7F5] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0010EE]/25 hover:bg-white hover:shadow-[0_24px_50px_rgba(1,2,10,0.09)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#01020A]">
                <img
                  src={combo.image}
                  alt={combo.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#01020A]/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                  {combo.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0010EE]">
                  {combo.tag}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#01020A]">
                  {combo.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#01020A]/68">
                  {combo.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {combo.ingredients.slice(0, 3).map((ing) => (
                    <span
                      key={ing}
                      className="rounded-full border border-[#01020A]/10 bg-white px-2.5 py-1 text-[11px] font-medium text-[#01020A]/75"
                    >
                      {ing}
                    </span>
                  ))}
                </div>

                <a
                  href="#builder"
                  className="mt-5 inline-flex items-center justify-between border-t border-[#01020A]/10 pt-4 text-sm font-semibold text-[#01020A] transition-colors group-hover:text-[#0010EE]"
                >
                  Customise this style
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
