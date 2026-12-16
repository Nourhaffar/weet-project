import {
  Cpu,
  Droplets,
  FlaskConical,
  Sprout,
  Tractor,
  Truck,
} from "lucide-react";

const SUPPORT_SERVICES = [
  {
    icon: FlaskConical,
    title: "Nutrient Management",
    description:
      "Lab-verified soil profiling and tailored bio-mineral balancing to rebuild organic matter and sustain long-term field fertility.",
  },
  {
    icon: Sprout,
    title: "Crop Planning Solutions",
    description:
      "Multi-season rotation schedules and climate-adapted hybrid selection engineered to protect yields under shifting weather.",
  },
  {
    icon: Tractor,
    title: "Farm Mechanization",
    description:
      "Low-compaction tillage, GPS-guided seeding fleets, and timely harvest machinery maintenance tailored to your acreage.",
  },
  {
    icon: Droplets,
    title: "Irrigation & Water Management",
    description:
      "Smart drip scheduling and root-zone moisture monitoring that conserve freshwater reserves while preventing crop stress.",
  },
  {
    icon: Truck,
    title: "Post-Harvest & Market Access",
    description:
      "Grain conditioning, clean storage logistics, and direct buyer linkages that capture stronger seasonal margins for growers.",
  },
  {
    icon: Cpu,
    title: "Agri-Tech & Precision Farming",
    description:
      "Multispectral drone scouting, satellite NDVI maps, and variable-rate application plans delivered straight to your equipment.",
  },
];

export function AgriculturalSupportSection() {
  return (
    <section id="support" className="bg-[#f8f8f5] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 4 Columns */}
          <div className="lg:col-span-4">
            <span className="inline-block rounded-full border border-[#1a2418]/20 px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-wider text-[#3a4a38]">
              AGRICULTURAL SUPPORT
            </span>
            <h2 className="mt-5 text-4xl font-medium leading-[1.06] tracking-[-0.025em] text-[#1a2418] sm:text-5xl lg:text-[54px]">
              Your
              <br />
              Agriculture
              <br />
              Partner
            </h2>
          </div>

          {/* Right 8 Columns: 2x3 Grid */}
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {SUPPORT_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="flex flex-col items-start">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e6e18b] text-[#1a2418] shadow-xs">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold leading-snug text-[#1a2418]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5a6858]">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
