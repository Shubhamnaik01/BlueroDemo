import { DISCOVER_STEPS } from '../data/kumpirData';

export default function DiscoverSection() {
  return (
    <section id="discover" className="bg-[#F7F7F5] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0010EE]">
              Discover Kumpir
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#01020A] sm:text-5xl">
              Comfort food, reimagined inside a bowl.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#01020A]/70 sm:text-lg">
              Kumpir is a beloved Turkish street-food classic: a generously sized
              jacket potato baked until fluffy, mashed hot with butter and cheese,
              and finished with your choice of vibrant, savoury toppings.
            </p>
          </div>
        </div>

        {/* Visual + Steps layout */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Photography collage from Bluero's reference photos */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="col-span-2 overflow-hidden rounded-3xl bg-white p-2 shadow-[0_12px_40px_rgba(1,2,10,0.06)]">
              <div className="aspect-[16/9] overflow-hidden rounded-2xl">
                <img
                  src="/assets/kumpir-topping-station.jpg"
                  alt="Stainless steel Kumpir prep counter lined with sweetcorn, black olives, beans, sauces, and toppings."
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl bg-white p-2 shadow-[0_12px_40px_rgba(1,2,10,0.06)]">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  src="/assets/kumpir-baked-topdown.jpg"
                  alt="Baked cheesy Kumpir bowl topped with black olives, jalapeños, sweetcorn, and diced tomatoes."
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                />
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl bg-white p-2 shadow-[0_12px_40px_rgba(1,2,10,0.06)]">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  src="/assets/kumpir-oven-bake.jpg"
                  alt="Loaded Kumpir bowls baking inside a commercial oven."
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                />
              </div>
            </div>
          </div>

          {/* 4-step process cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {DISCOVER_STEPS.map((step) => (
              <article
                key={step.number}
                className="group rounded-3xl border border-[#01020A]/8 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0010EE]/30 hover:shadow-[0_18px_40px_rgba(0,16,238,0.08)]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0010EE]/10 font-display text-sm font-extrabold text-[#0010EE] transition-colors duration-300 group-hover:bg-[#0010EE] group-hover:text-white">
                  {step.number}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-[#01020A]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#01020A]/68">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
