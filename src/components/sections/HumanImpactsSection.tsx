import { useState } from 'react';
import { Trees, TrendingDown, Wheat, Droplet, Home, HeartPulse, ArrowUpRight } from 'lucide-react';
import { HUMAN_IMPACTS, type HumanImpact } from '../../data/climateData';
import { Reveal } from '../motion/MotionPrimitives';

function ImpactIcon({ icon }: { icon: HumanImpact['icon'] }) {
  const cls = 'h-6 w-6';
  switch (icon) {
    case 'trees':
      return <Trees className={cls} aria-hidden="true" />;
    case 'trending-down':
      return <TrendingDown className={cls} aria-hidden="true" />;
    case 'wheat':
      return <Wheat className={cls} aria-hidden="true" />;
    case 'droplet':
      return <Droplet className={cls} aria-hidden="true" />;
    case 'home':
      return <Home className={cls} aria-hidden="true" />;
    case 'heart-pulse':
      return <HeartPulse className={cls} aria-hidden="true" />;
  }
}

export function HumanImpactsSection() {
  const [activeId, setActiveId] = useState<string>(HUMAN_IMPACTS[0].id);

  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="relative scroll-mt-20 bg-[#071D2B] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#E89B43] uppercase">
            03 · How Climate Change Affects Us
          </p>
          <h2
            id="impact-heading"
            className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#F7FAFC] sm:text-5xl"
          >
            Six human dimensions of a warming mountain world.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#F7FAFC]/78 sm:text-lg">
            Glacier loss is not an abstract meteorological trend—it ripples through soil, drinking
            water, livelihoods, family stability, and mental well-being.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HUMAN_IMPACTS.map((item, idx) => {
            const isSelected = activeId === item.id;
            return (
              <Reveal key={item.id} delay={idx * 0.06}>
                <button
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  aria-pressed={isSelected}
                  className={`group flex h-full w-full flex-col justify-between rounded-2xl border p-7 text-left transition-all duration-300 ${
                    isSelected
                      ? 'border-[#A8DADC]/55 bg-gradient-to-br from-[#164B60]/60 to-[#071D2B]/90 shadow-xl shadow-black/30'
                      : 'border-[#A8DADC]/15 bg-[#164B60]/20 hover:-translate-y-1 hover:border-[#A8DADC]/35 hover:bg-[#164B60]/35'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-colors ${
                          isSelected
                            ? 'border-[#A8DADC] bg-[#A8DADC] text-[#071D2B]'
                            : 'border-[#A8DADC]/25 bg-[#071D2B]/70 text-[#A8DADC] group-hover:border-[#A8DADC]/50'
                        }`}
                      >
                        <ImpactIcon icon={item.icon} />
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 transition-transform ${
                          isSelected
                            ? 'rotate-45 text-[#E89B43]'
                            : 'text-[#A8DADC]/50 group-hover:text-[#A8DADC]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-6 font-serif text-2xl font-semibold text-[#F7FAFC]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium tracking-wider text-[#A8DADC] uppercase">
                      {item.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#F7FAFC]/78">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#A8DADC]/15 pt-4">
                    <p className="text-xs font-semibold tracking-wider text-[#E89B43] uppercase">
                      On the Ground
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#F7FAFC]/90">
                      {item.realWorldEffect}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
