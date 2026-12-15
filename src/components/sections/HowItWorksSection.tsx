import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2 } from 'lucide-react';
import { JOURNEY_STEPS } from '../../data/climateData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Reveal } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            end: 'center 55%',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      aria-labelledby="how-heading"
      className="relative scroll-mt-20 bg-[#071D2B] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#A8DADC] uppercase">
            05 · How It Works
          </p>
          <h2
            id="how-heading"
            className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#F7FAFC] sm:text-5xl"
          >
            Three deliberate steps from awareness to lasting impact.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#F7FAFC]/76">
            Meaningful climate action starts with clear evidence, grows through daily habits, and
            scales when communities act together.
          </p>
        </Reveal>

        <div className="relative mt-16">
          {/* Desktop Animated Connecting Line */}
          <div
            className="pointer-events-none absolute top-14 right-16 left-16 hidden h-[2px] bg-[#A8DADC]/15 lg:block"
            aria-hidden="true"
          >
            <div
              ref={lineRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#A8DADC] via-[#7CC49E] to-[#E89B43]"
            />
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {JOURNEY_STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.1}>
                <article className="glacier-glass relative flex h-full flex-col justify-between rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-1.5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#A8DADC]/40 bg-[#071D2B] font-serif text-lg font-semibold text-[#A8DADC]">
                        {step.number}
                      </span>
                      <span className="text-xs font-semibold tracking-[0.18em] text-[#E89B43] uppercase">
                        Step {idx + 1} of 3
                      </span>
                    </div>

                    <h3 className="mt-6 font-serif text-2xl font-semibold text-[#F7FAFC]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium tracking-wider text-[#A8DADC] uppercase">
                      {step.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#F7FAFC]/78">
                      {step.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-[#A8DADC]/15 pt-5">
                    {step.actions.map((act) => (
                      <li key={act} className="flex items-start gap-2.5 text-sm text-[#F7FAFC]/88">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#7CC49E]"
                          aria-hidden="true"
                        />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
