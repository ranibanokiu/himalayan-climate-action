import { Quote, Info } from 'lucide-react';
import { ILLUSTRATIVE_VOICES } from '../../data/climateData';
import { Reveal } from '../motion/MotionPrimitives';

export function CommunityVoicesSection() {
  return (
    <section
      id="community-voices"
      aria-labelledby="voices-heading"
      className="relative scroll-mt-20 bg-gradient-to-b from-[#071D2B] via-[#0A2535] to-[#071D2B] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#A8DADC] uppercase">
              06 · Community Perspectives
            </p>
            <h2
              id="voices-heading"
              className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#F7FAFC] sm:text-5xl"
            >
              Voices shaped by mountain ice and valley resilience.
            </h2>
          </div>

          <div
            role="note"
            className="flex max-w-md items-start gap-3 rounded-2xl border border-[#E89B43]/35 bg-[#E89B43]/10 p-4 text-xs leading-relaxed text-[#F7FAFC]/85"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E89B43]" aria-hidden="true" />
            <p>
              <strong>Transparency Notice:</strong> The perspectives below are clearly labeled{' '}
              <em>illustrative sample testimonials</em> reflecting documented Gilgit-Baltistan
              challenges until permission-based local interviews are published. No real individuals
              are impersonated.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {ILLUSTRATIVE_VOICES.map((voice, idx) => (
            <Reveal key={voice.id} delay={idx * 0.08}>
              <figure className="glacier-glass flex h-full flex-col justify-between rounded-3xl p-8">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Quote className="h-7 w-7 text-[#A8DADC]/70" aria-hidden="true" />
                    <span className="rounded-full border border-[#A8DADC]/25 bg-[#071D2B]/70 px-3 py-1 text-[11px] font-medium text-[#A8DADC]">
                      Illustrative Sample
                    </span>
                  </div>

                  <blockquote className="mt-6 font-serif text-lg leading-relaxed text-[#F7FAFC]/92">
                    “{voice.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-8 border-t border-[#A8DADC]/15 pt-5">
                  <p className="text-sm font-semibold text-[#F7FAFC]">{voice.personaRole}</p>
                  <p className="mt-0.5 text-xs font-medium tracking-wider text-[#E89B43] uppercase">
                    {voice.location}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#F7FAFC]/62">{voice.context}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
