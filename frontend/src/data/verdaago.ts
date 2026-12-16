export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
  children: { label: string; href: string; description: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: "#top",
    active: true,
    children: [
      { label: "Sustainable Overview", href: "#top", description: "Main VerdaAgo landing experience" },
      { label: "About VerdaAgo", href: "#about", description: "Our mission & modern farm heritage" },
      { label: "Latest News & Tips", href: "#blog", description: "Field insights and seasonal guides" },
    ],
  },
  {
    label: "Pages",
    href: "#about",
    children: [
      { label: "About Company", href: "#about", description: "Traditional roots, modern innovation" },
      { label: "Agricultural Support", href: "#support", description: "Six core partner capabilities" },
      { label: "From Field to Future", href: "#field-to-future", description: "Why growers trust VerdaAgo" },
    ],
  },
  {
    label: "Blog",
    href: "#blog",
    children: [
      { label: "Harvest Reports", href: "#blog", description: "Seasonal yield & grain diagnostics" },
      { label: "Organic Agronomy", href: "#blog", description: "Soil regeneration & biodiversity" },
      { label: "Agri-Tech Briefs", href: "#blog", description: "Drones, telemetry & moisture sensors" },
    ],
  },
  {
    label: "Portfolio",
    href: "#cases",
    children: [
      { label: "Harvesting Success", href: "#cases", description: "Organic grain transformation" },
      { label: "Seeds of Change", href: "#cases", description: "Drought-resilient seed trials" },
      { label: "Farming the Future", href: "#cases", description: "Precision yield optimization" },
    ],
  },
  {
    label: "Shop",
    href: "#solutions",
    children: [
      { label: "Planting Material", href: "#solutions", description: "Certified high-germination seeds" },
      { label: "Soil Solutions", href: "#solutions", description: "Bio-nutrients & lab diagnostics" },
      { label: "Crop Protection", href: "#solutions", description: "Targeted eco-safe formulations" },
    ],
  },
  {
    label: "Contacts",
    href: "#contact",
    children: [
      { label: "Regional Advisory", href: "#contact", description: "Speak with an agronomist" },
      { label: "Newsletter Signup", href: "#contact", description: "Monthly field notes & updates" },
    ],
  },
];

export const ABOUT_CATEGORIES = [
  {
    label: "Crop Planning",
    image:
      "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=400&q=80",
    alt: "Young green wheat crop rows at sunrise",
  },
  {
    label: "Soil Testing",
    image:
      "https://images.unsplash.com/photo-1492496913980-501348b61469?auto=format&fit=crop&w=400&q=80",
    alt: "Hands examining rich dark agricultural soil",
  },
  {
    label: "Farm Machinery",
    image:
      "https://images.unsplash.com/photo-1690986273156-5e9a13a9ec37?auto=format&fit=crop&w=400&q=80",
    alt: "Modern harvester machinery in grain field",
  },
  {
    label: "Equipment Services",
    image:
      "https://images.unsplash.com/photo-1627920769842-6887c6df05ca?auto=format&fit=crop&w=400&q=80",
    alt: "Agricultural equipment operating in green farmland",
  },
];

export const FARM_SOLUTIONS = [
  {
    number: "01",
    title: "Planting Material",
    image:
      "https://images.unsplash.com/photo-1561978248-bffcdd0457ad?auto=format&fit=crop&w=900&q=80",
    alt: "Golden wheat stalks close-up in warm sunlight",
  },
  {
    number: "02",
    title: "Soil Solutions",
    image:
      "https://images.unsplash.com/photo-1635174815452-d69f71786f97?auto=format&fit=crop&w=900&q=80",
    alt: "Green tractor working across cultivated farmland",
  },
  {
    number: "03",
    title: "Crop Protection",
    image:
      "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=900&q=80",
    alt: "Lush rows of healthy green crops at golden hour",
  },
  {
    number: "04",
    title: "Innovation Services",
    image:
      "https://images.unsplash.com/photo-1713952160156-bb59cac789a9?auto=format&fit=crop&w=900&q=80",
    alt: "Agricultural drone flying over green crop rows",
  },
];

export const ACCORDION_ITEMS = [
  {
    id: "higher-yields",
    title: "Higher Yields",
    description:
      "Data-guided seed selection, balanced soil nutrition, and timely crop protection boost per-hectare productivity while preserving long-term soil fertility.",
    defaultOpen: true,
  },
  {
    id: "cost-efficiency",
    title: "Cost Efficiency",
    description:
      "Precision input mapping and targeted irrigation eliminate wasted fertilizer, water, and fuel—lowering seasonal operating expenses without compromising crop vigor.",
    defaultOpen: false,
  },
  {
    id: "expert-support",
    title: "Expert Support",
    description:
      "Dedicated field agronomists and real-time telemetry alerts accompany your team from pre-sowing soil audits through harvest storage and market delivery.",
    defaultOpen: false,
  },
];

export const CASE_STUDIES = [
  {
    title: "Harvesting Success",
    tags: ["FARMING", "ORGANIC"],
    image:
      "https://images.unsplash.com/photo-1560340325-e71cad0e133a?auto=format&fit=crop&w=900&q=80",
    alt: "Ripe golden wheat field ready for sustainable harvest",
  },
  {
    title: "Seeds of Change",
    tags: ["CROP", "FARMING"],
    image:
      "https://images.unsplash.com/photo-1590682680695-43b964a3ae17?auto=format&fit=crop&w=900&q=80",
    alt: "Farmer hands planting a green seedling into dark fertile soil",
  },
  {
    title: "Farming the Future",
    tags: ["AGRICULTURE", "MARKETING"],
    image:
      "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=900&q=80",
    alt: "Precision crop rows illuminated by warm morning light",
  },
];

export const BLOG_POSTS = [
  {
    category: "Harvest",
    date: "May 14, 2025",
    title: "Maximizing Grain Quality Through Regenerative Crop Rotation",
    image:
      "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=900&q=80",
    alt: "Rows of healthy vineyard and farm crops in low sun",
  },
  {
    category: "Agriculture",
    date: "May 08, 2025",
    title: "Microbial Soil Health: Building Natural Resilience Against Drought",
    image:
      "https://images.unsplash.com/photo-1523810192022-5a0fb9aa7ff8?auto=format&fit=crop&w=900&q=80",
    alt: "Agronomist holding young green plant seedling in sunlit field",
  },
  {
    category: "Agri-Tech",
    date: "April 29, 2025",
    title: "How Multispectral Drone Mapping Cuts Fertilizer Waste by 28%",
    image:
      "https://images.unsplash.com/photo-1506947411487-a56738267384?auto=format&fit=crop&w=900&q=80",
    alt: "Agricultural monitoring drone hovering above farmland",
  },
];

export const HERO_BG_IMAGE = "/hero-field.jpg";

export const ABOUT_HARVESTER_IMAGE =
  "https://images.unsplash.com/photo-1695393362526-ea8f63286518?auto=format&fit=crop&w=1600&q=85";

export const FIELD_LEFT_TRACTOR_IMAGE =
  "https://images.unsplash.com/photo-1527847263472-aa5338d178b8?auto=format&fit=crop&w=1400&q=80";

export const FIELD_RIGHT_DARK_IMAGE =
  "https://images.unsplash.com/photo-1470685983317-0084951ce1ca?auto=format&fit=crop&w=1400&q=80";

export const FOOTER_BG_IMAGE =
  "https://images.unsplash.com/photo-1505710043585-144563471bda?auto=format&fit=crop&w=1920&q=80";
