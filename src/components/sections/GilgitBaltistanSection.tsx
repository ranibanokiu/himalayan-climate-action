import { useState } from 'react';
import { MapPin, AlertTriangle, Mountain, Waves, Compass } from 'lucide-react';
import { GB_HOTSPOTS } from '../../data/climateData';
import { Reveal } from '../motion/MotionPrimitives';

export function GilgitBaltistanSection() {
  const [selectedId, setSelectedId] = useState<string>(GB_HOTSPOTS[2].id);
  const active = GB_HOTSPOTS.find((h) => h.id === selectedId) ?? GB_HOTSPOTS[0];

  return (
    <section
      id="gilgit-baltistan"
      aria-labelledby="gb-heading"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#071D2B] via-[#0B283A] to-[#071D2B] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#A8DADC] uppercase">
            02 · Gilgit-Baltistan: On the Frontline
          </p>
          <h2
            id="gb-heading"
            className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#F7FAFC] sm:text-5xl"
          >
            Where towering Karakoram ice meets fragile mountain valleys.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#F7FAFC]/80 sm:text-lg">
            Nestled where the Karakoram, Himalaya, and Hindu Kush converge, Gilgit-Baltistan
            contributes almost nothing to global emissions—yet bears the sharpest edge of climate
            disruption. From Baltoro Glacier to Attabad Lake and the valleys of Hunza and Skardu,
            glacial floods threaten roads, bridges, orchards, homes, tourism, and peace of mind.
          </p>
        </Reveal>

        {/* Interactive Karakoram & Gilgit-Baltistan Glacier Map + Story Panel */}
        <div className="mt-16 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="glacier-glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#A8DADC] uppercase">
                  <Compass className="h-4 w-4 text-[#E89B43]" aria-hidden="true" />
                  <span>Interactive Karakoram &amp; Gilgit-Baltistan Cryosphere Map</span>
                </div>
                <span className="rounded-full border border-[#E89B43]/35 bg-[#E89B43]/15 px-3 py-1 text-xs font-medium text-[#E89B43]">
                  Select a glacier or valley
                </span>
              </div>

              {/* Stylized Topographic SVG Map */}
              <div className="relative mt-6 aspect-[16/11] w-full overflow-hidden rounded-2xl border border-[#A8DADC]/20 bg-[#061824]">
                <svg
                  viewBox="0 0 100 72"
                  className="h-full w-full"
                  role="img"
                  aria-label="Schematic topographic map of Gilgit-Baltistan showing Baltoro Glacier, Attabad Lake, Shisper Glacier, Passu Glacier, and Skardu"
                >
                  <defs>
                    <radialGradient id="gbGlow" cx="55%" cy="40%" r="60%">
                      <stop offset="0%" stopColor="#164B60" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#061824" stopOpacity="0.95" />
                    </radialGradient>
                  </defs>
                  <rect width="100" height="72" fill="url(#gbGlow)" />

                  {/* Subtle Elevation Contours */}
                  <g fill="none" stroke="#A8DADC" strokeOpacity="0.14" strokeWidth="0.3">
                    <path d="M5,58 Q25,42 48,46 T96,30" />
                    <path d="M2,44 Q28,28 54,32 T98,18" />
                    <path d="M10,66 Q38,54 66,58 T95,48" />
                    <path d="M14,26 Q42,10 68,20 T94,10" />
                  </g>

                  {/* Indus & Hunza River Corridors */}
                  <path
                    d="M36,12 C42,20 45,26 42,36 C38,44 48,54 64,66 C74,62 84,54 94,46"
                    fill="none"
                    stroke="#A8DADC"
                    strokeOpacity="0.45"
                    strokeWidth="0.9"
                    strokeDasharray="1.8 1.2"
                  />

                  {/* Mountain Ridge Silhouettes */}
                  <path
                    d="M8,64 L22,42 L34,52 L50,24 L62,38 L78,18 L92,48"
                    fill="none"
                    stroke="#F7FAFC"
                    strokeOpacity="0.18"
                    strokeWidth="0.5"
                  />

                  {/* Region Watermarks */}
                  <text
                    x="12"
                    y="15"
                    fill="#A8DADC"
                    fillOpacity="0.35"
                    fontSize="2.7"
                    letterSpacing="0.5"
                  >
                    HINDU KUSH
                  </text>
                  <text
                    x="60"
                    y="14"
                    fill="#A8DADC"
                    fillOpacity="0.42"
                    fontSize="3"
                    letterSpacing="0.6"
                  >
                    KARAKORAM RANGE
                  </text>
                  <text
                    x="68"
                    y="69"
                    fill="#A8DADC"
                    fillOpacity="0.35"
                    fontSize="2.6"
                    letterSpacing="0.5"
                  >
                    INDUS BASIN
                  </text>
                </svg>

                {/* Interactive Hotspot Pins */}
                {GB_HOTSPOTS.map((spot) => {
                  const isSelected = spot.id === active.id;
                  const isWarning = spot.status === 'Critical GLOF Risk';
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setSelectedId(spot.id)}
                      style={{
                        left: `${spot.coordinates.x}%`,
                        top: `${(spot.coordinates.y / 72) * 100}%`,
                      }}
                      className={`group absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all focus-visible:ring-2 focus-visible:ring-[#A8DADC] ${
                        isSelected ? 'z-20 scale-110' : 'z-10 hover:scale-105'
                      }`}
                      aria-pressed={isSelected}
                      aria-label={`Inspect ${spot.name}, ${spot.region}`}
                    >
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full border shadow-lg ${
                          isSelected
                            ? isWarning
                              ? 'border-[#F7FAFC] bg-[#E89B43] text-[#071D2B]'
                              : 'border-[#F7FAFC] bg-[#A8DADC] text-[#071D2B]'
                            : isWarning
                              ? 'border-[#E89B43]/70 bg-[#071D2B]/90 text-[#E89B43]'
                              : 'border-[#A8DADC]/60 bg-[#071D2B]/90 text-[#A8DADC]'
                        }`}
                      >
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span
                        className={`pointer-events-none absolute top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-medium shadow-md ${
                          isSelected
                            ? 'bg-[#F7FAFC] text-[#071D2B]'
                            : 'bg-[#071D2B]/90 text-[#F7FAFC]/90'
                        }`}
                      >
                        {spot.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Quick Hotspot Selector Pills for Keyboard & Mobile Convenience */}
              <div className="mt-5 flex flex-wrap gap-2">
                {GB_HOTSPOTS.map((spot) => (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedId(spot.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      spot.id === active.id
                        ? 'bg-[#A8DADC] text-[#071D2B]'
                        : 'border border-[#A8DADC]/20 bg-[#071D2B]/60 text-[#F7FAFC]/80 hover:border-[#A8DADC]/50'
                    }`}
                  >
                    {spot.name}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Active Hotspot Documentary Dossier */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="glacier-glass flex h-full flex-col justify-between rounded-3xl p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                      active.status === 'Critical GLOF Risk'
                        ? 'bg-[#E89B43]/20 text-[#E89B43]'
                        : 'bg-[#A8DADC]/18 text-[#A8DADC]'
                    }`}
                  >
                    {active.status === 'Critical GLOF Risk' ? (
                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Mountain className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {active.status}
                  </span>
                  <span className="text-xs font-medium text-[#A8DADC]/80">
                    Elevation: {active.elevation}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-3xl font-semibold text-[#F7FAFC]">
                  {active.name}
                </h3>
                <p className="mt-1 text-xs font-medium tracking-[0.16em] text-[#A8DADC] uppercase">
                  {active.region}
                </p>

                <p className="mt-5 font-serif text-lg text-[#F7FAFC]/95">{active.headline}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#F7FAFC]/78">{active.story}</p>

                <div className="mt-6 rounded-2xl border border-[#E89B43]/25 bg-[#071D2B]/65 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#E89B43] uppercase">
                    <Waves className="h-4 w-4" aria-hidden="true" />
                    <span>Community &amp; Infrastructure Consequence</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#F7FAFC]/85">
                    {active.impactSummary}
                  </p>
                </div>
              </div>

              <p className="mt-6 border-t border-[#A8DADC]/15 pt-4 text-xs text-[#F7FAFC]/58">
                Reference: {active.citation}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Cinematic Documentary Photography Diptych */}
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          <Reveal>
            <figure className="group overflow-hidden rounded-3xl border border-[#A8DADC]/20 bg-[#071D2B]/70">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/images/attabad-lake.jpg"
                  alt="Aerial view of turquoise glacial water in Attabad Lake winding through steep Karakoram cliffs in Hunza Valley, Gilgit-Baltistan"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="p-6">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#A8DADC] uppercase">
                  Attabad Lake · Upper Hunza
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#F7FAFC]/78">
                  Born from the catastrophic 2010 landslide that submerged villages and the
                  Karakoram Highway, Attabad Lake illustrates how mountain hazards permanently
                  reshape geography, mobility, and local economies.
                </p>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.1}>
            <figure className="group overflow-hidden rounded-3xl border border-[#A8DADC]/20 bg-[#071D2B]/70">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/images/glof-valley.jpg"
                  alt="High-altitude Gilgit-Baltistan mountain village and terraced fields beside a glacial meltwater river beneath a hanging glacier"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="p-6">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#E89B43] uppercase">
                  Downstream Valleys · GLOF Exposure
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#F7FAFC]/78">
                  Terraced orchards, stone homes, micro-hydro stations, and vital bridges sit along
                  narrow meltwater corridors—leaving an estimated 7.1 million people in northern
                  Pakistan vulnerable to glacial floods (UNDP Pakistan).
                </p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
