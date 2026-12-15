import { useState } from 'react';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { Reveal } from '../motion/MotionPrimitives';

const ACTION_GOALS = [
  {
    id: 'clean-energy',
    title: 'Cut Fossil-Fuel Footprint',
    detail: 'Shift transport, electricity, and household efficiency toward clean energy.',
  },
  {
    id: 'glof-awareness',
    title: 'Amplify Gilgit-Baltistan Awareness',
    detail: 'Share verified ICIMOD & UNDP glacier data with peers, schools, and policymakers.',
  },
  {
    id: 'cfc-free',
    title: 'Choose Climate-Friendly Cooling',
    detail: 'Maintain appliances properly and favor CFC-free, low-GWP cooling technologies.',
  },
  {
    id: 'restore-nature',
    title: 'Support Mountain Reforestation',
    detail: 'Back native slope-stabilizing tree planting and zero-waste mountain travel.',
  },
];

export function ImpactCTASection() {
  const [selectedGoals, setSelectedGoals] = useState<string[]>(['clean-energy', 'glof-awareness']);

  const toggleGoal = (id: string) => {
    setSelectedGoals((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="take-action"
      aria-labelledby="cta-heading"
      className="relative scroll-mt-20 overflow-hidden bg-[#071D2B] py-24 lg:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(49, 92, 69, 0.42) 0%, rgba(22, 75, 96, 0.25) 42%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] border border-[#A8DADC]/25 bg-gradient-to-br from-[#164B60]/50 via-[#0C2B3B] to-[#071D2B] p-8 shadow-2xl shadow-black/40 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#7CC49E]/40 bg-[#315C45]/30 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#A8DADC] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#E89B43]" aria-hidden="true" />
                <span>Collective Environmental Action</span>
              </div>

              <h2
                id="cta-heading"
                className="mt-6 font-serif text-3xl font-semibold leading-tight text-[#F7FAFC] sm:text-5xl lg:text-6xl"
              >
                THE FUTURE OF OUR MOUNTAINS IS IN OUR HANDS.
              </h2>

              <p className="mt-6 text-base leading-relaxed text-[#F7FAFC]/82 sm:text-lg">
                Every fraction of a degree avoided preserves Himalayan ice, reduces GLOF risks for
                Gilgit-Baltistan’s valleys, and safeguards freshwater for generations. Select the
                commitments you want to champion today:
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {ACTION_GOALS.map((goal) => {
                const active = selectedGoals.includes(goal.id);
                return (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => toggleGoal(goal.id)}
                    aria-pressed={active}
                    className={`flex items-start gap-4 rounded-2xl border p-5 text-left transition-all ${
                      active
                        ? 'border-[#7CC49E] bg-[#315C45]/30 shadow-md shadow-black/20'
                        : 'border-[#A8DADC]/18 bg-[#071D2B]/65 hover:border-[#A8DADC]/40'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        active
                          ? 'border-[#7CC49E] bg-[#7CC49E] text-[#071D2B]'
                          : 'border-[#A8DADC]/40 bg-transparent text-transparent'
                      }`}
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-[#F7FAFC]">{goal.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#F7FAFC]/75">
                        {goal.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#A8DADC]/18 pt-8 sm:flex-row">
              <p className="text-sm text-[#A8DADC]">
                <strong>{selectedGoals.length}</strong> of {ACTION_GOALS.length} climate commitments
                selected for your personal action focus.
              </p>
              <a
                href="#stay-informed"
                className="inline-flex items-center gap-2 rounded-full bg-[#E89B43] px-7 py-3.5 text-sm font-semibold text-[#071D2B] transition-all hover:bg-[#f0aa58] hover:shadow-lg hover:shadow-[#E89B43]/25"
              >
                <span>Stay Informed &amp; Involved</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
