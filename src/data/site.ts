export const site = {
  name: "Frauwa Roofs & Interior Decor",
  shortName: "Frauwa",
  url: "https://www.frauwa.com.ng",
  ogImage: "/images/og-image.jpg",
  tagline: "Roofs, interiors and façades, built to last.",
  description:
    "Frauwa designs, fabricates and installs roofing, interior finishes and exterior cladding for homes and commercial buildings across Nigeria.",
  phone: "+234 708 333 0386",
  phoneHref: "tel:+2347083330386",
  whatsapp: "+234 813 613 7737",
  whatsappHref: "https://wa.me/+2348136137737",
  email: "francolee66@yahoo.com",
  emailHref: "mailto:francolee66@yahoo.com",
  area: "We deliver anywhere within Nigeria",
} as const;

export const navLinks = [
  { label: "Services", to: "/#services" },
  { label: "Sectors", to: "/#sectors" },
  { label: "Projects", to: "/projects" },
  { label: "Journal", to: "/journal" },
  { label: "About", to: "/about" },
] as const;

export const marqueeItems = [
  "Aluminum roofing",
  "Gerrard stone-coated",
  "Roof cladding",
  "Rainwater collectors",
  "UV marble sheets",
  "WPC sheets",
  "Sintered stone",
  "Aluco panels",
  "3D wall panels",
  "Office partitioning",
  "Window fabrication",
  "Window installation",
  "Stainless steel railings",
  "Balcony design",
  "Exterior cladding",
  "Wall cutting",
];

export const stats = [
  { value: "250+", unit: "", label: "Projects completed*" },
  { value: "12", unit: "yrs", label: "On sites across Nigeria*" },
  { value: "36", unit: "states", label: "Reached for supply & installation*" },
  { value: "40+", unit: "finishes", label: "In our material library*" },
];

export const statsFootnote = "* Indicative figures — confirmed references available on request.";

export type Discipline = {
  id: string;
  number: string;
  title: string;
  summary: string;
  items: string[];
  image: string;
  imageAlt: string;
};

export const disciplines: Discipline[] = [
  {
    id: "roofing",
    number: "01",
    title: "Roofing systems",
    summary:
      "Aluminum and Gerrard stone-coated roofing, roof cladding and rainwater systems — detailed to shed heavy rain and stay quiet in a storm.",
    items: ["Aluminum roofing", "Gerrard stone-coated roofing", "Roof cladding", "Rainwater collectors"],
    image: "/images/disc-01-roofing.webp",
    imageAlt: "Modern residential building finished with stone-coated roofing and clean eaves",
  },
  {
    id: "finishes",
    number: "02",
    title: "Wall finishes",
    summary:
      "UV marble sheets, WPC sheets, sintered stone, aluco panels and 3D wall panels for feature walls, counters and fascias that resist moisture.",
    items: ["UV marble sheets", "WPC sheets", "Sintered stone", "Aluco panels", "3D wall panels"],
    image: "/images/disc-02-finishes.webp",
    imageAlt: "Marble sheet slabs in a showroom, ready for selection",
  },
  {
    id: "windows",
    number: "03",
    title: "Windows & fabrication",
    summary:
      "On-site measurement, in-house fabrication and installation of aluminium and glass windows that seal first time, every time.",
    items: ["Window fabrication", "Window installation", "Glazing & sealing"],
    image: "/images/disc-03-windows.webp",
    imageAlt: "Frauwa technicians fitting a new window frame on site",
  },
  {
    id: "railings",
    number: "04",
    title: "Railings & balconies",
    summary:
      "Stainless steel railings and balcony builds that pair safety with a clean line — and keep their finish outdoors.",
    items: ["Stainless steel railings", "Balcony design", "Staircase railings"],
    image: "/images/disc-04-railings.webp",
    imageAlt: "Stainless steel balcony railing installed on a residential building",
  },
  {
    id: "facade",
    number: "05",
    title: "Façade & exterior cladding",
    summary:
      "Exterior wall cladding systems that protect the structure and give the elevation a finished, contemporary face.",
    items: ["Exterior wall cladding", "Aluco façade panels", "Fascias & soffits"],
    image: "/images/disc-05-facade.webp",
    imageAlt: "Contemporary building elevation finished with dark exterior wall cladding",
  },
  {
    id: "renovation",
    number: "06",
    title: "Renovation & wall works",
    summary:
      "Precision wall cutting, partitioning and office fit-outs delivered around live buildings with minimal disruption.",
    items: ["Wall cutting", "Office partitioning", "Office space design"],
    image: "/images/disc-06-renovation.webp",
    imageAlt: "Frauwa tradesman cutting a wall opening with a disc grinder",
  },
];

export const processStages = [
  {
    number: "01",
    title: "Site visit & brief",
    description:
      "We listen, measure and photograph. You get a clear scope and a written estimate before any work begins.",
  },
  {
    number: "02",
    title: "Sampling & design",
    description:
      "We bring real samples to site — marble, stone, WPC, roofing profiles — and settle every detail on paper.",
  },
  {
    number: "03",
    title: "Fabrication",
    description:
      "Windows, panels and roof components are cut and assembled to measured sizes, not site-guessed.",
  },
  {
    number: "04",
    title: "Installation",
    description:
      "A dedicated crew installs in phases around your household or business, with the site cleared daily.",
  },
  {
    number: "05",
    title: "Handover & aftercare",
    description:
      "Walkthrough, snag list closed on the spot, care notes and a number to call if anything needs attention.",
  },
];

export const processReadout = [
  { label: "Site visit", value: "48 h", note: "typical response*" },
  { label: "Fabrication", value: "10–14", unit: "days", note: "typical lead time*" },
  { label: "Crew", value: "1", note: "start to finish" },
];

export const sectors = [
  {
    id: "residential",
    number: "01",
    title: "Residential homes",
    description: "Roofs, feature walls, windows and balconies for new builds and family renovations.",
    image: "/images/sector-01-residential.webp",
    imageAlt: "Luxury residential house at dusk with warm exterior lighting",
  },
  {
    id: "commercial",
    number: "02",
    title: "Commercial & offices",
    description: "Executive offices, partitions and façades that look sharp to clients and staff alike.",
    image: "/images/sector-02-commercial.webp",
    imageAlt: "Executive office interior with glass partitioning and timber finishes",
  },
  {
    id: "hospitality",
    number: "03",
    title: "Hospitality & retail",
    description: "Balconies, terraces and finishes made to be looked at — and to survive daily use.",
    image: "/images/sector-03-hospitality.webp",
    imageAlt: "Covered balcony terrace with lounge seating",
  },
  {
    id: "industrial",
    number: "04",
    title: "Industrial & warehousing",
    description: "Long-span roofing, cladding and rainwater systems for large-footprint buildings.",
    image: "/images/sector-04-industrial.webp",
    imageAlt: "Large commercial building with a long-span metal roof",
  },
  {
    id: "renovation",
    number: "05",
    title: "Renovations & remodels",
    description: "Phased work through the rainy season, around occupied rooms, with clear daily handovers.",
    image: "/images/sector-05-renovation.webp",
    imageAlt: "Stone-coated roof taking shape on a renovation site",
  },
  {
    id: "institutions",
    number: "06",
    title: "Institutions & education",
    description: "Durable, low-maintenance finishes for schools, clinics and shared spaces.",
    image: "/images/sector-06-institution.webp",
    imageAlt: "Bright institutional office space with modern partitioning",
  },
];

export const featuredProject = {
  label: "Selected work",
  title: "From a tired roof to a full exterior rebuild.",
  meta: "Lekki, Lagos · 2025 · Residential",
  description:
    "A three-bedroom home in Lekki, re-roofed in stone-coated Gerrard tiles, re-clad in aluminium, with new windows and stainless steel balcony railings — delivered in one phased programme while the family stayed in.",
  stats: [
    { value: "420", unit: "m²", label: "Roof area*" },
    { value: "3", unit: "wks", label: "On site*" },
    { value: "1", unit: "crew", label: "Start to finish" },
  ],
  image: "/images/featured-project.webp",
  imageAlt: "Villa exterior with new roof, cladding and balcony after the rebuild",
};

export const moreProjects = [
  { year: "2025", title: "Villa interior transformation", location: "Lekki, Lagos" },
  { year: "2024", title: "Commercial complex roofing", location: "Abuja" },
  { year: "2024", title: "Executive office interior", location: "Port Harcourt" },
];

export type Project = {
  slug: string;
  title: string;
  location: string;
  description: string;
  image: string;
  category: "Roofing" | "Interior" | "Exterior";
};

export const projects: Project[] = [
  {
    slug: "villa-interior-transformation",
    title: "Villa Interior Transformation",
    location: "Lagos, Nigeria",
    description:
      "Complete interior redesign featuring premium materials, custom lighting, and modern furnishings for a luxury residential villa.",
    image: "/images/project-01-villa-interior.webp",
    category: "Interior",
  },
  {
    slug: "commercial-complex-roofing",
    title: "Commercial Complex Roofing",
    location: "Abuja, Nigeria",
    description:
      "Large-scale roofing installation using premium aluminum materials for a modern commercial complex, ensuring durability and style.",
    image: "/images/project-02-commercial-roofing.webp",
    category: "Roofing",
  },
  {
    slug: "executive-office-interior",
    title: "Executive Office Interior",
    location: "Port Harcourt, Nigeria",
    description:
      "Modern office space featuring custom partitioning, premium wall panels, and sophisticated design elements for a corporate client.",
    image: "/images/project-03-executive-office.webp",
    category: "Interior",
  },
  {
    slug: "luxury-residential-exterior",
    title: "Luxury Residential Exterior",
    location: "Lekki, Nigeria",
    description:
      "Comprehensive exterior renovation including premium cladding, custom windows, and architectural lighting for a luxury home.",
    image: "/images/project-04-luxury-exterior.webp",
    category: "Exterior",
  },
  {
    slug: "modern-home-interior",
    title: "Modern Home Interior",
    location: "Victoria Island, Nigeria",
    description:
      "Complete interior transformation featuring UV marble sheets, 3D wall panels, and custom-designed living spaces.",
    image: "/images/project-05-modern-home.webp",
    category: "Interior",
  },
  {
    slug: "premium-balcony-design",
    title: "Premium Balcony Design",
    location: "Ikoyi, Nigeria",
    description:
      "Luxurious balcony renovation with premium railings, custom flooring, and integrated lighting for a high-end apartment.",
    image: "/images/project-06-balcony.webp",
    category: "Exterior",
  },
  {
    slug: "corporate-office-design",
    title: "Corporate Office Design",
    location: "Lagos, Nigeria",
    description:
      "Modern office interior featuring premium partitions, ergonomic workspaces, and sophisticated meeting areas.",
    image: "/images/project-07-corporate-office.webp",
    category: "Interior",
  },
  {
    slug: "residential-roofing-project",
    title: "Residential Roofing Project",
    location: "Abuja, Nigeria",
    description:
      "Premium stone-coated roofing installation for a luxury residential property, combining durability with aesthetic appeal.",
    image: "/images/project-08-residential-roofing.webp",
    category: "Roofing",
  },
  {
    slug: "contemporary-villa-design",
    title: "Contemporary Villa Design",
    location: "Port Harcourt, Nigeria",
    description:
      "Comprehensive interior and exterior renovation featuring premium materials and modern design elements.",
    image: "/images/project-09-villa-design.webp",
    category: "Interior",
  },
];

export type JournalArticle = {
  slug: string;
  category: string;
  date: string;
  dateISO: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  ogImage: string;
  imageAlt: string;
  body: { heading?: string; paragraphs: string[] }[];
};

export const journalArticles: JournalArticle[] = [
  {
    slug: "reading-the-early-signs-of-roof-wear",
    category: "Roofing",
    date: "14 Oct 2026",
    dateISO: "2026-10-14",
    readTime: "7 min",
    title: "Reading the early signs of roof wear",
    excerpt:
      "Rust stains, curling tiles and a louder rainy season tell you more than any inspection report. How to spot roofing wear weeks before it costs you a ceiling.",
    image: "/images/journal-01-roof-wear.webp",
    ogImage: "/images/og/journal-01-roof-wear.jpg",
    imageAlt: "Close-up of dark stone-coated roof tiles on a newly finished home",
    body: [
      {
        paragraphs: [
          "A roof rarely fails without warning. Long before water finds a ceiling, the building has already been telling you something: a faint brown stain on the soffit, a granule trail in the gutter, a new drumming sound when it rains. Learning to read those signals is the cheapest maintenance you will ever do.",
        ],
      },
      {
        heading: "Start where the water leaves",
        paragraphs: [
          "Walk the perimeter after a heavy downpour and look at what has washed out of the gutters. Granules from stone-coated tiles are normal in the first year; a steady stream of them in year five means the coating is thinning. Rust streaks on aluminum sheets usually begin at a cut edge or a fixing point, where the protective layer was broken during installation.",
          "Check the underside too. Brown tide marks on rafters, daylight between sheets and lifted ridges are all signs that flashing or fixings have started to move. None of them require a new roof — a targeted repair with the right profile and sealant will hold for years.",
        ],
      },
      {
        heading: "The rainy-season test",
        paragraphs: [
          "The best diagnostic tool is a real storm. Note which rooms get noisy first and where water appears. A single new drip after a strong wind usually points to a displaced sheet or a blocked valley; water arriving at a wall often traces back to a cracked flashing rather than the roof field itself.",
          "Photograph what you see and note the date. When you call a contractor, that record turns a vague leaking roof into a specific repair — which is faster, cleaner and far less expensive than a full replacement.",
        ],
      },
    ],
  },
  {
    slug: "uv-marble-or-sintered-stone",
    category: "Interiors",
    date: "30 Sep 2026",
    dateISO: "2026-09-30",
    readTime: "9 min",
    title: "UV marble or sintered stone? A practical comparison",
    excerpt:
      "Both look like stone. Only one shrugs off water, heat and a careless kettle. A straightforward guide to choosing for kitchens, baths and feature walls.",
    image: "/images/journal-02-marble-stone.webp",
    ogImage: "/images/og/journal-02-marble-stone.jpg",
    imageAlt: "Grid of sintered stone and marble finish samples",
    body: [
      {
        paragraphs: [
          "Walk into any showroom in Lagos and two finishes will be pointed out first: UV marble sheets and sintered stone. They can look almost identical from across the room. Up close, and after a year in a working home, they behave very differently.",
        ],
      },
      {
        heading: "What UV marble is good at",
        paragraphs: [
          "UV marble sheets are a printed stone effect sealed under a UV-cured coating. They are light, quick to install over existing tiles or plaster, and offer dramatic veining at a modest cost. For a feature wall in a living room or bedroom, that combination is hard to beat.",
          "The coating is the weak point. Standing water, heat from a pot or a hot iron, and strong scourers will dull or scar it. That makes UV marble a poor fit for a hard-working kitchen counter or a shower wall unless it is properly sealed and treated gently.",
        ],
      },
      {
        heading: "Where sintered stone earns its price",
        paragraphs: [
          "Sintered stone is pressed from minerals and fired at high temperature, so it is dense right through the slab. It resists heat, scratches and moisture, and its markings do not fade. For countertops, bathroom walls and kitchen splashbacks, it is the more honest choice.",
          "It is heavier and needs a solid substrate and careful cutting. The practical rule: use UV marble where you want a striking vertical surface at a good price, and sintered stone wherever water, heat or daily wear will hit it.",
        ],
      },
    ],
  },
  {
    slug: "why-we-still-cut-walls-by-hand",
    category: "Renovation",
    date: "12 Sep 2026",
    dateISO: "2026-09-12",
    readTime: "5 min",
    title: "Why we still cut walls by hand",
    excerpt:
      "A tidy opening, a square edge and no cracked render: the case for measured, manual wall cutting on occupied renovation sites.",
    image: "/images/journal-03-wall-cutting.webp",
    ogImage: "/images/og/journal-03-wall-cutting.jpg",
    imageAlt: "Frauwa technician in safety gear cutting an opening in a wall",
    body: [
      {
        paragraphs: [
          "On a renovation site where people are still living or working, the loudest tool is rarely the best one. Large demolition hammers are fast, but they shake everything around them — adjacent walls, ceiling cornices, plumbing and the nerves of everyone in the building.",
        ],
      },
      {
        heading: "Control beats speed",
        paragraphs: [
          "Hand-guided wall cutting lets us follow a marked line precisely, stop at the right depth, and keep the opening square for windows, doors or service runs. It produces less vibration and far less dust, and the surrounding render usually stays intact.",
          "That matters when a job is handed over in phases. A clean cut means the new frame, trim or window fits without filling, and the room beside it is not left with hairline cracks to patch later.",
        ],
      },
      {
        heading: "When we do bring the big tools",
        paragraphs: [
          "There is a time for powered demolition: empty buildings, full-wall removals and structural openings engineered for the change. Even then, the cut lines are set by hand first and checked against the drawing before anything heavy starts.",
          "The goal is the same in every case — an opening that is right the first time, and a building that is left in better shape than a quick shortcut would leave it.",
        ],
      },
    ],
  },
];

export const values = [
  {
    number: "01",
    title: "Excellence",
    description:
      "We hold every joint, seam and edge to the same standard — from material selection through to the final installation.",
  },
  {
    number: "02",
    title: "Quality",
    description:
      "Only premium materials and proven techniques make it onto your building. If it will not last, it does not go in.",
  },
  {
    number: "03",
    title: "Timeliness",
    description:
      "We respect your timeline. Projects are planned in phases and completed on schedule without cutting corners.",
  },
  {
    number: "04",
    title: "Client focus",
    description:
      "We listen closely to how you live and work, and build to that brief — then make sure the finish exceeds it.",
  },
];
