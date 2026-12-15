import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const GlacierHeroCanvas = lazy(() =>
  import('../three/GlacierHeroCanvas').then((mod) => ({ default: mod.GlacierHeroCanvas }))
);

const HEADLINE_LINE_1 = ['WHEN', 'THE', 'ICE', 'MELTS,'];
const HEADLINE_LINE_2 = ['OUR', 'FUTURE', 'FLOWS', 'AWAY.'];
const HERO_SUBTITLE =
  'The Himalayas are changing. From melting glaciers to devastating floods, climate change is threatening communities, ecosystems, and livelihoods in Gilgit-Baltistan.';

interface HeroSlide {
  id: string;
  label: string;
  src: string;
  panX: [number, number];
  panY: [number, number];
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'glacier',
    label: 'Himalayan Glaciers',
    src: '/images/hero-glacier.jpg',
    panX: [0, -14],
    panY: [0, -8],
  },
  {
    id: 'flood',
    label: 'Glacial Outburst Flood (GLOF)',
    src: '/images/hero-flood.jpg',
    panX: [-12, 10],
    panY: [4, -6],
  },
  {
    id: 'cloudburst',
    label: 'Extreme Cloudburst',
    src: '/images/hero-cloudburst.jpg',
    panX: [10, -10],
    panY: [-6, 6],
  },
  {
    id: 'warming',
    label: 'Global Warming & Ice Melt',
    src: '/images/hero-warming.jpg',
    panX: [-8, 12],
    panY: [0, -8],
  },
  {
    id: 'solar',
    label: 'Solar Energy Solution',
    src: '/images/solutions-renewable.jpg',
    panX: [12, -8],
    panY: [4, -4],
  },
];

const SLIDE_INTERVAL_MS = 3800;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const mistRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const [activeSlide, setActiveSlide] = useState(0);
  const [typedCount, setTypedCount] = useState<number>(() =>
    reducedMotion ? HERO_SUBTITLE.length : 0
  );

  // Preload all hero background scenes for seamless crossfades
  useEffect(() => {
    HERO_SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.src;
    });
  }, []);

  // Cycle background climate scenes every 3.8 seconds
  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  // Typewriter effect for supporting lines
  useEffect(() => {
    if (reducedMotion) {
      setTypedCount(HERO_SUBTITLE.length);
      return;
    }

    setTypedCount(0);
    let intervalId: number | undefined;
    const startTimeout = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setTypedCount((prev) => {
          if (prev >= HERO_SUBTITLE.length) {
            if (intervalId !== undefined) window.clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, 28);
    }, 850);

    return () => {
      window.clearTimeout(startTimeout);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [reducedMotion]);

  // GSAP scroll parallax on background container
  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 16,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (mistRef.current) {
        gsap.to(mistRef.current, {
          xPercent: -5,
          opacity: 0.34,
          duration: 14,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#071D2B] pt-24 pb-24"
    >
      {/* Animated Multi-Scene Climate Background (Glacier -> Flood -> Cloudburst -> Global Warming -> Solar Solution) */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden will-change-transform"
        aria-hidden="true"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide.id}
            initial={
              reducedMotion
                ? { opacity: 1 }
                : {
                    opacity: 0,
                    scale: 1.02,
                    x: currentSlide.panX[0],
                    y: currentSlide.panY[0],
                  }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    scale: 1.1,
                    x: currentSlide.panX[1],
                    y: currentSlide.panY[1],
                  }
            }
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{
              opacity: { duration: 1.05, ease: 'easeInOut' },
              scale: { duration: SLIDE_INTERVAL_MS / 1000 + 1.1, ease: 'linear' },
              x: { duration: SLIDE_INTERVAL_MS / 1000 + 1.1, ease: 'linear' },
              y: { duration: SLIDE_INTERVAL_MS / 1000 + 1.1, ease: 'linear' },
            }}
            className="absolute inset-0"
          >
            <img
              src={currentSlide.src}
              alt=""
              className="h-full w-full object-cover object-center brightness-110 contrast-105 saturate-110"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Subtle Atmospheric Mist */}
      <div
        ref={mistRef}
        className="pointer-events-none absolute inset-0 z-[5] opacity-22"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 25% 75%, rgba(168,218,220,0.18) 0%, transparent 50%), radial-gradient(circle at 80% 30%, rgba(168,218,220,0.14) 0%, transparent 50%)',
        }}
      />

      {/* Light Scrim Preserving Full Background Clarity & Crisp Text Readability */}
      <div
        className="hero-vignette pointer-events-none absolute inset-0 z-[8]"
        aria-hidden="true"
      />

      {/* Three.js 3D Floating Ice Particles & Crystals */}
      <Suspense fallback={null}>
        <GlacierHeroCanvas />
      </Suspense>

      {/* Centralized & Animated Hero Editorial Content */}
      <div className="relative z-20 mx-auto w-full max-w-5xl px-6 text-center lg:px-8">
        <div className="mx-auto flex flex-col items-center">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-[#A8DADC]/45 bg-[#071D2B]/60 px-4 py-2 text-xs font-medium tracking-[0.2em] text-[#F7FAFC] uppercase shadow-lg shadow-black/25 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#E89B43]" aria-hidden="true" />
            <span>Gilgit-Baltistan, Pakistan · The Third Pole</span>
          </motion.div>

          <h1 className="mt-8 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#F7FAFC] drop-shadow-[0_4px_26px_rgba(7,29,43,0.92)] sm:text-6xl lg:text-7xl">
            <span className="flex flex-wrap justify-center gap-x-3 gap-y-1 sm:gap-x-4">
              {HEADLINE_LINE_1.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={reducedMotion ? false : { opacity: 0, y: 36, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.75,
                    delay: 0.12 + idx * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <span className="mt-2 flex flex-wrap justify-center gap-x-3 gap-y-1 sm:gap-x-4">
              {HEADLINE_LINE_2.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={reducedMotion ? false : { opacity: 0, y: 36, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.8,
                    delay: 0.5 + idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="animate-text-flow inline-block bg-gradient-to-r from-[#A8DADC] via-[#F7FAFC] to-[#E89B43] bg-clip-text text-transparent"
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto mt-8 max-w-2xl rounded-2xl bg-[#071D2B]/42 px-5 py-3 text-lg leading-relaxed text-[#F7FAFC] drop-shadow-[0_2px_12px_rgba(7,29,43,0.95)] backdrop-blur-[3px] sm:text-xl"
          >
            <span className="sr-only">{HERO_SUBTITLE}</span>
            <span aria-hidden="true" className="invisible block select-none">
              {HERO_SUBTITLE}
            </span>
            <span aria-hidden="true" className="absolute inset-0 px-5 py-3">
              {HERO_SUBTITLE.slice(0, typedCount)}
              {!reducedMotion && (
                <span
                  className={`ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.12em] bg-[#A8DADC] ${
                    typedCount < HERO_SUBTITLE.length ? 'animate-pulse' : 'animate-pulse opacity-70'
                  }`}
                />
              )}
            </span>
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href="#crisis"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E89B43] px-8 py-4 text-base font-semibold text-[#071D2B] shadow-xl shadow-black/35 transition-all hover:-translate-y-0.5 hover:bg-[#f0aa58]"
            >
              <span>Explore the Crisis</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#solutions"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#F7FAFC]/60 bg-[#071D2B]/60 px-8 py-4 text-base font-semibold text-[#F7FAFC] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#A8DADC] hover:bg-[#164B60]/75"
            >
              <span>Be Part of the Solution</span>
            </a>
          </motion.div>

          {/* Grounded Context Strip */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 1.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-14 grid w-full max-w-3xl grid-cols-1 gap-4 rounded-2xl border border-[#A8DADC]/30 bg-[#071D2B]/60 p-6 backdrop-blur-md sm:grid-cols-3"
          >
            <div>
              <p className="font-serif text-2xl font-semibold text-[#A8DADC]">7,000+</p>
              <p className="mt-1 text-xs leading-relaxed text-[#F7FAFC]/88">
                Glaciers across Northern Pakistan’s Karakoram &amp; Himalayas
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-[#E89B43]">33 Hazardous</p>
              <p className="mt-1 text-xs leading-relaxed text-[#F7FAFC]/88">
                Glacial lakes identified at acute GLOF risk (UNDP GLOF-II)
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-[#F7FAFC]">~2 Billion</p>
              <p className="mt-1 text-xs leading-relaxed text-[#F7FAFC]/88">
                People linked to Hindu Kush Himalaya river basins (ICIMOD 2023)
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Live Climate Scene Indicator & Selector */}
      <div
        className="absolute right-6 bottom-7 z-20 hidden items-center gap-3 rounded-full border border-[#A8DADC]/30 bg-[#071D2B]/70 px-4 py-2 backdrop-blur-md md:flex"
        aria-label="Hero background scene selector"
      >
        <span className="text-[11px] font-medium tracking-[0.14em] text-[#A8DADC] uppercase">
          {currentSlide.label}
        </span>
        <div className="flex items-center gap-1.5">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Show ${slide.label} background scene`}
              aria-pressed={idx === activeSlide}
              className={`h-2 rounded-full transition-all ${
                idx === activeSlide ? 'w-6 bg-[#E89B43]' : 'w-2 bg-[#F7FAFC]/45 hover:bg-[#A8DADC]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Scroll Down Cue */}
      <a
        href="#crisis"
        className="animate-glacier-shimmer absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 text-xs tracking-[0.22em] text-[#F7FAFC]/90 uppercase drop-shadow transition-colors hover:text-[#A8DADC]"
        aria-label="Scroll to The Climate Crisis section"
      >
        <span>Scroll</span>
        <ArrowDown className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
}
