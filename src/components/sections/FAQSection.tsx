import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/climateData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Reveal } from '../motion/MotionPrimitives';

export function FAQSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-20 bg-[#04121B] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#A8DADC] uppercase">
            07 · Frequently Asked Questions
          </p>
          <h2
            id="faq-heading"
            className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#F7FAFC] sm:text-5xl"
          >
            Clear answers to essential climate questions.
          </h2>
        </Reveal>

        <div className="mt-14 space-y-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-[#A8DADC]/45 bg-[#164B60]/35'
                    : 'border-[#A8DADC]/15 bg-[#071D2B]/80 hover:border-[#A8DADC]/30'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-serif text-lg font-semibold text-[#F7FAFC] sm:text-xl">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#A8DADC] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={reducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.28, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#A8DADC]/15 px-6 pb-6 pt-4">
                        <p className="text-sm leading-relaxed text-[#F7FAFC]/82 sm:text-base">
                          {item.answer}
                        </p>
                        {item.sourceNote && (
                          <p className="mt-3 text-xs font-medium text-[#A8DADC]/80">
                            {item.sourceNote}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
