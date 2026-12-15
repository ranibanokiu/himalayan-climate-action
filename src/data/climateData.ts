export interface VerifiedStat {
  id: string;
  value: number;
  prefix?: string;
  suffix: string;
  decimals?: number;
  label: string;
  detail: string;
  source: string;
  year: string;
  url: string;
  tone: 'ice' | 'warning' | 'forest';
}

export interface CrisisPillar {
  id: string;
  title: string;
  metric: string;
  summary: string;
  detail: string;
  source: string;
  year: string;
  icon: 'thermometer' | 'mountain' | 'waves' | 'cloud-rain' | 'droplets';
}

export interface GBHotspot {
  id: string;
  name: string;
  region: string;
  coordinates: { x: number; y: number };
  elevation: string;
  status: 'Critical GLOF Risk' | 'Active Retreat' | 'Historic Dam' | 'Watershed Lifeline';
  headline: string;
  story: string;
  impactSummary: string;
  citation: string;
}

export interface HumanImpact {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  realWorldEffect: string;
  icon: 'trees' | 'trending-down' | 'wheat' | 'droplet' | 'home' | 'heart-pulse';
}

export interface SolutionItem {
  id: string;
  title: string;
  category: 'Energy & Emissions' | 'Ecosystems & Waste' | 'Mountain Resilience';
  description: string;
  actionTip: string;
  icon:
    | 'flame'
    | 'sun'
    | 'zap'
    | 'wind'
    | 'tree-pine'
    | 'sprout'
    | 'recycle'
    | 'mountain-snow'
    | 'radio'
    | 'shield-check';
}

export interface JourneyStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  actions: string[];
}

export interface IllustrativeVoice {
  id: string;
  personaRole: string;
  location: string;
  quote: string;
  context: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  sourceNote?: string;
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'The Crisis', href: '#crisis' },
  { label: 'Our Impact', href: '#impact' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Take Action', href: '#take-action' },
] as const;

export const CRISIS_STATS: VerifiedStat[] = [
  {
    id: 'global-temp',
    value: 1.55,
    prefix: '+',
    suffix: '°C',
    decimals: 2,
    label: '2024 Global Warming Anomaly',
    detail:
      '2024 became the warmest year on record at 1.55°C (±0.13°C) above the 1850–1900 pre-industrial baseline.',
    source: 'World Meteorological Organization (WMO)',
    year: '2025',
    url: 'https://wmo.int',
    tone: 'warning',
  },
  {
    id: 'glacier-melt',
    value: 65,
    suffix: '%',
    decimals: 0,
    label: 'Faster Himalayan Glacier Loss',
    detail:
      'Hindu Kush Himalaya glaciers lost ice 65% faster during 2011–2020 than in the preceding decade, with up to 80% volume at risk by 2100 on high-emissions pathways.',
    source: 'ICIMOD HI-WISE Assessment',
    year: '2023',
    url: 'https://www.icimod.org',
    tone: 'ice',
  },
  {
    id: 'glacial-lakes',
    value: 3044,
    suffix: '',
    decimals: 0,
    label: 'Glacial Lakes in Northern Pakistan',
    detail:
      '3,044 glacial lakes have formed across Gilgit-Baltistan and Khyber Pakhtunkhwa; 33 are classified as hazardous and prone to sudden outburst floods.',
    source: 'UNDP Pakistan GLOF-II & MoCC',
    year: '2023',
    url: 'https://www.undp.org/pakistan',
    tone: 'warning',
  },
  {
    id: 'people-dependent',
    value: 2,
    suffix: 'B',
    decimals: 0,
    label: 'Lives Linked to Mountain Ice',
    detail:
      'Nearly 2 billion people across Asia—including communities throughout the Indus Basin—depend on Himalayan cryosphere meltwater for drinking water, energy, and crops.',
    source: 'ICIMOD HI-WISE Assessment',
    year: '2023',
    url: 'https://www.icimod.org',
    tone: 'forest',
  },
];

export const CRISIS_PILLARS: CrisisPillar[] = [
  {
    id: 'warming',
    title: 'Rising Global Temperatures',
    metric: 'High mountains warm faster',
    summary:
      'Elevation-dependent warming heats high-altitude zones in the Himalayas and Karakoram more rapidly than the global average.',
    detail:
      'Prolonged spring heatwaves—such as the 2022 South Asian heatwave—push freezing levels higher up mountain slopes, turning winter snow into rain and accelerating surface melt.',
    source: 'IPCC AR6 & WMO',
    year: '2023–2025',
    icon: 'thermometer',
  },
  {
    id: 'retreat',
    title: 'Accelerating Glacier Retreat',
    metric: '7,000+ glaciers in Northern Pakistan',
    summary:
      'Home to one of the largest concentrations of glacial ice outside the polar regions, Pakistan’s "Third Pole" reserves are thinning rapidly.',
    detail:
      'Under high greenhouse-gas emissions trajectories, ICIMOD projects up to 75–80% of Hindu Kush Himalaya glacier volume could vanish by the end of the century.',
    source: 'ICIMOD HI-WISE Report',
    year: '2023',
    icon: 'mountain',
  },
  {
    id: 'glofs',
    title: 'Glacial Lake Outburst Floods (GLOFs)',
    metric: '33 hazardous lakes identified',
    summary:
      'Retreating glaciers leave behind immense lakes dammed only by unstable ice and loose moraine rock.',
    detail:
      'When heatwaves, avalanches, or intense rain breach these fragile dams, millions of cubic meters of water and boulders surge through narrow Gilgit-Baltistan valleys within hours.',
    source: 'UNDP Pakistan GLOF-II',
    year: '2023',
    icon: 'waves',
  },
  {
    id: 'rainfall',
    title: 'Extreme Weather & Shifting Rainfall',
    metric: 'Unpredictable cloudbursts',
    summary:
      'Warmer air holds more moisture, intensifying monsoon cloudbursts and destabilizing steep mountain slopes.',
    detail:
      'Erratic snowfall reduces winter replenishment while sudden torrential rain triggers landslides, mudflows, and flash floods across mountain highways and terraces.',
    source: 'IPCC AR6 Working Group I',
    year: '2021',
    icon: 'cloud-rain',
  },
  {
    id: 'biodiversity',
    title: 'Biodiversity & Freshwater Threat',
    metric: 'Indus Basin lifeline at risk',
    summary:
      'Snow leopards, Himalayan ibex, alpine meadows, and cold-water fisheries face shrinking high-altitude habitats.',
    detail:
      'After an initial "peak water" surge from rapid melt, long-term dry-season river flows are projected to decline—threatening irrigation and hydropower downstream.',
    source: 'ICIMOD HI-WISE Report',
    year: '2023',
    icon: 'droplets',
  },
];

export const GB_HOTSPOTS: GBHotspot[] = [
  {
    id: 'baltoro',
    name: 'Baltoro Glacier',
    region: 'Karakoram Range, Shigar District',
    coordinates: { x: 74, y: 46 },
    elevation: '3,400 m – 8,611 m',
    status: 'Watershed Lifeline',
    headline: 'One of the longest alpine glaciers outside the polar regions',
    story:
      'Stretching roughly 63 kilometers beneath K2 and Broad Peak, Baltoro Glacier feeds the Shigar and Indus rivers. Rising alpine temperatures alter its meltwater rhythm and debris-covered ice dynamics, affecting downstream communities far beyond Baltistan.',
    impactSummary:
      'Vital freshwater reserve supporting mountain ecosystems and Indus Basin agriculture.',
    citation: 'ICIMOD Cryosphere Data & Karakoram Glaciology Studies (2023)',
  },
  {
    id: 'attabad',
    name: 'Attabad Lake',
    region: 'Gojal, Upper Hunza Valley',
    coordinates: { x: 46, y: 26 },
    elevation: '2,559 m',
    status: 'Historic Dam',
    headline: 'A stark reminder of mountain slope instability',
    story:
      'Formed in January 2010 when a catastrophic landslide blocked the Hunza River, Attabad Lake submerged villages, fertile orchards, and nearly 19 km of the Karakoram Highway—isolating Upper Hunza communities for years and reshaping local livelihoods.',
    impactSummary:
      'Demonstrates how fragile alpine corridors are to geological and climate-amplified hazards.',
    citation: 'NDMA & Geological Survey Documentation (2010–2023)',
  },
  {
    id: 'shisper',
    name: 'Shisper Glacier & Hassanabad',
    region: 'Central Hunza Valley',
    coordinates: { x: 39, y: 36 },
    elevation: '2,450 m – 7,611 m',
    status: 'Critical GLOF Risk',
    headline: 'May 2022 heatwave GLOF swept away Hassanabad Bridge',
    story:
      'After surging in 2018–2019, Shisper Glacier formed an ice-dammed lake that breached repeatedly. During the intense May 2022 heatwave, a violent GLOF tore down the Hassanabad nullah, destroying the historic Hassanabad Bridge on the Karakoram Highway, damaging power stations, homes, and agricultural land.',
    impactSummary: 'Severed the main overland trade corridor and displaced valley households.',
    citation: 'UNDP Pakistan & Regional GLOF Field Reports (2022)',
  },
  {
    id: 'passu',
    name: 'Passu & Ghulkin Glaciers',
    region: 'Upper Hunza, Karakoram',
    coordinates: { x: 52, y: 22 },
    elevation: '2,500 m – 7,478 m',
    status: 'Active Retreat',
    headline: 'Shifting meltwater channels beside mountain villages',
    story:
      'Towering beside the iconic Passu Cones, the Passu and Ghulkin glaciers have experienced repeated glacial lake surges and channel shifts. Local families rely on glacial melt for apricot and potato terraces—yet live minutes from sudden flood paths.',
    impactSummary:
      'Highlights the fragile balance between glacial water dependence and flood exposure.',
    citation: 'UNDP GLOF-II Community Hazard Assessments (2023)',
  },
  {
    id: 'skardu',
    name: 'Skardu & Indus Confluence',
    region: 'Baltistan Division',
    coordinates: { x: 64, y: 66 },
    elevation: '2,228 m',
    status: 'Watershed Lifeline',
    headline: 'Where high-altitude melt meets roads, tourism, and livelihoods',
    story:
      'As the gateway to the Karakoram, Skardu experiences the compounding effects of erratic snowfall, flash floods, and road closures. Damaged bridges and highways disrupt food supplies, eco-tourism income, and access to schools and hospitals.',
    impactSummary:
      'Over 7.1 million people in northern mountain valleys face climate-induced flood vulnerability.',
    citation: 'Ministry of Climate Change & UNDP Pakistan (2023)',
  },
];

export const HUMAN_IMPACTS: HumanImpact[] = [
  {
    id: 'environmental',
    title: 'Environmental Impact',
    subtitle: 'Fragile alpine ecosystems under stress',
    description:
      'Retreating glaciers, thawing permafrost, and shifting tree lines disrupt high-altitude habitats across the Karakoram and Himalayas.',
    realWorldEffect:
      'Loss of alpine meadows, slope erosion, and mounting pressure on threatened species including the snow leopard and Himalayan ibex.',
    icon: 'trees',
  },
  {
    id: 'economic',
    title: 'Economic Losses',
    subtitle: 'Infrastructure and tourism disrupted',
    description:
      'GLOFs and flash floods repeatedly damage bridges, hydropower micro-grids, shops, and stretches of the Karakoram Highway.',
    realWorldEffect:
      'When key mountain arteries wash out, trade halts, seasonal tourism collapses, and reconstruction strains local economies for years.',
    icon: 'trending-down',
  },
  {
    id: 'agriculture',
    title: 'Agricultural Damage',
    subtitle: 'Orchards and terraced farms eroded',
    description:
      'Gilgit-Baltistan’s terraced fields depend on finely tuned glacial irrigation channels (kuhls) that are easily buried by mudflows or starved during dry spells.',
    realWorldEffect:
      'Unseasonal heatwaves and debris floods destroy apricot, cherry, almond, wheat, and potato harvests that sustain families year-round.',
    icon: 'wheat',
  },
  {
    id: 'water',
    title: 'Water Insecurity',
    subtitle: 'Too much water, then too little',
    description:
      'Accelerated melting brings destructive summer surges today while shrinking the frozen reservoirs needed for reliable spring and autumn flows tomorrow.',
    realWorldEffect:
      'Contaminated floodwater cuts off clean drinking supplies in mountain villages and threatens long-term Indus Basin water stability.',
    icon: 'droplet',
  },
  {
    id: 'displacement',
    title: 'Community Displacement',
    subtitle: 'Ancestral valley homes at risk',
    description:
      'Households built near valley floors and river fans face repeated evacuation orders as hazardous glacial lakes expand above them.',
    realWorldEffect:
      'Families forced to relocate lose not only land and shelter, but generations of mountain heritage and tight-knit community networks.',
    icon: 'home',
  },
  {
    id: 'mental-stress',
    title: 'Mental & Emotional Stress',
    subtitle: 'Living beneath uncertain ice',
    description:
      'Every summer heatwave or midnight rumble from upstream glaciers brings acute anxiety for parents, elders, and youth in vulnerable valleys.',
    realWorldEffect:
      'Chronic climate anxiety, grief over lost land, and uncertainty about the next flood season weigh heavily on community well-being.',
    icon: 'heart-pulse',
  },
];

export const SOLUTIONS_LIST: SolutionItem[] = [
  {
    id: 'reduce-fossil-fuels',
    title: 'Reduce Fossil-Fuel Consumption',
    category: 'Energy & Emissions',
    description:
      'Phase down coal, oil, and gas across power generation, transport, and industry—the primary drivers of atmospheric warming.',
    actionTip: 'Choose public transit, carpooling, or electric mobility whenever accessible.',
    icon: 'flame',
  },
  {
    id: 'clean-energy',
    title: 'Transition to Solar, Wind & Clean Energy',
    category: 'Energy & Emissions',
    description:
      'Scale distributed solar micro-grids, wind power, and sustainable run-of-river hydro tailored to mountain and urban communities alike.',
    actionTip: 'Support community solar initiatives and clean-energy policies in your region.',
    icon: 'sun',
  },
  {
    id: 'energy-efficiency',
    title: 'Improve Energy Efficiency',
    category: 'Energy & Emissions',
    description:
      'Upgrade building insulation, passive solar mountain architecture, LED lighting, and high-efficiency appliances to cut demand immediately.',
    actionTip: 'Audit home heating and cooling—the highest energy uses in most households.',
    icon: 'zap',
  },
  {
    id: 'cut-emissions',
    title: 'Reduce Unnecessary Emissions',
    category: 'Energy & Emissions',
    description:
      'Minimize high-carbon travel, food waste (which generates methane in landfills), and energy-intensive consumption patterns.',
    actionTip: 'Cut household food waste and favor seasonal, locally grown produce.',
    icon: 'wind',
  },
  {
    id: 'reforestation',
    title: 'Prevent Deforestation & Restore Forests',
    category: 'Ecosystems & Waste',
    description:
      'Protect native pine, juniper, and birch mountain forests while planting slope-stabilizing native trees that absorb carbon and curb landslides.',
    actionTip: 'Back verified watershed restoration and native-species afforestation programs.',
    icon: 'tree-pine',
  },
  {
    id: 'sustainable-ag',
    title: 'Promote Sustainable Agriculture',
    category: 'Ecosystems & Waste',
    description:
      'Adopt drip irrigation, drought-tolerant crop varieties, organic soil management, and water-saving greenhouses in high-altitude valleys.',
    actionTip: 'Support fair-trade, climate-resilient mountain farmers and cooperatives.',
    icon: 'sprout',
  },
  {
    id: 'waste-management',
    title: 'Improve Waste Management & Recycling',
    category: 'Ecosystems & Waste',
    description:
      'Eliminate single-use plastics in fragile mountain tourism corridors, compost organics, and stop open burning that deposits black carbon onto glaciers.',
    actionTip: 'Follow leave-no-trace principles in mountain ecosystems and compost at home.',
    icon: 'recycle',
  },
  {
    id: 'protect-glaciers',
    title: 'Protect Glaciers & Mountain Ecosystems',
    category: 'Mountain Resilience',
    description:
      'Restrict black-carbon emissions near glacier valleys, regulate unsustainable mountain tourism, and designate protected alpine watersheds.',
    actionTip: 'Travel responsibly with eco-certified local guides who protect alpine trails.',
    icon: 'mountain-snow',
  },
  {
    id: 'early-warning',
    title: 'Early-Warning Systems & GLOF Preparedness',
    category: 'Mountain Resilience',
    description:
      'Expand automated weather stations, glacial lake discharge sensors, siren networks, and community evacuation drills across high-risk valleys.',
    actionTip: 'Advocate for sustained climate adaptation funding such as UNDP GLOF-II.',
    icon: 'radio',
  },
  {
    id: 'resilient-infra',
    title: 'Climate-Resilient Infrastructure',
    category: 'Mountain Resilience',
    description:
      'Engineer flood-safe bridges, bio-engineered retaining walls, controlled lake spillways, and hazard-zoned housing away from debris fans.',
    actionTip: 'Encourage climate-risk screening in every regional road and bridge project.',
    icon: 'shield-check',
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: '01',
    title: 'Understand the Crisis',
    subtitle: 'Ground awareness in verified science',
    description:
      'Explore how global greenhouse-gas emissions accelerate Himalayan glacier melt, intensify GLOF hazards in Gilgit-Baltistan, and impact freshwater security for billions.',
    actions: [
      'Read IPCC, ICIMOD, and UNDP Pakistan climate reports',
      'Distinguish greenhouse gases from ozone-depleting CFCs',
      'Share verified data instead of climate myths',
    ],
  },
  {
    number: '02',
    title: 'Adopt Sustainable Practices',
    subtitle: 'Turn daily choices into measurable cuts',
    description:
      'Lower your personal and organizational footprint through clean energy, energy efficiency, low-waste habits, and climate-friendly cooling appliances.',
    actions: [
      'Reduce fossil-fuel energy and food-waste methane',
      'Choose CFC-free, low-GWP cooling & efficient appliances',
      'Practice zero-waste, respectful mountain tourism',
    ],
  },
  {
    number: '03',
    title: 'Inspire Communities & Create Impact',
    subtitle: 'Multiply action from local to global',
    description:
      'Collective voice drives policy, adaptation funding, early-warning systems, and forest restoration across vulnerable mountain regions.',
    actions: [
      'Support GLOF preparedness and reforestation initiatives',
      'Engage schools, workplaces, and civic leaders',
      'Advocate for rapid global emissions reductions',
    ],
  },
];

export const ILLUSTRATIVE_VOICES: IllustrativeVoice[] = [
  {
    id: 'voice-orchard',
    personaRole: 'Orchard Grower Perspective (Illustrative)',
    location: 'Hunza Valley, Gilgit-Baltistan',
    quote:
      'Our apricot trees bloomed weeks earlier this spring, and then a sudden torrent of grey glacial silt buried our irrigation channel overnight. The mountain ice that raised our grandparents now feels unpredictable.',
    context:
      'Illustrates agricultural timing shifts and kuhl irrigation vulnerability reported across Hunza.',
  },
  {
    id: 'voice-guide',
    personaRole: 'Mountain Guide Perspective (Illustrative)',
    location: 'Skardu & Baltoro Corridor',
    quote:
      'Every summer we see crevasses opening higher on the trails and meltwater streams swelling faster by noon. Protecting these glaciers is not just about scenery—it is about the safety of every porter, guide, and village below.',
    context: 'Illustrates shifting glacial terrain and eco-tourism safety concerns in Baltistan.',
  },
  {
    id: 'voice-student',
    personaRole: 'University Student Perspective (Illustrative)',
    location: 'Gilgit City, Gilgit-Baltistan',
    quote:
      'When a bridge on the Karakoram Highway washes away, classrooms empty, supplies stall, and families worry for days. My generation wants early-warning sensors in every valley and clean energy for our future.',
    context:
      'Illustrates youth climate resilience priorities and infrastructure disruption impacts.',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-melting',
    question: 'Why are Himalayan and Karakoram glaciers melting so rapidly?',
    answer:
      'Human-driven emissions of greenhouse gases—primarily carbon dioxide (CO₂) from burning fossil fuels and methane (CH₄)—trap heat in Earth’s atmosphere. High-mountain regions warm even faster than the global average due to elevation-dependent warming and dark soot (black carbon) settling on snow, reducing its ability to reflect sunlight.',
    sourceNote: 'Source: IPCC AR6 (2021–2023) & ICIMOD HI-WISE (2023).',
  },
  {
    id: 'faq-glof',
    question: 'What are Glacial Lake Outburst Floods (GLOFs)?',
    answer:
      'A GLOF occurs when a lake formed by melting glacial ice—held back by an unstable natural dam of ice or loose moraine rock—suddenly breaches. Triggers include extreme heatwaves, avalanches, landslides, or heavy rain. The release sends a destructive surge of water, boulders, and mud down narrow mountain valleys with little warning.',
    sourceNote: 'Source: UNDP Pakistan GLOF-II & NDMA.',
  },
  {
    id: 'faq-gb-vulnerable',
    question: 'Why is Gilgit-Baltistan uniquely vulnerable to climate change?',
    answer:
      'Northern Pakistan contains more than 7,000 glaciers and 3,044 glacial lakes—33 of which are classified as hazardous. Because most villages, orchards, power stations, and the Karakoram Highway sit inside steep, narrow valleys directly below these glaciers, even a single outburst flood can sever transport and livelihoods for thousands.',
    sourceNote: 'Source: UNDP Pakistan & Ministry of Climate Change (2023).',
  },
  {
    id: 'faq-communities',
    question: 'How does climate change affect local communities in Gilgit-Baltistan?',
    answer:
      'Communities experience interconnected shocks: eroded orchards and wheat terraces, damaged bridges and hydropower grids, interrupted tourism income, temporary displacement during flood alerts, drinking-water contamination, and ongoing emotional stress during peak summer melt.',
  },
  {
    id: 'faq-cfcs',
    question: 'What are CFCs, and how are they different from greenhouse gases like CO₂?',
    answer:
      'Chlorofluorocarbons (CFCs) are synthetic chemicals once used in refrigerators, air conditioners, and aerosols that destroy Earth’s stratospheric ozone layer (which shields us from harmful UV radiation). Under the 1987 Montreal Protocol, over 99% of controlled ozone-depleting substances have been phased out. While CFCs are also potent heat-trapping gases, modern climate warming is overwhelmingly driven by greenhouse gases—especially CO₂ and methane—which trap outgoing infrared heat in the lower atmosphere. Adopting low-GWP, climate-friendly cooling alternatives under the Kigali Amendment protects both the ozone layer and the climate.',
    sourceNote: 'Source: UNEP Ozone Secretariat & WMO (2022–2024).',
  },
  {
    id: 'faq-individual',
    question: 'How can individuals meaningfully reduce their carbon footprint?',
    answer:
      'High-impact steps include cutting fossil-fuel transport (walking, transit, carpooling, or EVs), improving home energy efficiency, shifting toward renewable electricity, reducing food waste (which emits methane in landfills), choosing low-GWP appliances, and advocating for clean-energy and climate-adaptation policies.',
  },
  {
    id: 'faq-prepare',
    question: 'How can mountain communities prepare for glacial floods?',
    answer:
      'Effective GLOF preparedness combines automated upstream lake sensors and weather stations, community-run early-warning sirens, clearly mapped evacuation routes and safe zones, engineered spillways and protective retaining walls, slope reforestation, and regular local emergency drills.',
    sourceNote: 'Source: UNDP Pakistan GLOF-II Preparedness Framework.',
  },
];
