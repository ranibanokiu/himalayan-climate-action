import { Mountain, ExternalLink, Mail, Globe, Compass } from 'lucide-react';
import { NAV_LINKS } from '../../data/climateData';

const CLIMATE_RESOURCES = [
  {
    label: 'ICIMOD — Hindu Kush Himalaya (HI-WISE 2023)',
    href: 'https://www.icimod.org',
  },
  {
    label: 'UNDP Pakistan — GLOF-II Risk Reduction',
    href: 'https://www.undp.org/pakistan',
  },
  {
    label: 'IPCC — Sixth Assessment Report (AR6)',
    href: 'https://www.ipcc.ch',
  },
  {
    label: 'UNEP — Montreal Protocol & Ozone Action',
    href: 'https://ozone.unep.org',
  },
  {
    label: 'WMO — State of the Global Climate',
    href: 'https://wmo.int',
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[#A8DADC]/15 bg-[#04121B] pt-16 pb-12 text-[#F7FAFC]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#A8DADC]/30 bg-[#164B60]/50 text-[#A8DADC]">
                <Mountain className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-serif text-base font-semibold tracking-[0.12em]">
                HIMALAYAN CLIMATE ACTION
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F7FAFC]/72">
              An educational climate-awareness initiative spotlighting the Karakoram and Himalayan
              glaciers of Gilgit-Baltistan, Pakistan—and why protecting the Third Pole safeguards
              water, ecosystems, and futures worldwide.
            </p>
            <div className="mt-6 rounded-xl border border-[#315C45]/50 bg-[#315C45]/18 p-4 text-xs leading-relaxed text-[#A8DADC]">
              Every glacier preserved in the Karakoram protects downstream rivers, alpine
              biodiversity, and millions of mountain livelihoods.
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-[#A8DADC] uppercase">
              Explore
            </h2>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#F7FAFC]/75 transition-colors hover:text-[#A8DADC]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faq"
                  className="text-sm text-[#F7FAFC]/75 transition-colors hover:text-[#A8DADC]"
                >
                  Climate FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-[#A8DADC] uppercase">
              Verified Climate Resources
            </h2>
            <ul className="mt-4 space-y-3">
              {CLIMATE_RESOURCES.map((res) => (
                <li key={res.href}>
                  <a
                    href={res.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-sm text-[#F7FAFC]/75 transition-colors hover:text-[#A8DADC]"
                  >
                    <span>{res.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-[#A8DADC] uppercase">
              Connect
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#F7FAFC]/75">
              <li>
                <a
                  href="#stay-informed"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#A8DADC]"
                >
                  <Mail className="h-4 w-4 text-[#A8DADC]" aria-hidden="true" />
                  Newsletter Preview
                </a>
              </li>
              <li>
                <a
                  href="#gilgit-baltistan"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#A8DADC]"
                >
                  <Compass className="h-4 w-4 text-[#A8DADC]" aria-hidden="true" />
                  Gilgit-Baltistan Map
                </a>
              </li>
              <li>
                <a
                  href="#solutions"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#A8DADC]"
                >
                  <Globe className="h-4 w-4 text-[#A8DADC]" aria-hidden="true" />
                  Global Climate Action
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#A8DADC]/12 pt-8 text-xs text-[#F7FAFC]/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Himalayan Climate Action. Educational awareness project
            dedicated to Gilgit-Baltistan and the Third Pole.
          </p>
          <p>Science-first · Reduced-motion accessible · Zero fabricated metrics</p>
        </div>
      </div>
    </footer>
  );
}
