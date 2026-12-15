import { useState } from 'react';
import {
  Flame,
  Sun,
  Zap,
  Wind,
  TreePine,
  Sprout,
  Recycle,
  MountainSnow,
  Radio,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { SOLUTIONS_LIST, type SolutionItem } from '../../data/climateData';
import { Reveal } from '../motion/MotionPrimitives';

type FilterCategory = 'All' | SolutionItem['category'];

const CATEGORIES: FilterCategory[] = [
  'All',
  'Energy & Emissions',
  'Ecosystems & Waste',
  'Mountain Resilience',
];

function SolutionIcon({ icon }: { icon: SolutionItem['icon'] }) {
  const cls = 'h-5 w-5';
  switch (icon) {
    case 'flame':
      return <Flame className={cls} aria-hidden="true" />;
    case 'sun':
      return <Sun className={cls} aria-hidden="true" />;
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />;
    case 'wind':
      return <Wind className={cls} aria-hidden="true" />;
    case 'tree-pine':
      return <TreePine className={cls} aria-hidden="true" />;
    case 'sprout':
      return <Sprout className={cls} aria-hidden="true" />;
    case 'recycle':
      return <Recycle className={cls} aria-hidden="true" />;
    case 'mountain-snow':
      return <MountainSnow className={cls} aria-hidden="true" />;
    case 'radio':
      return <Radio className={cls} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={cls} aria-hidden="true" />;
  }
}

export function SolutionsSection() {
  const [filter, setFilter] = useState<FilterCategory>('All');

  const visibleSolutions =
    filter === 'All' ? SOLUTIONS_LIST : SOLUTIONS_LIST.filter((item) => item.category === filter);

  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="relative scroll-mt-20 bg-gradient-to-b from-[#071D2B] via-[#0B2936] to-[#071D2B] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header + Solutions Feature Photo */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#7CC49E] uppercase">
              04 · Solutions: From Awareness to Action
            </p>
            <h2
              id="solutions-heading"
              className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#F7FAFC] sm:text-5xl"
            >
              Practical, science-backed paths to protect our mountains.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#F7FAFC]/80 sm:text-lg">
              Slowing Himalayan glacier loss requires cutting global greenhouse-gas emissions at the
              source while strengthening local preparedness across Gilgit-Baltistan’s valleys.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <figure className="overflow-hidden rounded-3xl border border-[#315C45]/55 bg-[#071D2B]/70 shadow-2xl shadow-black/30">
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src="/images/solutions-renewable.jpg"
                  alt="Solar energy arrays and young native reforestation terraces overlooking a snow-capped Himalayan valley in Gilgit-Baltistan"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-4 px-6 py-4 text-xs text-[#A8DADC]">
                <span>Clean alpine energy &amp; native watershed restoration</span>
                <span className="rounded-full bg-[#315C45]/45 px-3 py-1 font-medium text-[#F7FAFC]">
                  Resilience in Action
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-14 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter climate solutions by category"
        >
          {CATEGORIES.map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(category)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                  active
                    ? 'bg-[#315C45] text-[#F7FAFC] shadow-lg shadow-[#315C45]/30'
                    : 'border border-[#A8DADC]/20 bg-[#071D2B]/60 text-[#F7FAFC]/78 hover:border-[#A8DADC]/45 hover:text-[#F7FAFC]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 10 Solutions Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSolutions.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.04}>
              <article className="glacier-glass flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#7CC49E]/45">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#315C45]/60 bg-[#315C45]/30 text-[#A8DADC]">
                      <SolutionIcon icon={item.icon} />
                    </span>
                    <span className="rounded-full border border-[#A8DADC]/20 bg-[#071D2B]/60 px-3 py-1 text-[11px] font-medium text-[#A8DADC]">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-[#F7FAFC]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F7FAFC]/78">
                    {item.description}
                  </p>
                </div>

                <p className="mt-5 border-t border-[#A8DADC]/15 pt-4 text-xs leading-relaxed text-[#A8DADC]">
                  <span className="font-semibold text-[#7CC49E]">Practical step: </span>
                  {item.actionTip}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Educational Subsection: CFCs & Ozone Depletion vs. Greenhouse Gases */}
        <Reveal className="mt-20">
          <div className="overflow-hidden rounded-3xl border border-[#A8DADC]/25 bg-gradient-to-br from-[#164B60]/45 via-[#0A2535] to-[#071D2B] p-8 sm:p-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#A8DADC]/30 bg-[#071D2B]/70 px-3.5 py-1.5 text-xs font-semibold tracking-[0.18em] text-[#A8DADC] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#E89B43]" aria-hidden="true" />
                <span>Atmospheric Science Clarity</span>
              </div>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-[#F7FAFC] sm:text-4xl">
                CFCs &amp; Ozone Depletion vs. Greenhouse Gases (CO₂ &amp; Methane)
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#F7FAFC]/80 sm:text-base">
                Protecting Earth’s atmosphere requires understanding two distinct—but connected—
                environmental challenges: healing the stratospheric ozone layer and cutting
                heat-trapping greenhouse gases that melt Himalayan glaciers.
              </p>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {/* CFCs & Montreal Protocol */}
              <div className="rounded-2xl border border-[#A8DADC]/20 bg-[#071D2B]/75 p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#315C45]/35 text-[#7CC49E]">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#7CC49E] uppercase">
                      Ozone Protection · Montreal Protocol
                    </p>
                    <h4 className="font-serif text-xl font-semibold text-[#F7FAFC]">
                      CFCs &amp; Ozone-Depleting Substances
                    </h4>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#F7FAFC]/80">
                  Chlorofluorocarbons (CFCs)—once widespread in refrigeration, air conditioning, and
                  aerosols—break down stratospheric ozone molecules that shield life from harmful
                  ultraviolet radiation. Because CFCs are also potent heat-trapping gases, phasing
                  them out delivered dual protection.
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#A8DADC]">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7CC49E]" />
                    <span>
                      Under the <strong>1987 Montreal Protocol</strong>, nations phased out{' '}
                      <strong>over 99%</strong> of controlled ozone-depleting substances (UNEP &amp;
                      WMO, 2022–2024).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7CC49E]" />
                    <span>
                      The <strong>Kigali Amendment</strong> accelerates the shift away from high-GWP
                      HFCs toward climate-friendly natural refrigerants and efficient cooling.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Greenhouse Gases: CO2 and Methane */}
              <div className="rounded-2xl border border-[#E89B43]/30 bg-[#071D2B]/75 p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E89B43]/20 text-[#E89B43]">
                    <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#E89B43] uppercase">
                      Global Warming · Cryosphere Melt
                    </p>
                    <h4 className="font-serif text-xl font-semibold text-[#F7FAFC]">
                      Greenhouse Gases: CO₂ &amp; Methane (CH₄)
                    </h4>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#F7FAFC]/80">
                  Unlike ozone depletion, global warming is overwhelmingly driven by greenhouse
                  gases trapping outgoing infrared heat in the lower atmosphere—directly pushing up
                  temperatures across the Karakoram and Himalayas.
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#F7FAFC]/85">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E89B43]" />
                    <span>
                      <strong>Carbon Dioxide (CO₂):</strong> Released by coal, oil, gas, and
                      deforestation; persists for centuries and sets long-term glacier survival.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E89B43]" />
                    <span>
                      <strong>Methane (CH₄):</strong> Emitted from fossil-fuel leaks, livestock, and
                      organic waste; far stronger heat-trapper in the short term, so rapid cuts slow
                      near-term warming fast.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
