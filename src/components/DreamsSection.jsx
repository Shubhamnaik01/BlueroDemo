import { useState } from 'react';
import { CheckCircle2, Send, Sparkles } from 'lucide-react';
import { DREAM_PROMPTS } from '../data/kumpirData';

export default function DreamsSection() {
  const [dream, setDream] = useState('');
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!dream.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setDream('');
    setName('');
    setSubmitted(false);
  };

  return (
    <section
      id="dreams"
      className="relative overflow-hidden bg-[#01020A] py-20 text-white sm:py-28"
    >
      {/* Subtle electric blue halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-[#0010EE]/25 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
            <Sparkles className="h-3.5 w-3.5 text-[#6674ff]" />
            Dreams Come True
          </div>

          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Tell Us Your Wildest Dream.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            Got an unforgettable Kumpir topping combination, sauce pairing, or
            late-night craving in mind? Drop it here and spark the next bowl.
          </p>
        </div>

        {/* Quick idea chips */}
        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          {DREAM_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => {
                setDream(prompt);
                setSubmitted(false);
              }}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/80 transition hover:border-[#0010EE] hover:bg-[#0010EE]/25 hover:text-white"
            >
              + {prompt}
            </button>
          ))}
        </div>

        {/* Frontend-only dream submission card */}
        <div className="mx-auto mt-10 max-w-2xl rounded-[2rem] border border-white/15 bg-white/[0.06] p-6 backdrop-blur-xl sm:p-8">
          {submitted ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0010EE] text-white shadow-lg shadow-[#0010EE]/40">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                Dream captured locally!
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-white/70">
                Thanks{name.trim() ? `, ${name.trim()}` : ''}! This concept demo
                doesn&apos;t send data to a server yet, so your idea &ldquo;
                {dream.trim()}&rdquo; stays right here in your session.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 rounded-full border border-white/25 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-[#01020A]"
              >
                Share another idea
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="dream-name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-white/70"
                >
                  First Name (Optional)
                </label>
                <input
                  id="dream-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-2xl border border-white/15 bg-[#01020A]/70 px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#0010EE] focus:outline-none focus:ring-2 focus:ring-[#0010EE]/40"
                />
              </div>

              <div>
                <label
                  htmlFor="dream-input"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-white/70"
                >
                  Your Dream Combination
                </label>
                <textarea
                  id="dream-input"
                  rows={3}
                  required
                  value={dream}
                  onChange={(e) => setDream(e.target.value)}
                  placeholder="Describe your dream loaded Kumpir bowl..."
                  className="w-full resize-none rounded-2xl border border-white/15 bg-[#01020A]/70 px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#0010EE] focus:outline-none focus:ring-2 focus:ring-[#0010EE]/40"
                />
              </div>

              <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                <p className="text-xs text-white/50">
                  Demo interaction only — no backend submission in Round 1.
                </p>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0010EE] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0010EE]/35 transition hover:-translate-y-0.5 hover:bg-[#1e2eff] sm:w-auto"
                >
                  Share Your Dream
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
