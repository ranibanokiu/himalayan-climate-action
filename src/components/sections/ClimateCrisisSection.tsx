import { useState } from 'react';
import {
  Thermometer,
  Mountain,
  Waves,
  CloudRain,
  Droplets,
  ExternalLink,
  ChevronDown,
} from 'lucide-react';
import { CRISIS_PILLARS, CRISIS_STATS, type CrisisPillar } from '../../data/climateData';
import { AnimatedCounter, Reveal } from '../motion/MotionPrimitives';

function PillarIcon({ icon }: { icon: CrisisPillar['icon'] }) {
  const cls = 'h-5 w-5';
  switch (icon) {
    case 'thermometer':
      return <Thermometer className={cls} aria-hidden="true" />;
    case 'mountain':
      return <Mountain className={cls} aria-hidden="true" />;
    case 'waves':
      return <Waves className={cls} aria-hidden="true" />;
    case 'cloud-rain':
      return <CloudRain className={cls} aria-hidden="true" />;
    case 'droplets':
      return <Droplets className={cls} aria-hidden="true" />;
  }
}

export function ClimateCrisisSection() {
  const [expandedId, setExpandedId] = useState<string>(CRISIS_PILLARS[0].id);

  return (
    <section
      id="crisis"
      aria-labelledby="crisis-heading"
      className="relative scroll-mt-20 bg-[#071D2B] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#E89B43] uppercase">
            01 · The Climate Crisis
          </p>
          <h2
            id="crisis-heading"
            className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#F7FAFC] sm:text-5xl"
          >
            The Third Pole is warming faster than the world can afford.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#F7FAFC]/78 sm:text-lg">
            What happens in the high peaks of the Himalayas and Karakoram does not stay in the
            mountains. Verified scientific observations show an accelerating cryosphere emergency
            reshaping freshwater, weather, and human safety across Asia.
          </p>
        </Reveal>

        {/* Verified Animated Statistics Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CRISIS_STATS.map((stat, idx) => {
            const accentColor =
              stat.tone === 'warning'
                ? 'text-[#E89B43]'
                : stat.tone === 'forest'
                  ? 'text-[#7CC49E]'
                  : 'text-[#A8DADC]';

            return (
              <Reveal key={stat.id} delay={idx * 0.08}>
                <article className="glacier-glass flex h-full flex-col justify-between rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
                  <div>
                    <p className={`font-serif text-4xl font-semibold sm:text-5xl ${accentColor}`}>
                      <AnimatedCounter
                        value={stat.value}
                        prefix={stat.prefix}
                        suffix={stat.suffix}
                        decimals={stat.decimals}
                      />
                    </p>
                    <h3 className="mt-4 font-sans text-base font-semibold text-[#F7FAFC]">
                      {stat.label}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#F7FAFC]/74">{stat.detail}</p>
                  </div>

                  <div className="mt-6 border-t border-[#A8DADC]/15 pt-4">
                    <a
                      href={stat.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A8DADC] transition-colors hover:text-[#F7FAFC]"
                    >
                      <span>
                        {stat.source} ({stat.year})
                      </span>
                      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive Crisis Drivers */}
        <div className="mt-20">
          <Reveal className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#F7FAFC] sm:text-3xl">
                Five Interlocking Signals of Mountain Warming
              </h3>
              <p className="mt-2 text-sm text-[#F7FAFC]/70">
                Select any driver to examine the physical mechanism and cited evidence.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CRISIS_PILLARS.map((pillar, idx) => {
              const isOpen = expandedId === pillar.id;
              return (
                <Reveal key={pillar.id} delay={idx * 0.06}>
                  <div
                    className={`h-full rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? 'border-[#A8DADC]/50 bg-[#164B60]/45 shadow-lg shadow-black/25'
                        : 'border-[#A8DADC]/15 bg-[#164B60]/20 hover:border-[#A8DADC]/35'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? '' : pillar.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 p-6 text-left"
                    >
                      <div className="flex items-start gap-4">
                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#A8DADC]/25 bg-[#071D2B]/70 text-[#A8DADC]">
                          <PillarIcon icon={pillar.icon} />
                        </span>
                        <div>
                          <span className="text-xs font-medium tracking-wider text-[#E89B43] uppercase">
                            {pillar.metric}
                          </span>
                          <h4 className="mt-1 font-serif text-xl font-semibold text-[#F7FAFC]">
                            {pillar.title}
                          </h4>
                        </div>
                      </div>
                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 text-[#A8DADC] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div className="px-6 pb-6">
                      <p className="text-sm leading-relaxed text-[#F7FAFC]/80">{pillar.summary}</p>
                      {isOpen && (
                        <div className="mt-4 border-t border-[#A8DADC]/15 pt-4">
                          <p className="text-sm leading-relaxed text-[#A8DADC]/95">
                            {pillar.detail}
                          </p>
                          <p className="mt-3 text-xs font-medium text-[#F7FAFC]/60">
                            Source: {pillar.source} ({pillar.year})
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
